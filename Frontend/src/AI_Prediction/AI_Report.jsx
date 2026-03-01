// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useParams, Link } from "react-router-dom";

// const AI_Report = () => {
//   const { index } = useParams();
//   const [report, setReport] = useState(null);

//   useEffect(() => {
//     axios.get(`http://127.0.0.1:3000/api/report/${index}`)
//       .then(res => setReport(res.data))
//       .catch(err => console.error(err));
//   }, [index]);

//   if (!report) return <p className="text-center mt-10">Loading report...</p>;
// console.log("data",report)
//   const sp = report.student_profile;
//   const la = report.likelihood_analysis;

//   return (
//     <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-xl mt-10">
//       <h1 className="text-2xl font-bold mb-4">🎓 Admission Report for {sp.name}</h1>

//       <section className="mb-6 bg-blue-50 p-4 rounded">
//         <h2 className="font-semibold text-lg mb-2">👤 Student Profile</h2>
//         <p><b>Mobile:</b> {sp.mobile}</p>
//         <p><b>MHT-CET Score:</b> {sp.mht_cet_score}</p>
//         <p><b>JEE Score:</b> {sp.jee_score}</p>
//         <p><b>Branch:</b> {sp.branch_preference}</p>
//         <p><b>District:</b> {sp.district}</p>
//       </section>

//       <section className="mb-6">
//         <h2 className="font-semibold text-lg mb-2">🎯 Likelihood Analysis</h2>
//         <p><b>Likelihood:</b> {la.percentage}%</p>
//         <p><b>Priority:</b> {la.priority_level}</p>
//         <p><b>Confidence:</b> {la.confidence_level}</p>
//         <p><b>Classification:</b> {la.model_classification}</p>
//       </section>

//       <section className="mb-6">
//         <h2 className="font-semibold text-lg mb-2">📊 Detailed Scoring</h2>
//         <ul className="list-disc pl-6">
//           {Object.entries(report.detailed_scoring).map(([k, v]) => (
//             <li key={k}>
//               <b>{k.replace("_", " ")}:</b> {v.score.toFixed(3)} - {v.interpretation}
//             </li>
//           ))}
//         </ul>
//       </section>

//       <Link to="/ai-dashboard" className="text-blue-600 underline mt-4 block text-center">
//         ← Back to Dashboard
//       </Link>
//     </div>
//   );
// };

// export default AI_Report;
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useParams, Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { Loader2, ArrowLeft } from "lucide-react";

// const AI_Report = () => {
//   const { index } = useParams();
//   const [report, setReport] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchReport = async () => {
//       try {
//         const res = await axios.get(`http://127.0.0.1:3000/api/report/${index}`);
//         setReport(res.data);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchReport();
//   }, [index]);

//   if (loading)
//     return (
//       <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-white">
//         <Loader2 className="animate-spin text-indigo-600 w-10 h-10" />
//         <p className="ml-3 text-indigo-700 font-medium">Loading report...</p>
//       </div>
//     );

//   if (!report)
//     return (
//       <div className="text-center mt-20 text-gray-600">
//         <p>Report not found.</p>
//         <Link to="/ai-dashboard" className="text-indigo-600 hover:text-indigo-800 underline mt-2 block">
//           ← Back to Dashboard
//         </Link>
//       </div>
//     );

//   const { student_profile: sp, likelihood_analysis: la, detailed_scoring } = report;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-white py-10 px-4">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="max-w-3xl mx-auto bg-white/90 backdrop-blur-lg p-8 rounded-3xl shadow-2xl border border-gray-100"
//       >
//         <h1 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
//           🎓 Admission Report
//         </h1>

//         <div className="text-center mb-8">
//           <p className="text-lg font-semibold text-indigo-700">{sp.name}</p>
//           <p className="text-gray-500">Student Admission Likelihood Analysis</p>
//         </div>

//         {/* Student Profile */}
//         <section className="mb-6 p-5 bg-blue-50 border border-blue-100 rounded-2xl">
//           <h2 className="font-bold text-lg text-blue-800 mb-3">👤 Student Profile</h2>
//           <div className="grid grid-cols-2 gap-y-2 text-gray-700">
//             <p><b>Mobile:</b> {sp.mobile}</p>
//             <p><b>MHT-CET:</b> {sp.mht_cet_score}</p>
//             <p><b>JEE:</b> {sp.jee_score}</p>
//             <p><b>Branch:</b> {sp.branch_preference}</p>
//             <p><b>District:</b> {sp.district}</p>
//           </div>
//         </section>

//         {/* Likelihood Analysis */}
//         <section className="mb-6 p-5 bg-green-50 border border-green-100 rounded-2xl">
//           <h2 className="font-bold text-lg text-green-800 mb-3">🎯 Likelihood Analysis</h2>
//           <div className="grid grid-cols-2 gap-y-2 text-gray-700">
//             <p><b>Likelihood:</b> {la.percentage}%</p>
//             <p><b>Priority:</b> {la.priority_level}</p>
//             <p><b>Confidence:</b> {la.confidence_level}</p>
//             <p><b>Classification:</b> {la.model_classification}</p>
//           </div>
//         </section>

//         {/* Detailed Scoring */}
//         <section className="mb-6 p-5 bg-purple-50 border border-purple-100 rounded-2xl">
//           <h2 className="font-bold text-lg text-purple-800 mb-3">📊 Detailed Scoring</h2>
//           <ul className="space-y-2 text-gray-700">
//             {Object.entries(detailed_scoring).map(([key, value]) => (
//               <li key={key} className="flex justify-between bg-white/70 px-4 py-2 rounded-lg shadow-sm">
//                 <span className="capitalize font-medium">{key.replace(/_/g, " ")}:</span>
//                 <span>{value.score.toFixed(3)} — {value.interpretation}</span>
//               </li>
//             ))}
//           </ul>
//         </section>

//         <Link
//           to="/ai-dashboard"
//           className="flex items-center justify-center mt-6 text-indigo-600 hover:text-indigo-800 font-semibold transition-all"
//         >
//           <ArrowLeft className="w-4 h-4 mr-2" />
//           Back to Dashboard
//         </Link>
//       </motion.div>
//     </div>
//   );
// };

// export default AI_Report;


import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Loader2, ArrowLeft, User, Phone, MapPin, BookOpen, Target, 
  BarChart3, MessageSquare, Zap, AlertTriangle, CheckCircle, 
  Download, Calendar, Shield, GraduationCap, TrendingUp,
  Star, Clock, Award, Users, Building, FileText
} from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import SimpleHeader from "../components/Layout/SimpleHeader"
const AI_Report = () => {
  const { index } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const reportRef = useRef();

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:3000/api/report/${index}`);
        setReport(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [index]);

  // Color mappings (Fixed: HIGH = Green, LOW = Red)
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "HIGH": return "text-green-600 bg-green-50 border-green-200";
      case "MEDIUM": return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "LOW": return "text-red-600 bg-red-50 border-red-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getScoreColor = (score) => {
    if (score >= 0.8) return "text-green-600 bg-green-50";
    if (score >= 0.6) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  const getScoreBarColor = (score) => {
    if (score >= 0.8) return "bg-green-500";
    if (score >= 0.6) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getProbabilityVariant = (percentage) => {
    const percent = parseFloat(percentage);
    if (percent >= 60) return "high";
    if (percent >= 35) return "medium";
    return "low";
  };

  const downloadPDF = async () => {
    const element = reportRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff"
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('portrait', 'mm', 'a4');
    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`Admission-Report-${report.student_profile.name.replace(' ', '-')}.pdf`);
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-white">
        <Loader2 className="animate-spin text-indigo-600 w-10 h-10" />
        <p className="ml-3 text-indigo-700 font-medium">Loading report...</p>
      </div>
    );

  if (!report)
    return (
      <div className="text-center mt-20 text-gray-600">
        <p>Report not found.</p>
        <Link to="/ai-dashboard" className="text-indigo-600 hover:text-indigo-800 underline mt-2 block">
          ← Back to Dashboard
        </Link>
      </div>
    );

  const { 
    student_profile: sp, 
    likelihood_analysis: la, 
    detailed_scoring,
    action_strategy,
    prediction_reasoning
  } = report;

  const probabilityVariant = getProbabilityVariant(la.percentage);

  return (
    <>
    <SimpleHeader />
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header Actions */}
        <div className="flex justify-between items-center mb-6">
          <Link
            to="/ai-dashboard"
            className="flex items-center text-indigo-600 hover:text-indigo-800 font-semibold transition-all"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          {/* <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={downloadPDF}
            className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold shadow-lg hover:bg-indigo-700 transition-all"
          >
            <Download className="w-4 h-4 mr-2" />
            Download PDF Report
          </motion.button> */}
        </div>

        {/* Main Report Card */}
        <div ref={reportRef} className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-4xl font-bold mb-2">Admission Intelligence Report</h1>
                <p className="text-indigo-100 text-lg">Comprehensive analysis and strategic recommendations</p>
              </div>
              <div className="text-right">
                <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm mb-2">
                  <Shield className="w-4 h-4 mr-2" />
                  <span className="font-semibold">Confidence: {la.priority_level}</span>
                </div>
                <div className="text-indigo-100 text-sm">
                  Generated on {new Date().toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 p-8">
            {/* Left Sidebar - Profile */}
            <div className="lg:col-span-1 space-y-6">
              {/* Profile Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center border-4 border-white shadow-lg">
                  <User className="w-16 h-16 text-indigo-400" />
                </div>
                <h2 className="text-xl font-bold text-gray-800 mb-1">{sp.name}</h2>
                <div className="inline-flex items-center px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium mb-3">
                  {sp.gender} • {sp.admission_category}
                </div>
                
                <div className="space-y-3 text-left">
                  <div className="flex items-center text-gray-600 p-2 bg-gray-50 rounded-lg">
                    <Phone className="w-4 h-4 mr-3 text-indigo-500" />
                    <span className="font-mono">{sp.mobile}</span>
                  </div>
                  <div className="flex items-center text-gray-600 p-2 bg-gray-50 rounded-lg">
                    <MapPin className="w-4 h-4 mr-3 text-indigo-500" />
                    <span>{sp.district}</span>
                  </div>
                  <div className="flex items-center text-gray-600 p-2 bg-gray-50 rounded-lg">
                    <BookOpen className="w-4 h-4 mr-3 text-indigo-500" />
                    <span className="text-sm font-medium">{sp.branch_preference}</span>
                  </div>
                </div>
              </div>

              {/* Academic Performance */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                  <GraduationCap className="w-5 h-5 mr-2 text-indigo-500" />
                  Academic Performance
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span className="font-medium">MHT-CET Score</span>
                      <span className="font-bold text-indigo-600">{sp.mht_cet_score}/100</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-indigo-600 h-3 rounded-full transition-all duration-1000" 
                        style={{ width: `${sp.mht_cet_score}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1 text-right">
                      Percentile: {((sp.mht_cet_score / 100) * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span className="font-medium">JEE Main Score</span>
                      <span className="font-bold text-purple-600">{sp.jee_score}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-purple-600 h-3 rounded-full transition-all duration-1000" 
                        style={{ width: `${sp.jee_score}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Insights */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
                  Key Insights
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-green-600 bg-green-50 p-2 rounded-lg">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Local Candidate Advantage
                  </div>
                  <div className="flex items-center text-sm text-green-600 bg-green-50 p-2 rounded-lg">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    High Campus Engagement
                  </div>
                  <div className="flex items-center text-sm text-yellow-600 bg-yellow-50 p-2 rounded-lg">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Moderate Academic Score
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Detailed Analysis */}
            <div className="lg:col-span-3 space-y-6">
              {/* Probability & Priority Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className={`rounded-2xl p-6 shadow-lg text-white ${
                  probabilityVariant === 'high' ? 'bg-gradient-to-br from-green-500 to-emerald-600' :
                  probabilityVariant === 'medium' ? 'bg-gradient-to-br from-yellow-500 to-amber-600' :
                  'bg-gradient-to-br from-red-500 to-pink-600'
                }`}>
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">{la.percentage}</div>
                    <div className="text-opacity-90 text-sm">Admission Probability</div>
                    <div className="text-xs mt-2 text-opacity-80">
                      {probabilityVariant === 'high' ? 'High Confidence' : 
                       probabilityVariant === 'medium' ? 'Medium Confidence' : 'Low Confidence'}
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                  <div className="text-center">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${getPriorityColor(la.priority_level)} border mb-3`}>
                      {la.priority_level} PRIORITY
                    </div>
                    <div className="text-2xl font-bold text-gray-800">{la.overall_score.toFixed(3)}</div>
                    <div className="text-gray-600 text-sm">Overall Score</div>
                    <div className="text-xs text-indigo-600 mt-2 font-medium">{la.model_classification}</div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                  <div className="text-center">
                    <Award className="w-8 h-8 text-indigo-500 mx-auto mb-3" />
                    <div className="text-lg font-bold text-gray-800 mb-1">Branch Demand</div>
                    <div className="text-2xl font-bold text-green-600">High</div>
                    <div className="text-xs text-gray-500 mt-1">{sp.branch_preference}</div>
                  </div>
                </div>
              </div>

              {/* Detailed Scoring with Progress Bars */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-800 mb-6 flex items-center text-lg">
                  <BarChart3 className="w-6 h-6 mr-2 text-indigo-500" />
                  Detailed Scoring Analysis
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(detailed_scoring).map(([key, value]) => (
                    <div key={key} className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <span className="font-semibold text-gray-700 capitalize text-sm">
                          {key.replace(/_/g, " ")}
                        </span>
                        <span className={`font-bold px-2 py-1 rounded text-xs ${getScoreColor(value.score)}`}>
                          {value.score.toFixed(3)}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                        <div 
                          className={`h-2 rounded-full transition-all duration-1000 ${getScoreBarColor(value.score)}`}
                          style={{ width: `${value.score * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {value.interpretation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Strategy with Timeline */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-800 mb-6 flex items-center text-lg">
                  <Zap className="w-6 h-6 mr-2 text-yellow-500" />
                  Immediate Action Strategy
                  <span className="ml-auto text-sm font-normal text-gray-500 flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Time-sensitive actions
                  </span>
                </h3>
                <div className="space-y-4">
                  {action_strategy.immediate_actions.map((action, index) => (
                    <div key={index} className="flex items-start bg-yellow-50 border border-yellow-200 rounded-xl p-4 hover:shadow-md transition-all">
                      <div className="flex-shrink-0 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-4 mt-0.5 text-white font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 font-medium">{action}</p>
                        <div className="flex items-center mt-2 text-xs text-yellow-700">
                          <Calendar className="w-3 h-3 mr-1" />
                          {index === 0 ? 'Within 24 hours' : 
                           index === 1 ? 'Schedule this week' : 
                           'Discuss immediately'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Talking Points */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-800 mb-6 flex items-center text-lg">
                  <MessageSquare className="w-6 h-6 mr-2 text-green-500" />
                  Strategic Talking Points
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {action_strategy.talking_points.map((point, index) => (
                    <div key={index} className="flex items-start bg-green-50 border border-green-200 rounded-xl p-4 hover:shadow-md transition-all">
                      <Star className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <p className="text-gray-700 text-sm leading-relaxed">{point}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Comprehensive Analysis */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-800 mb-6 flex items-center text-lg">
                  <FileText className="w-6 h-6 mr-2 text-blue-500" />
                  Comprehensive Analysis
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Strengths */}
                  <div>
                    <h4 className="font-semibold text-green-600 mb-4 flex items-center text-sm uppercase tracking-wide">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Strengths & Advantages
                    </h4>
                    <ul className="space-y-3">
                      {prediction_reasoning.positive_indicators.map((indicator, index) => (
                        <li key={index} className="flex items-start text-sm text-gray-700 bg-green-50 p-3 rounded-lg">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          {indicator}
                        </li>
                      ))}
                      <li className="flex items-start text-sm text-gray-700 bg-green-50 p-3 rounded-lg">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        High demand branch preference increases conversion likelihood
                      </li>
                    </ul>
                  </div>
                  
                  {/* Risk Assessment */}
                  <div>
                    <h4 className="font-semibold text-red-600 mb-4 flex items-center text-sm uppercase tracking-wide">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Risk Assessment
                    </h4>
                    {prediction_reasoning.risk_factors.length > 0 ? (
                      <ul className="space-y-3">
                        {prediction_reasoning.risk_factors.map((risk, index) => (
                          <li key={index} className="flex items-start text-sm text-gray-700 bg-red-50 p-3 rounded-lg">
                            <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            {risk}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex items-start text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                          <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          No significant academic risk factors identified
                        </div>
                        <div className="flex items-start text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                          <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          Stable profile with consistent engagement history
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 border-t border-gray-200 px-8 py-6">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">
                <Building className="w-4 h-4 inline mr-2" />
                AI Admission System • Confidential Report
              </div>
              <div className="text-xs text-gray-400">
                Report ID: {sp.mobile} 
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
    </>
  );
};

export default AI_Report;