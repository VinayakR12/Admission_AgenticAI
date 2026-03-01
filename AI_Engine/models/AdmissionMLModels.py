import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.svm import OneClassSVM
from sklearn.mixture import GaussianMixture
from sklearn.neighbors import NearestNeighbors
from sklearn.metrics import silhouette_score
from typing import List, Dict, Any, Tuple, Optional
import warnings
warnings.filterwarnings('ignore')
# class AdmissionMLModels:
#     """Machine Learning models for admission prediction with enhanced robustness and tuning."""

#     def __init__(self, nu: float = 0.15, n_components: int = 4, n_neighbors: int = 15, random_state: int = 42):
#         """
#         Initialize models with tunable hyperparameters.
        
#         Args:
#             nu: Outlier fraction for OCSVM (default: 0.15).
#             n_components: Number of components for GMM (default: 4).
#             n_neighbors: Number of neighbors for NN (default: 15).
#             random_state: Random seed for reproducibility.
#         """
#         self.scaler = StandardScaler()
#         self.ocsvm = None
#         self.gmm = None
#         self.nn = None
#         self.feature_names: Optional[List[str]] = None
#         self.is_trained = False
#         self.random_state = random_state
#         # Tunable params as class attrs for easy access
#         self.nu = nu
#         self.n_components = n_components
#         self.n_neighbors = n_neighbors
#         # Store model performance metrics
#         self.model_metrics: Dict[str, Any] = {}

#     def train_models(self, X: np.ndarray, feature_names: List[str], validate: bool = True) -> None:
#         """Train all ML models on the feature matrix with optional validation and robustness checks."""
#         if X.shape[0] < 10:
#             raise ValueError("Insufficient data for training (need at least 10 samples).")
        
#         print("🤖 Training ML models...")
#         self.feature_names = feature_names

#         # Robust scaling: Handle any remaining NaNs/Infs
#         X_clean = np.nan_to_num(X, nan=0.0, posinf=1.0, neginf=0.0)
#         X_scaled = self.scaler.fit_transform(X_clean)
#         print(f"   Standardized feature matrix: {X_scaled.shape}")

#         # 1. One-Class SVM with kernel selection and contamination tuning
#         print("   Training One-Class SVM...")
#         self.ocsvm = OneClassSVM(
#             kernel='rbf',
#             gamma='scale',
#             nu=self.nu,
#             random_state=self.random_state
#         )
#         self.ocsvm.fit(X_scaled)

#         # 2. Gaussian Mixture Model with BIC/AIC for component selection (simplified here; could be extended)
#         print("   Training Gaussian Mixture Model...")
#         self.gmm = GaussianMixture(
#             n_components=self.n_components,
#             covariance_type='full',
#             random_state=self.random_state,
#             max_iter=200,
#             tol=1e-4
#         )
#         self.gmm.fit(X_scaled)

#         # 3. Nearest Neighbors with metric tuning option
#         print("   Training Nearest Neighbors...")
#         self.nn = NearestNeighbors(
#             n_neighbors=min(self.n_neighbors, X_scaled.shape[0] - 1),  # Avoid exceeding samples
#             metric='euclidean',
#             algorithm='auto'
#         )
#         self.nn.fit(X_scaled)

#         # Optional validation
#         if validate:
#             self._validate_models(X_scaled)
#         else:
#             print("   Skipping validation as requested.")

#         self.is_trained = True
#         print("✅ All models trained successfully!")

#     def _validate_models(self, X_scaled: np.ndarray) -> None:
#         """Enhanced model validation with additional metrics and outlier analysis."""
#         print("   Validating models...")

#         # OCSVM: Inlier rate and decision function stats
#         predictions = self.ocsvm.predict(X_scaled)
#         decision_scores = self.ocsvm.decision_function(X_scaled)
#         inlier_rate = np.mean(predictions == 1)
#         outlier_fraction = 1 - inlier_rate
#         self.model_metrics['ocsvm'] = {
#             'inlier_rate': inlier_rate,
#             'outlier_fraction': outlier_fraction,
#             'decision_score_mean': np.mean(decision_scores),
#             'decision_score_std': np.std(decision_scores)
#         }
#         print(f"     OCSVM inlier rate: {inlier_rate:.3f} (outliers: {outlier_fraction:.3f})")

#         # GMM: Silhouette, BIC, and log-likelihood
#         gmm_labels = self.gmm.predict(X_scaled)
#         if len(np.unique(gmm_labels)) > 1:  # Only if clustering is meaningful
#             silhouette = silhouette_score(X_scaled, gmm_labels)
#         else:
#             silhouette = -1.0  # Invalid clustering
#         log_likelihood = self.gmm.score(X_scaled)
#         bic = self.gmm.bic(X_scaled)
#         self.model_metrics['gmm'] = {
#             'silhouette_score': silhouette,
#             'log_likelihood': log_likelihood,
#             'bic': bic
#         }
#         print(f"     GMM silhouette score: {silhouette:.3f}, Log-likelihood: {log_likelihood:.3f}")

#         # NN: Average k-distance and coverage
#         distances, _ = self.nn.kneighbors(X_scaled)
#         avg_distance = np.mean(distances[:, 1:])  # Exclude self-distance
#         self.model_metrics['nn'] = {'avg_distance': avg_distance}
#         print(f"     NN average distance: {avg_distance:.3f}")

#         # Overall data health
#         feature_corrs = np.corrcoef(X_scaled.T)
#         high_corrs = np.sum(np.abs(np.triu(feature_corrs, k=1)) > 0.8)
#         print(f"     High correlations (>0.8): {high_corrs}")

#     def predict_likelihood(self, student_features: List[float]) -> Dict[str, Any]:
#         """Predict admission likelihood for a single student with robust input handling."""
#         if not self.is_trained:
#             raise ValueError("Models not trained yet!")
        
#         if len(student_features) != len(self.feature_names):
#             raise ValueError(f"Expected {len(self.feature_names)} features, got {len(student_features)}.")

#         # Prepare features robustly
#         feature_array = np.array(student_features).reshape(1, -1)
#         feature_array = np.nan_to_num(feature_array, nan=0.5, posinf=1.0, neginf=0.0)  # Safe defaults
#         feature_scaled = self.scaler.transform(feature_array)

#         # Model predictions with error handling
#         try:
#             # 1. OCSVM
#             ocsvm_score = self.ocsvm.decision_function(feature_scaled)[0]
#             ocsvm_inlier = self.ocsvm.predict(feature_scaled)[0] == 1

#             # 2. GMM
#             gmm_log_prob = self.gmm.score_samples(feature_scaled)[0]
#             gmm_probability = np.exp(gmm_log_prob)

#             # 3. NN Similarity
#             distances, indices = self.nn.kneighbors(feature_scaled, n_neighbors=min(self.n_neighbors, self.nn.n_samples_fit_))
#             avg_distance = np.mean(distances[0, 1:]) if len(distances[0]) > 1 else distances[0, 0]  # Fallback to self if no neighbors
#             similarity_score = 1 / (1 + avg_distance + 1e-8)

#             # Composite likelihood
#             likelihood = self._calculate_composite_likelihood(
#                 student_features, ocsvm_inlier, similarity_score, ocsvm_score, gmm_probability
#             )

#             return {
#                 'likelihood': likelihood,
#                 'ocsvm_inlier': ocsvm_inlier,
#                 'ocsvm_score': ocsvm_score,
#                 'gmm_probability': gmm_probability,
#                 'similarity_score': similarity_score,
#                 'similar_students_indices': indices[0].tolist(),  # Convert to list for JSON compatibility
#                 'model_metrics': self.model_metrics  # Include for context
#             }
#         except Exception as e:
#             raise RuntimeError(f"Prediction failed: {str(e)}")

#     def _calculate_composite_likelihood(
#         self, 
#         features: List[float], 
#         is_inlier: bool, 
#         similarity: float, 
#         ocsvm_score: float, 
#         gmm_prob: float
#     ) -> float:
#         """Enhanced composite likelihood with GMM integration and data-driven weights."""
#         # Extract features by index (assuming fixed order from engineer_features)
#         academic_score = features[0]
#         engagement_score = features[1]
#         proximity_score = features[2]
#         commitment_score = features[3]
#         branch_score = features[4]
#         choice_factor_score = features[5]

#         # Weights tunable based on feature importance (e.g., from a prior RandomForest)
#         weights = {
#             'academic': 0.30,      # Highest weight
#             'engagement': 0.15,
#             'proximity': 0.10,
#             'commitment': 0.10,
#             'branch': 0.10,
#             'choice': 0.10,
#             'gmm': 0.10,
#             'similarity': 0.05
#         }

#         # Base score modulated by GMM probability
#         base_score = 0.5 * gmm_prob  # Anchor to data density

#         # Inlier path: Emphasize alignment
#         if is_inlier:
#             boosts = (
#                 academic_score * weights['academic'] +
#                 engagement_score * weights['engagement'] +
#                 proximity_score * weights['proximity'] +
#                 commitment_score * weights['commitment'] +
#                 branch_score * weights['branch'] +
#                 choice_factor_score * weights['choice'] +
#                 similarity * weights['similarity']
#             )
#             likelihood = np.clip(base_score + boosts, 0.0, 1.0)
#         else:
#             # Outlier path: Penalize but allow recovery via strong signals
#             outlier_penalty = max(ocsvm_score * 0.15, -0.20)  # Stronger penalty for deep outliers
#             recovery = (
#                 academic_score * (weights['academic'] * 0.8) +  # Slightly reduced
#                 gmm_prob * weights['gmm'] +
#                 similarity * (weights['similarity'] * 2)  # Boost similarity for outliers
#             )
#             likelihood = np.clip(base_score + recovery + outlier_penalty, 0.0, 1.0)

#         # Final calibration: Softmax-like normalization if needed (simplified)
#         return float(likelihood)

#     def batch_predict(self, X_new: np.ndarray) -> Dict[str, np.ndarray]:
#         """Batch prediction for multiple students (new method for efficiency)."""
#         if not self.is_trained:
#             raise ValueError("Models not trained yet!")
        
#         X_new_clean = np.nan_to_num(X_new, nan=0.5, posinf=1.0, neginf=0.0)
#         X_new_scaled = self.scaler.transform(X_new_clean)

#         # Vectorized predictions
#         ocsvm_scores = self.ocsvm.decision_function(X_new_scaled)
#         ocsvm_inliers = self.ocsvm.predict(X_new_scaled) == 1
#         gmm_log_probs = self.gmm.score_samples(X_new_scaled)
#         gmm_probs = np.exp(gmm_log_probs)

#         distances, _ = self.nn.kneighbors(X_new_scaled)
#         avg_distances = np.mean(distances[:, 1:], axis=1)  # Exclude self
#         avg_distances = np.where(np.isnan(avg_distances), distances[:, 0], avg_distances)  # Fallback
#         similarity_scores = 1 / (1 + avg_distances + 1e-8)

#         # Composite (vectorized)
#         likelihoods = np.zeros(len(X_new))
#         for i in range(len(X_new)):
#             likelihoods[i] = self._calculate_composite_likelihood(
#                 X_new[i].tolist(), ocsvm_inliers[i], similarity_scores[i], 
#                 ocsvm_scores[i], gmm_probs[i]
#             )

#         return {
#             'likelihoods': likelihoods,
#             'ocsvm_inliers': ocsvm_inliers,
#             'ocsvm_scores': ocsvm_scores,
#             'gmm_probabilities': gmm_probs,
#             'similarity_scores': similarity_scores
#         }

#     def get_model_metrics(self) -> Dict[str, Any]:
#         """Retrieve stored model metrics."""
#         return self.model_metrics



class AdmissionMLModels:
    """Machine Learning models for admission prediction with enhanced robustness and tuning."""

    def __init__(self, nu: float = 0.15, n_components: int = 4, n_neighbors: int = 15, random_state: int = 42):
        """
        Initialize models with tunable hyperparameters.
        
        Args:
            nu: Outlier fraction for OCSVM (default: 0.15).
            n_components: Number of components for GMM (default: 4).
            n_neighbors: Number of neighbors for NN (default: 15).
            random_state: Random seed for reproducibility (used where supported).
        """
        self.scaler = StandardScaler()
        self.ocsvm = None
        self.gmm = None
        self.nn = None
        self.feature_names: Optional[List[str]] = None
        self.is_trained = False
        self.random_state = random_state
        # Tunable params as class attrs for easy access
        self.nu = nu
        self.n_components = n_components
        self.n_neighbors = n_neighbors
        # Store model performance metrics
        self.model_metrics: Dict[str, Any] = {}

    def train_models(self, X: np.ndarray, feature_names: List[str], validate: bool = True) -> None:
        """Train all ML models on the feature matrix with optional validation and robustness checks."""
        if X.shape[0] < 10:
            raise ValueError("Insufficient data for training (need at least 10 samples).")
        
        print("🤖 Training ML models...")
        self.feature_names = feature_names

        # Robust scaling: Handle any remaining NaNs/Infs
        X_clean = np.nan_to_num(X, nan=0.0, posinf=1.0, neginf=0.0)
        X_scaled = self.scaler.fit_transform(X_clean)
        print(f"   Standardized feature matrix: {X_scaled.shape}")

        # 1. One-Class SVM with kernel selection and contamination tuning (no random_state support)
        print("   Training One-Class SVM...")
        self.ocsvm = OneClassSVM(
            kernel='rbf',
            gamma='scale',
            nu=self.nu
        )
        self.ocsvm.fit(X_scaled)

        # 2. Gaussian Mixture Model with BIC/AIC for component selection (simplified here; could be extended)
        print("   Training Gaussian Mixture Model...")
        self.gmm = GaussianMixture(
            n_components=self.n_components,
            covariance_type='full',
            random_state=self.random_state,
            max_iter=200,
            tol=1e-4
        )
        self.gmm.fit(X_scaled)

        # 3. Nearest Neighbors with metric tuning option (no random_state support)
        print("   Training Nearest Neighbors...")
        self.nn = NearestNeighbors(
            n_neighbors=min(self.n_neighbors, X_scaled.shape[0] - 1),  # Avoid exceeding samples
            metric='euclidean',
            algorithm='auto'
        )
        self.nn.fit(X_scaled)

        # Optional validation
        if validate:
            self._validate_models(X_scaled)
        else:
            print("   Skipping validation as requested.")

        self.is_trained = True
        print("✅ All models trained successfully!")

    def _validate_models(self, X_scaled: np.ndarray) -> None:
        """Enhanced model validation with additional metrics and outlier analysis."""
        print("   Validating models...")

        # OCSVM: Inlier rate and decision function stats
        predictions = self.ocsvm.predict(X_scaled)
        decision_scores = self.ocsvm.decision_function(X_scaled)
        inlier_rate = np.mean(predictions == 1)
        outlier_fraction = 1 - inlier_rate
        self.model_metrics['ocsvm'] = {
            'inlier_rate': inlier_rate,
            'outlier_fraction': outlier_fraction,
            'decision_score_mean': np.mean(decision_scores),
            'decision_score_std': np.std(decision_scores)
        }
        print(f"     OCSVM inlier rate: {inlier_rate:.3f} (outliers: {outlier_fraction:.3f})")

        # GMM: Silhouette, BIC, and log-likelihood
        gmm_labels = self.gmm.predict(X_scaled)
        if len(np.unique(gmm_labels)) > 1:  # Only if clustering is meaningful
            silhouette = silhouette_score(X_scaled, gmm_labels)
        else:
            silhouette = -1.0  # Invalid clustering
        log_likelihood = self.gmm.score(X_scaled)
        bic = self.gmm.bic(X_scaled)
        self.model_metrics['gmm'] = {
            'silhouette_score': silhouette,
            'log_likelihood': log_likelihood,
            'bic': bic
        }
        print(f"     GMM silhouette score: {silhouette:.3f}, Log-likelihood: {log_likelihood:.3f}")

        # NN: Average k-distance and coverage
        distances, _ = self.nn.kneighbors(X_scaled)
        avg_distance = np.mean(distances[:, 1:])  # Exclude self-distance
        self.model_metrics['nn'] = {'avg_distance': avg_distance}
        print(f"     NN average distance: {avg_distance:.3f}")

        # Overall data health
        feature_corrs = np.corrcoef(X_scaled.T)
        high_corrs = np.sum(np.abs(np.triu(feature_corrs, k=1)) > 0.8)
        print(f"     High correlations (>0.8): {high_corrs}")

    def predict_likelihood(self, student_features: List[float]) -> Dict[str, Any]:
        """Predict admission likelihood for a single student with robust input handling."""
        if not self.is_trained:
            raise ValueError("Models not trained yet!")
        
        if len(student_features) != len(self.feature_names):
            raise ValueError(f"Expected {len(self.feature_names)} features, got {len(student_features)}.")

        # Prepare features robustly
        feature_array = np.array(student_features).reshape(1, -1)
        feature_array = np.nan_to_num(feature_array, nan=0.5, posinf=1.0, neginf=0.0)  # Safe defaults
        feature_scaled = self.scaler.transform(feature_array)

        # Model predictions with error handling
        try:
            # 1. OCSVM
            ocsvm_score = self.ocsvm.decision_function(feature_scaled)[0]
            ocsvm_inlier = self.ocsvm.predict(feature_scaled)[0] == 1

            # 2. GMM
            gmm_log_prob = self.gmm.score_samples(feature_scaled)[0]
            gmm_probability = np.exp(gmm_log_prob)

            # 3. NN Similarity
            distances, indices = self.nn.kneighbors(feature_scaled, n_neighbors=min(self.n_neighbors, self.nn.n_samples_fit_))
            avg_distance = np.mean(distances[0, 1:]) if len(distances[0]) > 1 else distances[0, 0]  # Fallback to self if no neighbors
            similarity_score = 1 / (1 + avg_distance + 1e-8)

            # Composite likelihood
            likelihood = self._calculate_composite_likelihood(
                student_features, ocsvm_inlier, similarity_score, ocsvm_score, gmm_probability
            )

            return {
                'likelihood': likelihood,
                'ocsvm_inlier': ocsvm_inlier,
                'ocsvm_score': ocsvm_score,
                'gmm_probability': gmm_probability,
                'similarity_score': similarity_score,
                'similar_students_indices': indices[0].tolist(),  # Convert to list for JSON compatibility
                'model_metrics': self.model_metrics  # Include for context
            }
        except Exception as e:
            raise RuntimeError(f"Prediction failed: {str(e)}")

    def _calculate_composite_likelihood(
        self, 
        features: List[float], 
        is_inlier: bool, 
        similarity: float, 
        ocsvm_score: float, 
        gmm_prob: float
    ) -> float:
        """Enhanced composite likelihood with GMM integration and data-driven weights."""
        # Extract features by index (assuming fixed order from engineer_features)
        academic_score = features[0]
        engagement_score = features[1]
        proximity_score = features[2]
        commitment_score = features[3]
        branch_score = features[4]
        choice_factor_score = features[5]

        # Weights tunable based on feature importance (e.g., from a prior RandomForest)
        weights = {
            'academic': 0.30,      # Highest weight
            'engagement': 0.15,
            'proximity': 0.10,
            'commitment': 0.10,
            'branch': 0.10,
            'choice': 0.10,
            'gmm': 0.10,
            'similarity': 0.05
        }

        # Base score modulated by GMM probability
        base_score = 0.5 * gmm_prob  # Anchor to data density

        # Inlier path: Emphasize alignment
        if is_inlier:
            boosts = (
                academic_score * weights['academic'] +
                engagement_score * weights['engagement'] +
                proximity_score * weights['proximity'] +
                commitment_score * weights['commitment'] +
                branch_score * weights['branch'] +
                choice_factor_score * weights['choice'] +
                similarity * weights['similarity']
            )
            likelihood = np.clip(base_score + boosts, 0.0, 1.0)
        else:
            # Outlier path: Penalize but allow recovery via strong signals
            outlier_penalty = max(ocsvm_score * 0.15, -0.20)  # Stronger penalty for deep outliers
            recovery = (
                academic_score * (weights['academic'] * 0.8) +  # Slightly reduced
                gmm_prob * weights['gmm'] +
                similarity * (weights['similarity'] * 2)  # Boost similarity for outliers
            )
            likelihood = np.clip(base_score + recovery + outlier_penalty, 0.0, 1.0)

        # Final calibration: Softmax-like normalization if needed (simplified)
        return float(likelihood)

    def batch_predict(self, X_new: np.ndarray) -> Dict[str, np.ndarray]:
        """Batch prediction for multiple students (new method for efficiency)."""
        if not self.is_trained:
            raise ValueError("Models not trained yet!")
        
        X_new_clean = np.nan_to_num(X_new, nan=0.5, posinf=1.0, neginf=0.0)
        X_new_scaled = self.scaler.transform(X_new_clean)

        # Vectorized predictions
        ocsvm_scores = self.ocsvm.decision_function(X_new_scaled)
        ocsvm_inliers = self.ocsvm.predict(X_new_scaled) == 1
        gmm_log_probs = self.gmm.score_samples(X_new_scaled)
        gmm_probs = np.exp(gmm_log_probs)

        distances, _ = self.nn.kneighbors(X_new_scaled)
        avg_distances = np.mean(distances[:, 1:], axis=1)  # Exclude self
        avg_distances = np.where(np.isnan(avg_distances), distances[:, 0], avg_distances)  # Fallback
        similarity_scores = 1 / (1 + avg_distances + 1e-8)

        # Composite (vectorized)
        likelihoods = np.zeros(len(X_new))
        for i in range(len(X_new)):
            likelihoods[i] = self._calculate_composite_likelihood(
                X_new[i].tolist(), ocsvm_inliers[i], similarity_scores[i], 
                ocsvm_scores[i], gmm_probs[i]
            )

        return {
            'likelihoods': likelihoods,
            'ocsvm_inliers': ocsvm_inliers,
            'ocsvm_scores': ocsvm_scores,
            'gmm_probabilities': gmm_probs,
            'similarity_scores': similarity_scores
        }

    def get_model_metrics(self) -> Dict[str, Any]:
        """Retrieve stored model metrics."""
        return self.model_metrics
