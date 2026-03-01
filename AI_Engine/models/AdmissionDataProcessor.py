import pandas as pd
import numpy as np
import re
from typing import Dict, List, Optional, Tuple
class AdmissionDataProcessor:
    """Handle data loading, cleaning, and feature engineering with enhanced robustness."""

    def __init__(self):
        self.feature_columns = {
            'Students Full Name (As Per College JUNO Software)': 'student_name',
            'Enter Students Mobile Number (WhatsApp)': 'mobile_number',
            'Gender': 'gender',
            'F.Y. Admission Category': 'admission_category',
            'Branch': 'branch',
            'District': 'district',
            'Taluka': 'taluka',
            'MHT-CET 2025-26 Score': 'mht_cet_score',
            'JEE 2025-26 Score': 'jee_score',
            'Q.1. What are the main factors to choose   D. Y. Patil College of Engineering & Technology \\n( DYPCET) for your admission ?': 'choice_factors',
            'Q. 2. How you come to Know about  DYPCET': 'awareness_source',
            'Q. 3. Have you visited DYPCET  before taking admission to DYPCET': 'visited_before',
            'Q. 4. How is your experience during admission  reporting at DYPCET ': 'admission_experience',
            'Q. 5.What are your future plans after completion of your graduation': 'future_plans',
            'Q. 8. Have you attended admission seminar organized by DYPCET': 'attended_seminar',
            'Q. 9. Where you plan to stay as DYPCET student': 'accommodation',
            'Q. 10. Your Mode of daily travel to college': 'transport_mode'
        }
        # Enhanced mappings for better granularity and data-driven adjustments
        self.visit_map = {'Yes': 1.0, 'No': 0.0, 'Unknown': 0.3}
        self.experience_map = {
            'Excellent': 1.0, 'Very Good': 0.8, 'Good': 0.6,
            'Average': 0.4, 'Need Improvement': 0.2, 'Poor': 0.1, 'Unknown': 0.6
        }
        self.local_districts = ['Kolhapur', 'Sangli', 'Satara', 'Pune']
        self.accommodation_map = {
            'Private Hostel': 0.9, 'Home': 0.8, 'Relatives': 0.7, 'College Hostel': 0.85, 'Unknown': 0.6
        }
        self.transport_map = {
            'Walking': 0.9, 'College Bus': 0.8, 'Two Wheelers': 0.7,
            'Public Transportation- MSRTC/KMT Bus': 0.6, 'Bicycle': 0.8, 'Four Wheelers': 0.65, 'Unknown': 0.5
        }
        self.future_map = {
            'Job': 0.8, 'Higher Education': 0.7, 'Competitive exams.': 0.6,
            'Entrepreneurship': 0.9, 'Not Decided': 0.4, 'Unknown': 0.5
        }
        self.branch_map = {
            'Computer Science & Engineering': 0.85,
            'Computer Science & Engineering (Artificial Intelligence & Machine Learning)': 0.80,
            'Computer Science & Engineering (Data Science)': 0.75,
            'Electronics & Telecommunication Engineering': 0.65,
            'Mechanical Engineering': 0.60,
            'Civil Engineering': 0.55,
            'Chemical Engineering': 0.50,
            'Unknown': 0.40
        }
        self.high_value_factors = ['placement', 'autonomous', 'faculty', 'naac', 'nba', 'infrastructure', 'location']

    def clean_numeric_score(self, score_str) -> float:
        """Clean and normalize academic scores with improved outlier detection and logging."""
        if pd.isna(score_str):
            return np.nan

        score_str = str(score_str).strip().lower()

        # Handle special cases more comprehensively
        special_cases = ['not', 'given', 'attempted', 'yes', 'no', 'unknown', 'na', 'nil', '']
        if any(case in score_str for case in special_cases):
            return 0.0

        # Extract all numeric parts, but prioritize the first meaningful one
        numbers = re.findall(r'[\d.]+', score_str)
        if not numbers:
            return 0.0

        try:
            # Take the first number, but check for multi-part scores (e.g., "85/200")
            if '/' in score_str:
                parts = score_str.split('/')
                if len(parts) == 2 and parts[1].strip().isdigit():
                    total = float(parts[1])
                    obtained = float(numbers[0])
                    score = (obtained / total) * 100 if total > 0 else 0.0
                else:
                    score = float(numbers[0])
            else:
                score = float(numbers[0])

            # Robust outlier handling: Cap at 99th percentile equivalent (assuming ~200 max raw)
            if score > 200:
                score = min((score / 2), 100)  # Rough conversion for raw scores
            elif score > 100:
                score = min(score / 10, 100)  # Percentile conversion

            score = max(0.0, min(score, 100.0))  # Strict bounds
            return score
        except (ValueError, ZeroDivisionError):
            return 0.0

    def load_and_clean_data(self, csv_file_path: str, validate_columns: bool = True) -> pd.DataFrame:
        """Load CSV data and perform initial cleaning with validation and consistent imputation."""
        print("📂 Loading admission data...")
        try:
            df = pd.read_csv(csv_file_path, low_memory=False)
        except FileNotFoundError:
            raise ValueError(f"CSV file not found: {csv_file_path}")
        except pd.errors.EmptyDataError:
            raise ValueError("CSV file is empty")

        print(f"   Initial data shape: {df.shape}")
        print(f"   Columns found: {list(df.columns)}")

        # Robust column selection and renaming
        available_columns = [col for col in self.feature_columns.keys() if col in df.columns]
        if validate_columns and len(available_columns) < 5:  # Arbitrary threshold for warning
            print("   ⚠️ Warning: Fewer columns than expected; check CSV structure.")
        
        if not available_columns:
            raise ValueError("No matching columns found in CSV.")

        clean_df = df[available_columns].rename(columns=self.feature_columns).copy()

        # Clean academic scores with progress indication for large files
        score_cols = ['mht_cet_score', 'jee_score']
        for col in score_cols:
            if col in clean_df.columns:
                print(f"   Cleaning {col}...")
                clean_df[col] = clean_df[col].apply(self.clean_numeric_score)

        # Consistent imputation: Use median for both scores (better than 0 for JEE)
        for col in score_cols:
            if col in clean_df.columns:
                median_val = clean_df[col].median()
                clean_df[col] = clean_df[col].fillna(median_val)
                print(f"   Imputed {col} with median: {median_val:.1f}")

        # Categorical: Use mode for non-unknown fills if possible, fallback to 'Unknown'
        cat_cols = [col for col in clean_df.columns if col not in score_cols + ['student_name', 'mobile_number']]
        for col in cat_cols:
            mode_val = clean_df[col].mode().iloc[0] if not clean_df[col].mode().empty else 'Unknown'
            clean_df[col] = clean_df[col].fillna(mode_val)

        # Data validation: Check for anomalies
        for col in score_cols:
            if col in clean_df.columns:
                anomalies = clean_df[col][(clean_df[col] < 0) | (clean_df[col] > 100)].sum()
                if anomalies > 0:
                    print(f"   ⚠️ {anomalies} anomalous values in {col} (out of bounds)")

        print(f"   Cleaned data shape: {clean_df.shape}")
        print(f"   Missing values post-clean: {clean_df.isnull().sum().sum()}")

        return clean_df

    def engineer_features(self, df: pd.DataFrame) -> Tuple[pd.DataFrame, List[str]]:
        """Create engineered features with enhanced logic, data-driven adjustments, and robustness."""
        print("🔧 Engineering features...")

        df_features = df.copy()

        # Ensure all required columns exist with safe defaults
        required_cats = [
            'visited_before', 'admission_experience', 'attended_seminar', 'district',
            'accommodation', 'transport_mode', 'future_plans', 'branch', 'choice_factors'
        ]
        for col in required_cats:
            if col not in df_features.columns:
                df_features[col] = 'Unknown'
                print(f"   ⚠️ Added missing column: {col}")

        # 1. Academic Performance Score (0-1 scale) - Now with optional data-driven weights
        mht_weight, jee_weight = 0.7, 0.3  # Could be tuned via grid search in ML pipeline
        mht_scores = df_features.get('mht_cet_score', pd.Series([0.0]))
        jee_scores = df_features.get('jee_score', pd.Series([0.0]))
        df_features['academic_score'] = np.clip(
            (mht_scores * mht_weight + jee_scores * jee_weight) / 100.0, 0.0, 1.0
        )

        # 2. Engagement Level Score - Enhanced seminar scoring with fuzzy matching
        df_features['visit_score'] = df_features.get('visited_before', pd.Series(['Unknown'])).map(self.visit_map).fillna(0.3)

        df_features['experience_score'] = df_features.get('admission_experience', pd.Series(['Unknown'])).map(self.experience_map).fillna(0.5)

        def seminar_score(seminar_str: str) -> float:
            if pd.isna(seminar_str) or str(seminar_str).strip() == 'Unknown':
                return 0.3
            seminar_str = str(seminar_str).lower().strip()
            if 'no' in seminar_str or 'did not' in seminar_str:
                return 0.0
            elif 'kolhapur' in seminar_str and 'seminar' in seminar_str:
                return 1.0
            elif any(term in seminar_str for term in ['online', 'youtube', 'virtual']):
                return 0.7
            elif 'yes' in seminar_str:
                return 0.9
            else:
                # Fuzzy boost if partial match
                yes_indicators = ['attended', 'participated', 'joined']
                return 0.9 if any(ind in seminar_str for ind in yes_indicators) else 0.3

        df_features['seminar_score'] = df_features.get('attended_seminar', pd.Series(['Unknown'])).apply(seminar_score)

        df_features['engagement_score'] = np.clip(
            df_features['visit_score'] * 0.4 +
            df_features['experience_score'] * 0.4 +
            df_features['seminar_score'] * 0.2, 0.0, 1.0
        )

        # 3. Geographic Proximity Score - Now with taluka-level refinement if available
        def proximity_score(district: str, taluka: Optional[str] = None) -> float:
            district = str(district).strip()
            if district in self.local_districts:
                # Bonus for local talukas if data available
                if taluka and str(taluka).strip() in ['Karvir', 'Panhala', 'Hatkanangle']:  # Example local talukas
                    return 1.0
                return 0.9
            return 0.6 if district != 'Unknown' else 0.5

        df_features['proximity_score'] = df_features.apply(
            lambda row: proximity_score(row.get('district', 'Unknown'), row.get('taluka', None)), axis=1
        )

        # 4. Commitment Indicators Score - With cross-feature interactions
        df_features['accommodation_score'] = df_features.get('accommodation', pd.Series(['Unknown'])).map(self.accommodation_map).fillna(0.5)

        df_features['transport_score'] = df_features.get('transport_mode', pd.Series(['Unknown'])).map(self.transport_map).fillna(0.5)

        df_features['future_score'] = df_features.get('future_plans', pd.Series(['Unknown'])).map(self.future_map).fillna(0.5)

        # Interaction: Boost commitment if local proximity + home accommodation
        local_boost = df_features['proximity_score'] > 0.8
        home_accomm = df_features['accommodation_score'] >= 0.8
        df_features['commitment_score'] = np.clip(
            df_features['accommodation_score'] * 0.4 +
            df_features['transport_score'] * 0.3 +
            df_features['future_score'] * 0.3 +
            (0.1 if (local_boost & home_accomm).any() else 0.0),  # Per-row boost
            0.0, 1.0
        )

        # 5. Branch Preference Score - Data-driven: Could weight by enrollment stats if available
        df_features['branch_score'] = df_features.get('branch', pd.Series(['Unknown'])).map(self.branch_map).fillna(0.6)

        # 6. Choice Factor Analysis Score - Enhanced with factor counting and normalization
        def analyze_choice_factors(factors_str: str) -> float:
            if pd.isna(factors_str) or str(factors_str).strip() == 'Unknown':
                return 0.5

            factors_str = str(factors_str).lower()
            matched_factors = sum(1 for factor in self.high_value_factors if factor in factors_str)
            score = 0.4 + (matched_factors * 0.1)  # Normalized boost (max 1.0 for 6 factors)
            # Penalty for negative mentions (e.g., complaints)
            if any(neg in factors_str for neg in ['bad', 'poor', 'issue']):
                score = max(0.2, score - 0.1)
            return min(np.clip(score, 0.0, 1.0), 1.0)

        df_features['choice_factor_score'] = df_features.get('choice_factors', pd.Series(['Unknown'])).apply(analyze_choice_factors)

        # Normalized raw scores for final features
        df_features['mht_cet_score_norm'] = df_features.get('mht_cet_score', 0.0) / 100.0
        df_features['jee_score_norm'] = df_features.get('jee_score', 0.0) / 100.0

        # Final feature set
        final_features = [
            'academic_score', 'engagement_score', 'proximity_score',
            'commitment_score', 'branch_score', 'choice_factor_score',
            'mht_cet_score_norm', 'jee_score_norm'
        ]

        # Ensure all features are present and clipped
        for feature in final_features:
            if feature not in df_features.columns:
                df_features[feature] = 0.5
            else:
                df_features[feature] = np.clip(df_features[feature], 0.0, 1.0)

        # Summary statistics for features
        feature_stats = df_features[final_features].describe()
        print("   Feature statistics:\n", feature_stats.round(3))

        print(f"   Created {len(final_features)} engineered features")
        return df_features, final_features