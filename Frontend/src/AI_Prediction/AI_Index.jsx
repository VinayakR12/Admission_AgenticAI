import React, { useState, useRef , useEffect} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faGraduationCap, 
  faCloudUploadAlt, 
  faRocket, 
  faChartLine, 
  faCheckCircle,
  faDatabase,
  faShieldAlt,
  faCogs,
  faBrain,
  faFileCsv,
  faTimes,
  faExclamationTriangle,
  faTrash,
  faInfoCircle,
  faSync,
  faRobot,
  faMicrochip,
  faNetworkWired,
  faWaveSquare,
  faBolt,
  // faSparkles
} from "@fortawesome/free-solid-svg-icons";
import SimpleHeader from "../components/Layout/SimpleHeader";

const AI_Index = () => {
  const [file, setFile] = useState(null);
  const [hasBatch, setHasBatch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const steps = [
    { 
      icon: faDatabase, 
      title: "Data Ingestion", 
      description: "Reading CSV structure & parsing data",
      color: "from-blue-500 to-cyan-500",
      subSteps: ["Reading file", "Parsing columns", "Validating structure"]
    },
    { 
      icon: faShieldAlt, 
      title: "Quality Check", 
      description: "Validating data integrity & patterns",
      color: "from-purple-500 to-indigo-500",
      subSteps: ["Data validation", "Pattern analysis", "Quality scoring"]
    },
    { 
      icon: faBrain, 
      title: "AI Processing", 
      description: "Running ML algorithms & predictions",
      color: "from-indigo-500 to-purple-600",
      subSteps: ["Feature analysis", "Model prediction", "Confidence scoring"]
    },
    { 
      icon: faChartLine, 
      title: "Insight Generation", 
      description: "Creating actionable admission insights",
      color: "from-green-500 to-emerald-500",
      subSteps: ["Result compilation", "Report generation", "Dashboard prep"]
    }
  ];

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === "text/csv") {
      setFile(droppedFile);
      setFileName(droppedFile.name);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setFileName(selectedFile ? selectedFile.name : "");
  };

  const simulateProcessingSteps = async () => {
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      // Simulate processing time for each step with varying durations
      await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1000));
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a CSV file!");
    
    setLoading(true);
    setCurrentStep(0);
    const formData = new FormData();
    formData.append("csv_file", file);

    try {
      simulateProcessingSteps();

      const res = await axios.post("http://127.0.0.1:3000/upload", formData, { 
        headers: { "X-Requested-With": "XMLHttpRequest" } 
      });
      
      if (res.data.message) {
        setHasBatch(true);
        setTimeout(() => {
          setLoading(false);
          navigate("/ai-dashboard");
        }, 1000);
      } else {
        alert("Unexpected response.");
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Upload failed. Please try again.");
      setLoading(false);
    }
  };
const runDBPrediction = async () => {
  try {
    setLoading(true);
    setCurrentStep(0);

    // Call Express backend (NOT Flask directly)
    const res = await axios.post(
      "http://localhost:5000/api/prediction/run-prediction"
    );
    console.log("res is",res)

    if (res.data) {
      setHasBatch(true);
      setTimeout(() => {
        setLoading(false);
        navigate("/ai-dashboard");
      }, 1000);
    }
  }catch (error) {
  console.error("ERROR:", error.response?.data || error.message);
  res.status(500).json({ error: error.response?.data || error.message });
}
  // } catch (error) {
  //   console.error(error);
  //   alert("❌ DB Prediction failed");
  //   setLoading(false);
  // }
};

  const clearBatch = async () => {
    await axios.get("http://127.0.0.1:3000/clear");
    setHasBatch(false);
    setFileName("");
    alert("Batch cleared!");
  };

const AIProcessLoader = () => {
  const steps = [
    {
      title: "Data Upload",
      description: "Collecting student data",
      color: "from-blue-500 to-cyan-500",
      icon: faDatabase,
      subSteps: ["Validating file format", "Reading CSV structure", "Extracting student records", "Checking data integrity"],
      aiAction: "Analyzing data patterns",
      duration: 1800
    },
    {
      title: "Preprocessing",
      description: "Cleaning and organizing data",
      color: "from-purple-500 to-pink-500",
      icon: faCogs,
      subSteps: ["Normalizing scores", "Encoding categorical data", "Handling missing values", "Feature engineering"],
      aiAction: "Optimizing data quality",
      duration: 2200
    },
    {
      title: "Model Inference",
      description: "Running AI algorithms",
      color: "from-indigo-500 to-blue-600",
      icon: faBrain,
      subSteps: ["Loading ML model", "Computing predictions", "Calculating probabilities", "Validating results"],
      aiAction: "Generating predictions",
      duration: 2800
    },
    {
      title: "Finalizing",
      description: "Generating output",
      color: "from-green-500 to-emerald-500",
      icon: faChartLine,
      subSteps: ["Compiling results", "Creating visualizations", "Preparing dashboard", "Quality assurance"],
      aiAction: "Preparing insights",
      duration: 1500
    },
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [currentSubStep, setCurrentSubStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let stepProgress = 0;
    const totalDuration = steps.reduce((acc, step) => acc + step.duration, 0);
    
    const progressInterval = setInterval(() => {
      stepProgress += 100;
      const currentStepStart = steps.slice(0, currentStep).reduce((acc, step) => acc + step.duration, 0);
      const currentStepProgress = (stepProgress / steps[currentStep]?.duration) * 100;
      const overallProgress = ((currentStepStart + stepProgress) / totalDuration) * 100;
      setProgress(Math.min(overallProgress, 100));
    }, 100);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          setCurrentSubStep(0);
          return prev + 1;
        }
        return prev;
      });
    }, steps[currentStep]?.duration || 2000);

    // Sub-step animation
    const subStepInterval = setInterval(() => {
      if (currentSubStep < steps[currentStep]?.subSteps.length - 1) {
        setCurrentSubStep(prev => prev + 1);
      }
    }, (steps[currentStep]?.duration / steps[currentStep]?.subSteps.length) || 500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
      clearInterval(subStepInterval);
    };
  }, [currentStep, currentSubStep]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-50/95 via-purple-50/95 to-white/95 backdrop-blur-xl z-50 flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 max-w-4xl w-full h-[85vh] flex flex-col p-6 overflow-hidden">
        
        {/* Compact Header */}
        <div className="text-center mb-4">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
              <FontAwesomeIcon icon={faRobot} className="text-white text-xl animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                AI Processing Dashboard
              </h2>
              <p className="text-gray-600 text-xs">
                Real-time analysis of student admission data
              </p>
            </div>
          </div>
        </div>

        {/* Main Content Grid - Optimized for single screen */}
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 flex-1 overflow-hidden">
          
          <div className="lg:col-span-2 space-y-4">
            
            {/* Enhanced Progress Steps */}
            <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
              <div className="relative">
                {/* Progress Line */}
                <div className="absolute top-4 left-0 right-0 h-1 bg-gray-200 rounded-full">
                  <div
                    className="h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                  ></div>
                </div>

                {/* Steps */}
                <div className="relative flex justify-between mb-2">
                  {steps.map((step, index) => (
                    <div key={index} className="flex flex-col items-center z-10">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-sm transition-all duration-300 ${
                          index < currentStep
                            ? `bg-gradient-to-r ${step.color} text-white scale-110`
                            : index === currentStep
                            ? `bg-gradient-to-r ${step.color} text-white scale-125 shadow-lg animate-pulse`
                            : "bg-gray-200 text-gray-400"
                        }`}
                      >
                        {index < currentStep ? (
                          <FontAwesomeIcon icon={faCheckCircle} className="text-xs" />
                        ) : (
                          <FontAwesomeIcon icon={step.icon} className="text-xs" />
                        )}
                      </div>
                      <h3
                        className={`font-semibold text-[10px] mt-1 text-center max-w-16 ${
                          index <= currentStep ? "text-gray-800" : "text-gray-400"
                        }`}
                      >
                        {step.title}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Step Progress */}
              <div className="mt-2">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>{steps[currentStep]?.aiAction}</span>
                  <span>Step {currentStep + 1} of {steps.length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div 
                    className="h-1.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-300"
                    style={{ width: `${(currentSubStep + 1) / steps[currentStep]?.subSteps.length * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Live AI Activity Monitor */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 border border-blue-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <FontAwesomeIcon icon={faBolt} className="text-white text-sm" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm">Live AI Activity</h4>
                    <p className="text-xs text-gray-600">{steps[currentStep]?.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {Math.round(progress)}%
                  </div>
                  <div className="text-xs text-gray-500">Overall</div>
                </div>
              </div>

              {/* Neural Network Visualization */}
              <div className="flex items-center justify-center space-x-1 mb-3">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 h-6 bg-gradient-to-t from-blue-400 to-purple-500 rounded-full animate-bounce"
                    style={{
                      animationDelay: `${i * 0.15}s`,
                      animationDuration: '0.8s',
                    }}
                  ></div>
                ))}
              </div>

              {/* Current Task */}
              <div className="bg-white/80 rounded-xl p-3 border border-blue-200">
                <div className="flex items-center space-x-2 mb-2">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-yellow-500 text-xs" />
                  <span className="text-xs font-semibold text-gray-700">Current Task:</span>
                </div>
                <p className="text-sm text-gray-800 font-medium">
                  {steps[currentStep]?.subSteps[currentSubStep]}
                </p>
              </div>
            </div>

            {/* Processing Details */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-xl p-3 border border-gray-100">
                <div className="text-xs text-gray-500 mb-1">Stage Progress</div>
                <div className="text-lg font-bold text-blue-600">
                  {Math.round((currentSubStep + 1) / steps[currentStep]?.subSteps.length * 100)}%
                </div>
                <div className="text-[10px] text-gray-400">Current stage</div>
              </div>
              <div className="bg-white rounded-xl p-3 border border-gray-100">
                <div className="text-xs text-gray-500 mb-1">Time Elapsed</div>
                <div className="text-lg font-bold text-purple-600">
                  {Math.round((currentStep + 1) * 2.5)}s
                </div>
                <div className="text-[10px] text-gray-400">Approximate</div>
              </div>
            </div>
          </div>

          {/* Right: AI System Status */}
          
        </div>

        
      </div>
    </div>
  );
};

  return (
    <>
    <SimpleHeader />
      {loading && <AIProcessLoader />}
      
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center space-x-4 mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
                <FontAwesomeIcon icon={faGraduationCap} className="text-white text-3xl" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  DYPCET AI Predictor
                </h1>
                <p className="text-gray-600 text-lg">Advanced Machine Learning for Admission Predictions</p>
              </div>
            </div>
          </div>

          <div className="">
            {/* Main Upload Card */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <FontAwesomeIcon icon={faCloudUploadAlt} className="text-white text-xl" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Upload Student Data</h2>
                  <p className="text-gray-600">Process batch admissions with AI intelligence</p>
                </div>
              </div>

              <form onSubmit={handleUpload} className="space-y-6">
                {/* Enhanced Drag & Drop */}
                <div
                  className={`border-3 border-dashed rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer ${
                    isDragging
                      ? 'border-blue-400 bg-blue-50 scale-105'
                      : 'border-gray-300 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                    required
                  />
                  
                  <div className="space-y-4">
                    <FontAwesomeIcon 
                      icon={isDragging ? faBolt : faFileCsv} 
                      className={`text-4xl ${
                        isDragging ? 'text-blue-500 animate-bounce' : 'text-gray-400'
                      }`} 
                    />
                    <div>
                      <p className="text-lg font-semibold text-gray-700">
                        {isDragging ? "Drop to upload" : "Upload CSV File"}
                      </p>
                      <p className="text-gray-500 text-sm mt-2">
                        Drag & drop or click to browse files
                      </p>
                    </div>
                  </div>
                </div>

                {/* Selected File */}
                {fileName && (
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <FontAwesomeIcon icon={faCheckCircle} className="text-white text-lg" />
                      </div>
                      <div>
                        <p className="font-semibold text-green-800">File Ready for Analysis</p>
                        <p className="text-green-600 text-sm">{fileName}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => { setFile(null); setFileName(""); }}
                      className="text-red-500 hover:text-red-700 p-2 rounded-xl hover:bg-red-50 transition-colors"
                    >
                      <FontAwesomeIcon icon={faTimes} />
                    </button>
                  </div>
                )}

                {/* Action Button */}
                <button
                  type="submit"
                  disabled={loading || !file}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white p-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-3"
                >
                  {loading ? (
                    <>
                      <FontAwesomeIcon icon={faSync} className="animate-spin" />
                      <span>AI Processing Started...</span>
                    </>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faRocket} />
                      <span>Launch AI Analysis</span>
                    </>
                  )}
                </button>
                {/* Run From Database Button */}
<button
  type="button"
  onClick={runDBPrediction}
  disabled={loading}
  className="w-full mt-4 bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white p-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-3"
>
  <FontAwesomeIcon icon={faDatabase} />
  <span>Run AI Using Database</span>
</button>
              </form>

              {/* Batch Status */}
              {hasBatch && (
                <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 rounded-2xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center">
                        <FontAwesomeIcon icon={faExclamationTriangle} className="text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-yellow-800">Active Batch Loaded</p>
                        <p className="text-yellow-600 text-sm">Ready for processing</p>
                      </div>
                    </div>
                    <button
                      onClick={clearBatch}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition-colors flex items-center space-x-2"
                    >
                      <FontAwesomeIcon icon={faTrash} />
                      <span>Clear</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            
              
            </div>
          </div> 
        </div>
      

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </>
  );
};

export default AI_Index;