import json
import joblib
from pathlib import Path
from models.CollegeAdmissionPredictionSystem import CollegeAdmissionPredictionSystem
from models.AdmissionReportGenerator import AdmissionReportGenerator

# Enhanced Fix for loading: Initialize report_generator after models
def load_trained_system(save_dir: str = 'models/') -> CollegeAdmissionPredictionSystem:
    """Load a trained system from disk."""
    save_path = Path("models")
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
    
    # FIXED: Set models.feature_names to match system
    system.models.feature_names = system.feature_names
    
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
    
    # FIXED: Initialize report_generator after models (requires is_trained=True)
    system.models.is_trained = True
    system.report_generator = AdmissionReportGenerator(system.models, system.data_processor)
    
    system.is_ready = True
    system.models.model_metrics = summary.get('system_status', {}).get('model_metrics', {})
    
    print(f"✅ System loaded from {save_dir}")
    print(f"   Ready for {system.training_data_size} training samples.")
    return system
