from datetime import datetime

from typing import Dict, Any, List, Optional
import numpy as np
import pandas as pd
class AdmissionReportGenerator:
    """Generate comprehensive admission reports with enhanced integration and dynamic content."""

    def __init__(self, models, data_processor):
        """
        Initialize the report generator.
        
        Args:
            models: Trained AdmissionMLModels instance.
            data_processor: AdmissionDataProcessor instance.
        """
        if not hasattr(models, 'is_trained') or not models.is_trained:
            raise ValueError("Models must be trained before initializing the report generator.")
        if not hasattr(data_processor, 'engineer_features'):
            raise ValueError("Data processor must support feature engineering.")
        
        self.models = models
        self.data_processor = data_processor
        # Dynamic training data size
        self.training_data_size = getattr(data_processor, 'training_data_size', 721)  # Fallback if not set

    def generate_comprehensive_report(self, student_data: Dict[str, Any], prediction_results: Dict[str, Any]) -> Dict[str, Any]:
        """Generate complete admission likelihood report with dynamic scoring and reasoning."""
        # Validate inputs
        if not isinstance(student_data, dict):
            raise ValueError("student_data must be a dictionary.")
        if 'student_name' not in student_data:
            student_data['student_name'] = 'Unknown Student'
        
        # Extract student information
        student_name = student_data.get('student_name', 'Unknown Student')
        mht_cet = student_data.get('mht_cet_score', 0)
        jee_score = student_data.get('jee_score', 0)
        
        # Calculate priority and confidence
        likelihood = prediction_results['likelihood']
        priority = self._determine_priority(likelihood)
        confidence = self._determine_confidence(likelihood, prediction_results.get('ocsvm_inlier', True))
        
        # Generate reasoning (enhanced with data)
        reasoning = self._generate_reasoning(student_data, prediction_results)
        
        # Generate action plan
        action_plan = self._generate_action_plan(student_data, likelihood, priority)
        
        # Dynamic detailed scoring via feature engineering
        detailed_scoring = self._get_detailed_scoring(student_data)
        
        # Create comprehensive report
        report = {
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'student_profile': {
                'name': student_name,
                'mobile': student_data.get('mobile_number', 'Not provided'),
                'mht_cet_score': mht_cet,
                'jee_score': jee_score,
                'branch_preference': student_data.get('branch', 'Unknown'),
                'district': student_data.get('district', 'Unknown'),
                'gender': student_data.get('gender', 'Unknown'),
                'admission_category': student_data.get('admission_category', 'Unknown')
            },
            'likelihood_analysis': {
                'overall_score': round(likelihood, 3),
                'percentage': f"{likelihood * 100:.1f}%",
                'confidence_level': confidence,
                'priority_level': priority,
                'model_classification': 'Similar to Admits' if prediction_results.get('ocsvm_inlier', True) else 'Outlier Profile'
            },
            'detailed_scoring': detailed_scoring,
            'prediction_reasoning': reasoning,
            'action_strategy': action_plan,
            'technical_details': {
                'ocsvm_score': round(prediction_results.get('ocsvm_score', 0.0), 3),
                'similarity_score': round(prediction_results.get('similarity_score', 0.0), 3),
                'gmm_probability': round(prediction_results.get('gmm_probability', 0.0), 6),
                'training_data_size': self.training_data_size,
                'model_version': '2.0',  # Updated version
                'feature_names': self.models.feature_names if hasattr(self.models, 'feature_names') else []
            }
        }
        
        return report

    def _determine_priority(self, likelihood: float) -> str:
        """Determine priority level based on likelihood threshold."""
        if likelihood >= 0.8:
            return 'CRITICAL'
        elif likelihood >= 0.6:
            return 'HIGH'
        elif likelihood >= 0.4:
            return 'MEDIUM'
        else:
            return 'LOW'

    def _determine_confidence(self, likelihood: float, is_inlier: bool) -> str:
        """Determine confidence level with inlier adjustment."""
        base = 'HIGH' if likelihood > 0.7 else 'MEDIUM' if likelihood > 0.5 else 'LOW'
        inlier_str = 'Inlier' if is_inlier else 'Outlier'
        return f"{base} ({inlier_str})"

    def _get_detailed_scoring(self, student_data: Dict[str, Any]) -> Dict[str, Dict[str, Any]]:
        """Get detailed scoring by engineering features dynamically."""
        # Convert to DataFrame for processor compatibility
        student_df = pd.DataFrame([student_data])
        
        try:
            # Use data processor to engineer features
            engineered_df, feature_names = self.data_processor.engineer_features(student_df)
            engineered_row = engineered_df.iloc[0].to_dict()
        except Exception as e:
            print(f"⚠️ Feature engineering failed: {e}. Using fallback scoring.")
            # Fallback to simple computation
            academic = (student_data.get('mht_cet_score', 0) * 0.7 + student_data.get('jee_score', 0) * 0.3) / 100
            return {
                'academic_score': {'score': np.clip(academic, 0.0, 1.0), 'interpretation': 'Strong if >0.7'},
                'engagement_score': {'score': 0.5, 'interpretation': 'Fallback: Medium engagement'},
                'proximity_score': {'score': 1.0 if student_data.get('district') in ['Kolhapur', 'Sangli', 'Satara', 'Pune'] else 0.6, 'interpretation': 'Local advantage'},
                'commitment_score': {'score': 0.5, 'interpretation': 'Fallback: Medium commitment'},
                'branch_score': {'score': 0.95 if 'Computer' in str(student_data.get('branch', '')) else 0.7, 'interpretation': 'High-demand branch boost'},
                'choice_factor_score': {'score': 0.5, 'interpretation': 'Fallback: Neutral factors'}
            }
        
        # Extract and format scores
        scores = {}
        core_features = ['academic_score', 'engagement_score', 'proximity_score', 'commitment_score', 'branch_score', 'choice_factor_score']
        interpretations = {
            'academic_score': 'Strong if >0.7 (weighted MHT-CET/JEE)',
            'engagement_score': 'High if visited campus and positive experience',
            'proximity_score': 'Advantage for local districts (Kolhapur, Sangli, etc.)',
            'commitment_score': 'Boost for clear future plans and stable accommodation',
            'branch_score': 'Higher for CS/AI branches due to demand',
            'choice_factor_score': 'Elevated by mentions of placements, faculty, autonomy'
        }
        
        for feature in core_features:
            score = engineered_row.get(feature, 0.5)
            scores[feature] = {
                'score': round(np.clip(score, 0.0, 1.0), 3),
                'interpretation': interpretations.get(feature, 'Feature-based score')
            }
        
        return scores

    def _generate_reasoning(self, student_data: Dict[str, Any], prediction_results: Dict[str, Any]) -> Dict[str, List[str]]:
        """Generate dynamic reasoning based on student data and predictions."""
        positive = []
        risks = []
        
        # Dynamic positives
        if student_data.get('mht_cet_score', 0) > 80:
            positive.append('Strong MHT-CET score aligns with top admits.')
        if student_data.get('district') in ['Kolhapur', 'Sangli', 'Satara', 'Pune']:
            positive.append('Local district provides proximity and retention advantage.')
        visit = student_data.get('visited_before', 'Unknown')
        if visit == 'Yes':
            positive.append(f"Campus visit ({visit}) indicates high interest.")
        experience = student_data.get('admission_experience', 'Unknown')
        if experience in ['Excellent', 'Very Good']:
            positive.append(f"Positive admission experience ({experience}).")
        
        # Risks
        if not prediction_results.get('ocsvm_inlier', True):
            risks.append('Outlier profile—requires targeted outreach to confirm fit.')
        if student_data.get('mht_cet_score', 0) < 50:
            risks.append('Lower academic score may need scholarship discussion.')
        
        # Add similarity if high
        if prediction_results.get('similarity_score', 0) > 0.7:
            positive.append('Profile highly similar to successful admits.')
        
        return {'positive_indicators': positive, 'risk_factors': risks}

    def _generate_action_plan(self, student_data: Dict[str, Any], likelihood: float, priority: str) -> Dict[str, Any]:
        """Generate tailored action plan based on priority and data."""
        branch = student_data.get('branch', 'your preferred branch')
        actions = ['Call within 24 hours for confirmation.']
        
        if priority in ['CRITICAL', 'HIGH']:
            actions.extend(['Schedule personalized campus tour.', 'Offer priority fee waiver discussion.'])
        elif priority == 'MEDIUM':
            actions.append('Send follow-up email with branch-specific success stories.')
        else:
            actions.extend(['General info packet.', 'Referral to alumni network.'])
        
        points = [
            f"Emphasize 90%+ placement rate for {branch}.",
            f"Personalize: '{branch}' features top faculty and industry ties.",
            "Highlight autonomous status and NAAC/NBA accreditation."
        ]
        
        if student_data.get('district') not in ['Kolhapur', 'Sangli', 'Satara', 'Pune']:
            points.append("Discuss hostel options and transport support for non-local students.")
        
        return {
            'priority_level': priority,
            'success_probability': f"{likelihood * 100:.1f}%",
            'immediate_actions': actions,
            'talking_points': points
        }

    def print_formatted_report(self, report: Dict[str, Any]) -> None:
        """Print formatted report to console with enhanced visuals."""
        print("\n" + "=" * 100)
        print("🎓 ADMISSION LIKELIHOOD PREDICTION REPORT")
        print("=" * 100)
        
        # Student Profile
        profile = report['student_profile']
        print(f"\n👤 STUDENT PROFILE")
        print("-" * 40)
        print(f"Name: {profile['name']}")
        print(f"Mobile: {profile['mobile']}")
        print(f"MHT-CET Score: {profile['mht_cet_score']}")
        print(f"JEE Score: {profile['jee_score']}")
        print(f"Branch Preference: {profile['branch_preference']}")
        print(f"District: {profile['district']}")
        print(f"Gender: {profile['gender']}")
        print(f"Admission Category: {profile['admission_category']}")
        
        # Likelihood Analysis
        analysis = report['likelihood_analysis']
        print(f"\n🎯 LIKELIHOOD ANALYSIS")
        print("-" * 40)
        print(f"Overall Score: {analysis['overall_score']:.3f} ({analysis['percentage']})")
        print(f"Priority Level: {analysis['priority_level']}")
        print(f"Confidence: {analysis['confidence_level']}")
        print(f"Classification: {analysis['model_classification']}")
        
        # Detailed Scoring (Table-like)
        print(f"\n📊 DETAILED SCORING")
        print("-" * 60)
        print(f"{'Category':<25} {'Score':<8} {'Interpretation'}")
        print("-" * 60)
        for category, details in report['detailed_scoring'].items():
            cat_name = category.replace('_', ' ').title()
            print(f"{cat_name:<25} {details['score']:<8.3f} {details['interpretation']}")
        
        # Prediction Reasoning
        reasoning = report['prediction_reasoning']
        print(f"\n✅ POSITIVE INDICATORS")
        print("-" * 40)
        for i, indicator in enumerate(reasoning['positive_indicators'], 1):
            print(f"{i}. {indicator}")
        
        if reasoning['risk_factors']:
            print(f"\n⚠️ RISK FACTORS")
            print("-" * 40)
            for i, risk in enumerate(reasoning['risk_factors'], 1):
                print(f"{i}. {risk}")
        
        # Action Strategy
        strategy = report['action_strategy']
        print(f"\n🎯 IMMEDIATE ACTION PLAN")
        print("-" * 40)
        print(f"Priority: {strategy['priority_level']}")
        print(f"Success Probability: {strategy['success_probability']}")
        print(f"\nImmediate Actions:")
        for i, action in enumerate(strategy['immediate_actions'], 1):
            print(f"  {i}. {action}")
        
        print(f"\nTalking Points:")
        for point in strategy['talking_points']:
            print(f"  • {point}")
        
        # Technical Details (Summary)
        tech = report['technical_details']
        print(f"\n🔧 TECHNICAL DETAILS")
        print("-" * 40)
        print(f"OCSVM Score: {tech['ocsvm_score']:.3f}")
        print(f"Similarity Score: {tech['similarity_score']:.3f}")
        print(f"GMM Probability: {tech['gmm_probability']:.6f}")
        print(f"Training Data Size: {tech['training_data_size']}")
        print(f"Model Version: {tech['model_version']}")
        
        print("\n" + "=" * 100)