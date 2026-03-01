import pandas as pd
import numpy as np
import os
import json
from datetime import datetime
from typing import Dict, Any, Optional, List
import joblib
from pathlib import Path
from sklearn.preprocessing import StandardScaler
from sklearn.svm import OneClassSVM
from sklearn.mixture import GaussianMixture
from sklearn.neighbors import NearestNeighbors
from sklearn.metrics import silhouette_score
import warnings
warnings.filterwarnings('ignore') 
from models.AdmissionDataProcessor import AdmissionDataProcessor
from models.AdmissionMLModels import AdmissionMLModels
from models.AdmissionReportGenerator import AdmissionReportGenerator
class CollegeAdmissionPredictionSystem:
    """Main system class that orchestrates data processing, ML models, and reporting."""

    def __init__(self, nu: float = 0.15, n_components: int = 4, n_neighbors: int = 15, random_state: int = 42):
        """
        Initialize the admission prediction system.
        
        Args:
            nu: OCSVM outlier fraction.
            n_components: GMM components.
            n_neighbors: NN neighbors.
            random_state: Random seed.
        """
        self.data_processor = AdmissionDataProcessor()
        self.models = AdmissionMLModels(nu=nu, n_components=n_components, n_neighbors=n_neighbors, random_state=random_state)
        self.report_generator = None
        self.training_data: Optional[pd.DataFrame] = None
        self.feature_names: Optional[List[str]] = None
        self.training_data_size: int = 0
        self.is_ready = False

    def train_system(self, csv_file_path: str, validate: bool = True) -> None:
        """Train the complete system with robust error handling and validation."""
        if not os.path.exists(csv_file_path):
            raise FileNotFoundError(f"CSV file not found: {csv_file_path}")
        
        print("🚀 INITIALIZING COLLEGE ADMISSION PREDICTION SYSTEM")
        print("=" * 100)

        # Step 1: Load and clean data
        print("📂 Step 1: Loading and cleaning data...")
        self.training_data = self.data_processor.load_and_clean_data(csv_file_path, validate_columns=True)
        if self.training_data.empty:
            raise ValueError("No valid data loaded from CSV.")

        # Step 2: Engineer features
        print("🔧 Step 2: Engineering features...")
        engineered_data, self.feature_names = self.data_processor.engineer_features(self.training_data)
        
        # Step 3: Prepare feature matrix
        if self.feature_names is None or len(self.feature_names) == 0:
            raise ValueError("No features engineered.")
        X = engineered_data[self.feature_names].values
        self.training_data_size = len(X)
        print(f"\n📊 Training Data Summary:")
        print(f"   Students: {self.training_data_size}")
        print(f"   Features: {len(self.feature_names)}")
        print(f"   Feature names: {self.feature_names}")
        print(f"   Feature Matrix Shape: {X.shape}")

        # Step 4: Train ML models
        print("🤖 Step 3: Training ML models...")
        self.models.train_models(X, self.feature_names, validate=validate)

        # Step 5: Initialize report generator with dynamic size
        print("📄 Step 4: Initializing report generator...")
        self.report_generator = AdmissionReportGenerator(self.models, self.data_processor)
        # Monkey-patch for dynamic size if not set
        if not hasattr(self.data_processor, 'training_data_size'):
            self.data_processor.training_data_size = self.training_data_size
        elif self.data_processor.training_data_size == 0:
            self.data_processor.training_data_size = self.training_data_size

        self.is_ready = True
        print(f"\n🎉 SYSTEM TRAINING COMPLETED SUCCESSFULLY!")
        print(f"   Ready for predictions on {self.training_data_size} training samples.")

    def predict_student_admission(self, student_data: Dict[str, Any], print_report: bool = True) -> Dict[str, Any]:
        """Predict admission likelihood for a new student with robust feature alignment."""
        if not self.is_ready:
            raise ValueError("System not trained yet! Call train_system() first.")
        if not isinstance(student_data, dict):
            raise ValueError("student_data must be a dictionary.")

        # Ensure student_data has minimal keys; processor handles missing
        required_keys = ['student_name']  # Minimal
        for key in required_keys:
            if key not in student_data:
                student_data[key] = 'Unknown'

        # Engineer features for this student (single row)
        temp_df = pd.DataFrame([student_data])
        try:
            engineered_df, _ = self.data_processor.engineer_features(temp_df)
        except Exception as e:
            raise RuntimeError(f"Feature engineering failed for student: {e}")

        # Align features with training (handle missing columns)
        student_features = np.zeros(len(self.feature_names))
        for i, fname in enumerate(self.feature_names):
            if fname in engineered_df.columns:
                student_features[i] = engineered_df[fname].iloc[0]
            else:
                print(f"⚠️ Warning: Feature '{fname}' missing for student; defaulting to 0.5")
                student_features[i] = 0.5

        # Get prediction
        prediction_results = self.models.predict_likelihood(student_features.tolist())

        # Generate comprehensive report
        report = self.report_generator.generate_comprehensive_report(student_data, prediction_results)

        # Print formatted report if requested
        if print_report:
            self.report_generator.print_formatted_report(report)

        return report

    def batch_predict_admissions(self, students_data: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Batch predict for multiple students."""
        if not self.is_ready:
            raise ValueError("System not trained yet!")
        if not students_data:
            raise ValueError("No student data provided.")

        # Engineer features for batch
        batch_df = pd.DataFrame(students_data)
        try:
            engineered_df, _ = self.data_processor.engineer_features(batch_df)
        except Exception as e:
            raise RuntimeError(f"Batch feature engineering failed: {e}")

        # Align features
        X_batch = np.zeros((len(students_data), len(self.feature_names)))
        for i, fname in enumerate(self.feature_names):
            if fname in engineered_df.columns:
                X_batch[:, i] = engineered_df[fname].values
            else:
                X_batch[:, i] = 0.5
                print(f"⚠️ Warning: Feature '{fname}' missing in batch; defaulting to 0.5")

        # Batch prediction
        batch_results = self.models.batch_predict(X_batch)

        # Generate reports
        reports = []
        for i, student in enumerate(students_data):
            pred = {
                'likelihood': batch_results['likelihoods'][i],
                'ocsvm_inlier': batch_results['ocsvm_inliers'][i],
                'ocsvm_score': batch_results['ocsvm_scores'][i],
                'gmm_probability': batch_results['gmm_probabilities'][i],
                'similarity_score': batch_results['similarity_scores'][i],
                'similar_students_indices': []  # Batch doesn't compute indices; use single if needed
            }
            report = self.report_generator.generate_comprehensive_report(student, pred)
            reports.append(report)

        return {'reports': reports, 'batch_summary': {'num_students': len(students_data), 'avg_likelihood': np.mean(batch_results['likelihoods'])}}

    def get_system_status(self) -> Dict[str, Any]:
        """Get current system status and metrics."""
        status = {
            'is_ready': self.is_ready,
            'training_data_size': self.training_data_size,
            'num_features': len(self.feature_names) if self.feature_names else 0,
            'feature_names': self.feature_names,
            'model_metrics': self.models.get_model_metrics() if self.models.is_trained else {}
        }
        if self.is_ready and self.training_data is not None:
            status['data_preview'] = self.training_data.head(2).to_dict('records')
        return status


def train_and_save_models(csv_file_path: str, save_dir: str = 'models/', validate: bool = True) -> str:
    """Train the system and save models to disk for persistence."""
    # Validate path
    if not os.path.exists(csv_file_path):
        raise FileNotFoundError(f"CSV file not found: {csv_file_path}")
    
    save_path = Path(save_dir)
    save_path.mkdir(parents=True, exist_ok=True)

    # Initialize and train
    print("🚀 Starting model training and save...")
    admission_system = CollegeAdmissionPredictionSystem()
    admission_system.train_system(csv_file_path, validate=validate)

    # Save individual components
    print("💾 Saving models...")
    joblib.dump(admission_system.models.scaler, save_path / 'scaler.pkl')
    joblib.dump(admission_system.models.ocsvm, save_path / 'ocsvm.pkl')
    joblib.dump(admission_system.models.gmm, save_path / 'gmm.pkl')
    joblib.dump(admission_system.models.nn, save_path / 'nn.pkl')
    joblib.dump(admission_system.feature_names, save_path / 'feature_names.pkl')
    
    # Save processor mappings (for reproducibility)
    processor_state = {
        'visit_map': admission_system.data_processor.visit_map,
        'experience_map': admission_system.data_processor.experience_map,
        'local_districts': admission_system.data_processor.local_districts,
        'accommodation_map': admission_system.data_processor.accommodation_map,
        'transport_map': admission_system.data_processor.transport_map,
        'future_map': admission_system.data_processor.future_map,
        'branch_map': admission_system.data_processor.branch_map,
        'high_value_factors': admission_system.data_processor.high_value_factors
    }
    with open(save_path / 'processor_state.json', 'w') as f:
        json.dump(processor_state, f, indent=2)

    # Save training summary
    summary = {
        'training_data_shape': admission_system.training_data.shape,
        'feature_names': admission_system.feature_names,
        'training_data_size': admission_system.training_data_size,
        'timestamp': datetime.now().isoformat(),
        'system_status': admission_system.get_system_status()
    }
    with open(save_path / 'training_summary.json', 'w') as f:
        json.dump(summary, f, indent=2)

    print(f"✅ Models and state saved to {save_dir}")
    print("📝 Summary saved. Ready for deployment (e.g., Flask app)!")
    return str(save_path)


def load_trained_system(save_dir: str = 'models/') -> CollegeAdmissionPredictionSystem:
    """Load a trained system from disk."""
    save_path = Path(save_dir)
    if not save_path.exists():
        raise FileNotFoundError(f"Saved models directory not found: {save_dir}")

    # Initialize empty system
    system = CollegeAdmissionPredictionSystem()
    
    # Load models
    system.models.scaler = joblib.load(save_path / 'scaler.pkl')
    system.models.ocsvm = joblib.load(save_path / 'ocsvm.pkl')
    system.models.gmm = joblib.load(save_path / 'gmm.pkl')
    system.models.nn = joblib.load(save_path / 'nn.pkl')
    system.feature_names = joblib.load(save_path / 'feature_names.pkl')
    
    # Load processor state
    with open(save_path / 'processor_state.json', 'r') as f:
        state = json.load(f)
    # Restore mappings (assuming they are dicts/lists)
    for attr, value in state.items():
        setattr(system.data_processor, attr, value)
    
    # Load summary for size
    with open(save_path / 'training_summary.json', 'r') as f:
        summary = json.load(f)
    system.training_data_size = summary['training_data_size']
    system.data_processor.training_data_size = system.training_data_size
    
    # Set ready
    system.models.is_trained = True
    system.is_ready = True
    system.models.model_metrics = summary.get('system_status', {}).get('model_metrics', {})
    
    print(f"✅ System loaded from {save_dir}")
    print(f"   Ready for {system.training_data_size} training samples.")
    return system
