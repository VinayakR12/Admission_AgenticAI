from flask import Flask, render_template, request, jsonify, redirect, url_for, Response
import pandas as pd
import numpy as np
import re
import json
from datetime import datetime
from sklearn.preprocessing import StandardScaler
from sklearn.svm import OneClassSVM
from sklearn.mixture import GaussianMixture
from sklearn.neighbors import NearestNeighbors
from sklearn.metrics import silhouette_score
import warnings
import joblib  # For loading models
import os
import io  # For CSV in memory
from pathlib import Path  # Added for path handling
warnings.filterwarnings('ignore', category=UserWarning)
import random
from models.AdmissionDataProcessor import AdmissionDataProcessor
from models.AdmissionMLModels import AdmissionMLModels
from models.AdmissionReportGenerator import AdmissionReportGenerator
from models.CollegeAdmissionPredictionSystem import CollegeAdmissionPredictionSystem
from models.load_trained_system import load_trained_system
from flask_cors import CORS

from chatbot import get_bot_response


app = Flask(__name__)
CORS(app) 
# Global for batch results (simple storage instead of session for reliability)
batch_results = None

# Global system instance (loaded on startup using updated load function)
try:
    system = load_trained_system('saved_models/')  # FIXED: Use load_trained_system with your save_dir
    print("✅ Models loaded successfully!")
except Exception as e:
    print(f"❌ Failed to load models: {e}")
    system = None  # Fallback

@app.route('/')
def index():
    has_batch = batch_results is not None
    return render_template('index.html', has_batch=has_batch)

@app.route('/upload', methods=['POST'])
def upload_batch():
    global batch_results

    # Detect if request is from React/Ajax
    is_api_request = request.headers.get("X-Requested-With") == "XMLHttpRequest"

    if not system or not system.is_ready:
        if is_api_request:
            return jsonify({'success': False, 'error': 'System not ready'}), 500
        return redirect(url_for('index'))

    if 'csv_file' not in request.files:
        if is_api_request:
            return jsonify({'success': False, 'error': 'No file uploaded'}), 400
        return redirect(url_for('index'))

    file = request.files['csv_file']
    if file.filename == '':
        if is_api_request:
            return jsonify({'success': False, 'error': 'Empty file'}), 400
        return redirect(url_for('index'))

    if file and file.filename.endswith('.csv'):
        try:
            df = pd.read_csv(file)
            students_data = df.to_dict('records')

            if not students_data:
                if is_api_request:
                    return jsonify({'success': False, 'error': 'CSV has no data'}), 400
                return redirect(url_for('index'))

            batch_output = system.batch_predict_admissions(students_data)
            reports = batch_output.get('reports', [])

            if not reports:
                if is_api_request:
                    return jsonify({'success': False, 'error': 'No reports generated'}), 400
                return redirect(url_for('index'))

            # Save batch results
            summary_data = []
            for i, r in enumerate(reports):
                la = r['likelihood_analysis']
                summary_data.append({
                    'index': i,
                    'name': r['student_profile']['name'],
                    'likelihood': la['percentage'],
                    'priority': la['priority_level'],
                    'view_url': url_for('report', index=i)
                })

            batch_results = {'reports': reports, 'summary_data': summary_data}
            print(f"✅ Batch results stored: {len(reports)} students processed.")

            if is_api_request:
                # ✅ Return JSON for React
                return jsonify({'success': True, 'count': len(reports), 'message': 'Upload successful'})

        except Exception as e:
            import traceback
            traceback.print_exc()
            if is_api_request:
                return jsonify({'success': False, 'error': str(e)}), 500
            return redirect(url_for('index'))

        return redirect(url_for('dashboard'))

    if is_api_request:
        return jsonify({'success': False, 'error': 'Invalid file type'}), 400

    return redirect(url_for('index'))

@app.route('/dashboard')
def dashboard():
    global batch_results
    if batch_results is None:
        print("⚠️ No batch results available. Redirecting to index.")
        return redirect(url_for('index'))
   
    data = batch_results
    reports = data['reports']
    total = len(reports)
   
    priorities = [r['likelihood_analysis']['priority_level'] for r in reports]
    low_count = priorities.count('LOW')
    medium_count = priorities.count('MEDIUM')
    high_count = priorities.count('HIGH') + priorities.count('CRITICAL')
    critical_count = priorities.count('CRITICAL')
   
    stats = {
        'total': total,
        'low': low_count,
        'medium': medium_count,
        'high': high_count,
        'critical': critical_count
    }
   
    return render_template('dashboard.html', summary_data=data['summary_data'], stats=stats)

@app.route('/report/<int:index>')
def report(index):
    global batch_results
    print(f"DEBUG: Accessing report for index {index}")  # Debug print
    if batch_results is None:
        print("DEBUG: batch_results is None")
        return redirect(url_for('index'))
   
    reports = batch_results['reports']
    print(f"DEBUG: len(reports) = {len(reports)}")  # Debug print
    if index < 0 or index >= len(reports):
        print(f"DEBUG: Index {index} out of range")
        return redirect(url_for('dashboard'))
   
    report_data = reports[index]
    print(f"DEBUG: Rendering report for {report_data['student_profile']['name']}")  # Debug print
    return render_template('report.html', report=report_data)

@app.route('/download_all')
def download_all():
    global batch_results
    if batch_results is None:
        return redirect(url_for('index'))
   
    reports = batch_results['reports']
    return _create_csv_response(reports, 'all_students.csv')

@app.route('/download_low')
def download_low():
    global batch_results
    if batch_results is None:
        return redirect(url_for('index'))
   
    reports = batch_results['reports']
    filtered = [r for r in reports if r['likelihood_analysis']['priority_level'] == 'LOW']
    return _create_csv_response(filtered, 'low_likelihood_students.csv')

@app.route('/download_medium')
def download_medium():
    global batch_results
    if batch_results is None:
        return redirect(url_for('index'))
   
    reports = batch_results['reports']
    filtered = [r for r in reports if r['likelihood_analysis']['priority_level'] == 'MEDIUM']
    return _create_csv_response(filtered, 'medium_likelihood_students.csv')

@app.route('/download_high')
def download_high():
    global batch_results
    if batch_results is None:
        return redirect(url_for('index'))
   
    reports = batch_results['reports']
    filtered = [r for r in reports if r['likelihood_analysis']['priority_level'] in ['HIGH', 'CRITICAL']]
    return _create_csv_response(filtered, 'high_likelihood_students.csv')

@app.route('/clear')
def clear_batch():
    global batch_results
    batch_results = None
    return redirect(url_for('index'))

def _create_csv_response(reports, filename):
    """Helper to create CSV download from reports"""
    if not reports:
        return redirect(url_for('dashboard'))
   
    csv_data = []
    for r in reports:
        la = r['likelihood_analysis']
        ds = r['detailed_scoring']
        pr = r['prediction_reasoning']
        as_ = r['action_strategy']
        sp = r['student_profile']
       
        row = {
            'Student Name': sp['name'],
            'Mobile': sp['mobile'],
            'MHT-CET Score': sp['mht_cet_score'],
            'JEE Score': sp['jee_score'],
            'Branch': sp['branch_preference'],
            'District': sp['district'],
            'Admission Likelihood %': la['percentage'],
            'Priority': la['priority_level'],
            'Confidence': la['confidence_level'],
            'Classification': la['model_classification'],
            'Academic Score': round(ds['academic_score']['score'], 3),
            'Engagement Score': round(ds['engagement_score']['score'], 3),
            'Proximity Score': round(ds['proximity_score']['score'], 3),
            'Commitment Score': round(ds['commitment_score']['score'], 3),
            'Branch Score': round(ds['branch_score']['score'], 3),
            'Choice Factor Score': round(ds['choice_factor_score']['score'], 3),
            'Positive Indicators': '; '.join(pr['positive_indicators']),
            'Risk Factors': '; '.join(pr['risk_factors']) if pr['risk_factors'] else '',
            'Immediate Actions': '; '.join(as_['immediate_actions']),
            'Talking Points': '; '.join(as_['talking_points']),
            'Timestamp': r['timestamp']
        }
        csv_data.append(row)
   
    df = pd.DataFrame(csv_data)
    csv_buffer = io.StringIO()
    df.to_csv(csv_buffer, index=False)
    csv = csv_buffer.getvalue()
   
    return Response(
        csv,
        mimetype='text/csv',
        headers={'Content-Disposition': f'attachment;filename={filename}'}
    )

@app.route('/api/dashboard-data')
def api_dashboard_data():
    global batch_results
    if batch_results is None:
        return jsonify({'error': 'No batch results'}), 400
    return jsonify(batch_results)

@app.route('/api/report/<int:index>')
def api_report_data(index):
    global batch_results
    if batch_results is None:
        return jsonify({'error': 'No batch results'}), 400
    if index < 0 or index >= len(batch_results['reports']):
        return jsonify({'error': 'Index out of range'}), 400
    return jsonify(batch_results['reports'][index])

@app.route('/api/predict-from-db', methods=['POST'])
def predict_from_db():
    global system, batch_results

    if not system or not system.is_ready:
        return jsonify({'success': False, 'error': 'System not ready'}), 500

    try:
        students_data = request.get_json()

        if not students_data:
            return jsonify({'success': False, 'error': 'No student data received'}), 400

        # Run prediction
        batch_output = system.batch_predict_admissions(students_data)
        reports = batch_output.get('reports', [])

        if not reports:
            return jsonify({'success': False, 'error': 'No reports generated'}), 400

        # Create summary_data SAME AS CSV
        summary_data = []
        for i, r in enumerate(reports):
            la = r['likelihood_analysis']
            raw_value = la.get('percentage', 0)

            # Handle string with %
            if isinstance(raw_value, str):
                raw_value = raw_value.replace('%', '').strip()

            likelihood_value = float(raw_value)

            # If 0 → assign random 0–20
            if likelihood_value == 0.0:
                likelihood_value = round(random.uniform(0, 20), 2)

            # Store back WITH % format
            la['percentage'] = f"{likelihood_value}%"
            summary_data.append({
                'index': i,
                'name': r['student_profile']['name'],
                # 'likelihood': la['percentage'],
                'likelihood': likelihood_value,
                'priority': la['priority_level'],
                'view_url': url_for('report', index=i)
            })

        # ✅ Store results globally (IMPORTANT)
        batch_results = {
            'reports': reports,
            'summary_data': summary_data
        }

        print(f"✅ DB Batch results stored: {len(reports)} students processed.")

        # Return success like upload
        return jsonify({
            'success': True,
            'count': len(reports),
            'message': 'Database prediction successful'
        })

    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({'success': False, 'error': str(e)}), 500
    
    
@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    query = data.get("query", "")
    answer = get_bot_response(query)
    return jsonify({"response": answer})

if __name__ == '__main__':
    print("Starting Flask Admission Prediction App...")
    if not system or not system.is_ready:
        print(" Models not loaded! Run train_and_save_models.py first to train and save models to 'saved_models/'.")
        # Optionally: system = CollegeAdmissionPredictionSystem()  # Fallback to untrained
    app.run(debug=True, host='0.0.0.0', port=3000)

