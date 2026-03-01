import React, { useEffect, useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faUsers,
  // faTarget,
  faClock,
  faDownload,
  faFilter,
  faSort,
  faSortUp,
  faSortDown,
  faEye,
  faSearch,
  faSync,
  faExclamationTriangle,
  faCheckCircle,
  faTimesCircle,
  faInfoCircle,
  faCaretDown,
  faFilePdf
} from "@fortawesome/free-solid-svg-icons";
import Swal from 'sweetalert2';
import SimpleHeader from "../components/Layout/SimpleHeader";


const AI_Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: 'likelihood', direction: 'desc' });
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterLikelihood, setFilterLikelihood] = useState("all");
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);
  
const [stats, setStats] = useState({
  total_students: 0,
  average_likelihood: 0,
  high_priority: 0,
  medium_priority: 0,
  low_priority: 0
});
const fetchDashboardData = async () => {
  try {
    setLoading(true);
    const res = await axios.get("http://127.0.0.1:3000/api/dashboard-data");
    console.log("abc ", res.data);

    const reports = res.data.reports || [];

    const total_students = reports.length;
    let high_priority = 0;
    let medium_priority = 0;
    let low_priority = 0;
    let total_likelihood = 0;
    let validScores = 0;

    reports.forEach((report) => {
      const priority = (
        report.priority_level ||
        report.action_strategy?.priority_level ||
        ""
      ).toUpperCase();

      if (priority === "HIGH") high_priority++;
      else if (priority === "MEDIUM") medium_priority++;
      else if (priority === "LOW") low_priority++;

      // Check both "percentage" and "success_probability"
      const percentStr = (
        report.percentage ||
        report.action_strategy?.success_probability ||
        "0"
      ).replace("%", "");

      const percentVal = parseFloat(percentStr);
      if (!isNaN(percentVal)) {
        total_likelihood += percentVal;
        validScores++;
      }
    });

    const average_likelihood =
      validScores > 0 ? (total_likelihood / validScores).toFixed(2) : 0;

    setData(res.data);
    setStats({
      total_students,
      average_likelihood,
      high_priority,
      medium_priority,
      low_priority,
    });

  } catch (err) {
    console.error(err);
    showAlert('error', 'Loading Failed', 'Unable to load dashboard data. Please try again.');
  } finally {
    setLoading(false);
  }
};


  const showAlert = (icon, title, text) => {
    Swal.fire({
      icon,
      title,
      text,
      background: '#fff',
      color: '#334155',
      confirmButtonColor: '#4f46e5'
    });
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return faSort;
    return sortConfig.direction === 'asc' ? faSortUp : faSortDown;
  };

  const handleDownload = async (type) => {
    try {
      setShowDownloadOptions(false);
      
      const downloadUrls = {
        all: "http://127.0.0.1:3000/download_all",
        low: "http://127.0.0.1:3000/download_low", 
        medium: "http://127.0.0.1:3000/download_medium",
        high: "http://127.0.0.1:3000/download_high"
      };

      const typeNames = {
        all: "All Students",
        low: "Low Priority", 
        medium: "Medium Priority",
        high: "High Priority"
      };

      Swal.fire({
        title: 'Preparing Download',
        text: `Generating ${typeNames[type]} report...`,
        icon: 'info',
        showConfirmButton: false,
        background: '#fff',
        color: '#334155',
        didOpen: () => {
          Swal.showLoading();
        }
      });

      // Create hidden link and trigger download
      const link = document.createElement('a');
      link.href = downloadUrls[type];
      link.download = `admission_report_${type}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        Swal.fire({
          icon: 'success',
          title: 'Download Complete!',
          text: `${typeNames[type]} report has been downloaded.`,
          background: '#fff',
          color: '#334155',
          confirmButtonColor: '#4f46e5'
        });
      }, 1500);

    } catch (error) {
      showAlert('error', 'Download Failed', 'Unable to generate report. Please try again.');
    }
  };

  const handleViewReport = (student) => {
    Swal.fire({
      title: `Student Report - ${student.name}`,
      html: `
        <div class="text-left space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div><strong>Admission Likelihood:</strong></div>
            <div class="text-right">
              <span class="px-3 py-1 rounded-full text-sm font-semibold ${
                student.likelihood >= 60 ? 'bg-green-100 text-green-800 border border-green-200' :
                student.likelihood >= 35 ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                'bg-red-100 text-red-800 border border-red-200'
              }">
                ${student.likelihood}%
              </span>
            </div>
            
            <div><strong>Priority Level:</strong></div>
            <div class="text-right">
              <span class="px-3 py-1 rounded-full text-sm font-semibold ${
                student.priority === 'High' ? 'bg-red-100 text-red-800 border border-red-200' :
                student.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                'bg-green-100 text-green-800 border border-green-200'
              }">
                ${student.priority}
              </span>
            </div>

            
          </div>
          <div class="border-t pt-3">
            <p class="text-sm text-gray-600">Detailed analysis and recommendations available in full report.</p>
          </div>
        </div>
      `,
      background: '#fff',
      color: '#334155',
      showCancelButton: true,
      confirmButtonColor: '#4f46e5',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Open Full Report',
      cancelButtonText: 'Close'
    }).then((result) => {
      if (result.isConfirmed) {
        window.open(`/ai-report/${student.index}`, '_blank');
      }
    });
  };

  const getPredictionStatus = (likelihood) => {
    if (likelihood >= 60) return 'Highly Likely';
    if (likelihood >= 35) return 'Moderately Likely';
    if (likelihood >= 15) return 'Less Likely';
    return 'Unlikely';
  };

  // Safe defaults and data processing


  const summary = data?.summary_data || [];

  // Filter and sort data
  const filteredAndSortedData = React.useMemo(() => {
    let filtered = summary.filter(student => {
      const matchesSearch = student.name?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPriority = filterPriority === "all" || student.priority === filterPriority;
      const matchesLikelihood = filterLikelihood === "all" || 
        (filterLikelihood === "excellent" && student.likelihood >= 60) ||
        (filterLikelihood === "good" && student.likelihood >= 35 && student.likelihood < 60) ||
        (filterLikelihood === "moderate" && student.likelihood >= 15 && student.likelihood < 35) ||
        (filterLikelihood === "poor" && student.likelihood < 15);
      
      return matchesSearch && matchesPriority && matchesLikelihood;
    });

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aVal = a[sortConfig.key];
        let bVal = b[sortConfig.key];

        // Handle numeric sorting for likelihood
        if (sortConfig.key === 'likelihood') {
          aVal = parseInt(aVal);
          bVal = parseInt(bVal);
        }

        if (aVal < bVal) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aVal > bVal) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [summary, searchTerm, filterPriority, filterLikelihood, sortConfig]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

const getLikelihoodColor = (likelihood) => {
  // Convert '56%' → 56
  const value = parseFloat(likelihood);

  if (value >= 60) return 'text-green-600 bg-green-50 border-green-200';
  if (value >= 35) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  if (value >= 15) return 'text-orange-600 bg-orange-50 border-orange-200';
  return 'text-red-600 bg-red-50 border-red-200';
};


  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
            <FontAwesomeIcon icon={faSync} className="text-white text-xl animate-spin" />
          </div>
          <h2 className="text-xl font-semibold text-gray-700">Loading Dashboard...</h2>
          <p className="text-gray-500 mt-2">Preparing your AI insights</p>
        </div>
      </div>
    );
  }

  return (
    <>
    <SimpleHeader />
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header with Download Button */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <FontAwesomeIcon icon={faChartLine} className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI Admission Dashboard
              </h1>
              <p className="text-gray-600">
                Advanced analytics and predictions for student admissions
              </p>
            </div>
          </div>

          {/* Download Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDownloadOptions(!showDownloadOptions)}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all flex items-center space-x-2 shadow-lg"
            >
              <FontAwesomeIcon icon={faFilePdf} />
              <span>Download Reports</span>
              <FontAwesomeIcon icon={faCaretDown} className="text-sm" />
            </button>

            {showDownloadOptions && (
              <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 z-10 overflow-hidden">
                <div className="p-2">
                  <button
                    onClick={() => handleDownload('all')}
                    className="w-full text-left px-4 py-3 hover:bg-blue-50 rounded-lg transition-colors flex items-center space-x-3"
                  >
                    <FontAwesomeIcon icon={faDownload} className="text-blue-500" />
                    <div>
                      <div className="font-semibold text-gray-800">All Students</div>
                      <div className="text-sm text-gray-500">Complete admission report</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => handleDownload('high')}
                    className="w-full text-left px-4 py-3 hover:bg-red-50 rounded-lg transition-colors flex items-center space-x-3"
                  >
                    <FontAwesomeIcon icon={faDownload} className="text-red-500" />
                    <div>
                      <div className="font-semibold text-gray-800">High Priority</div>
                      <div className="text-sm text-gray-500">Critical admission cases</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => handleDownload('medium')}
                    className="w-full text-left px-4 py-3 hover:bg-yellow-50 rounded-lg transition-colors flex items-center space-x-3"
                  >
                    <FontAwesomeIcon icon={faDownload} className="text-yellow-500" />
                    <div>
                      <div className="font-semibold text-gray-800">Medium Priority</div>
                      <div className="text-sm text-gray-500">Moderate admission cases</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => handleDownload('low')}
                    className="w-full text-left px-4 py-3 hover:bg-green-50 rounded-lg transition-colors flex items-center space-x-3"
                  >
                    <FontAwesomeIcon icon={faDownload} className="text-green-500" />
                    <div>
                      <div className="font-semibold text-gray-800">Low Priority</div>
                      <div className="text-sm text-gray-500">Regular admission cases</div>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Students</p>
                <p className="text-2xl font-bold text-gray-800">{stats.total_students}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <FontAwesomeIcon icon={faUsers} className="text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Avg Success Rate</p>
                <p className="text-2xl font-bold text-gray-800">{stats.average_likelihood}%</p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <FontAwesomeIcon icon={faUsers} className="text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">High Priority</p>
                <p className="text-2xl font-bold text-gray-800">{stats.high_priority}</p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <FontAwesomeIcon icon={faCheckCircle} className="text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Medium Priority</p>
                <p className="text-2xl font-bold text-gray-800">{stats.medium_priority}</p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                <FontAwesomeIcon icon={faClock} className="text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Low Priority</p>
                <p className="text-2xl font-bold text-gray-800">{stats.low_priority}</p>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                
                 <FontAwesomeIcon icon={faExclamationTriangle} className="text-red-600" />
              </div>
            </div>
          </div>
        </div>

        
        {/* Results Info */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-gray-600 font-medium">
            Showing <span className="text-blue-600 font-bold">{filteredAndSortedData.length}</span> of{" "}
            <span className="text-purple-600 font-bold">{summary.length}</span> students
          </p>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <FontAwesomeIcon icon={faInfoCircle} />
            <span>
              Sorted by: <span className="font-semibold">{sortConfig.key}</span> (
              {sortConfig.direction})
            </span>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-50 to-purple-50">
                <tr>
                  <th 
                    className="p-4 text-left font-semibold text-gray-700 cursor-pointer hover:bg-blue-100 transition-colors"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center space-x-2">
                      <span>Student Name</span>
                      <FontAwesomeIcon icon={getSortIcon('name')} className="text-gray-400 text-sm" />
                    </div>
                  </th>
                  <th 
                    className="p-4 text-left font-semibold text-gray-700 cursor-pointer hover:bg-blue-100 transition-colors"
                    onClick={() => handleSort('likelihood')}
                  >
                    <div className="flex items-center space-x-2">
                      <span>Success Probability</span>
                      <FontAwesomeIcon icon={getSortIcon('likelihood')} className="text-gray-400 text-sm" />
                    </div>
                  </th>
                 
                  <th 
                    className="p-4 text-left font-semibold text-gray-700 cursor-pointer hover:bg-blue-100 transition-colors"
                    onClick={() => handleSort('priority')}
                  >
                    <div className="flex items-center space-x-2">
                      <span>Priority Level</span>
                      <FontAwesomeIcon icon={getSortIcon('priority')} className="text-gray-400 text-sm" />
                    </div>
                  </th>
                  <th className="p-4 text-left font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredAndSortedData.map((student, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors group">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl flex items-center justify-center group-hover:from-blue-200 group-hover:to-purple-200 transition-colors">
                          <span className="font-semibold text-blue-600">
                            {student.name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-800 block">{student.name}</span>
                          <span className="text-xs text-gray-500">Student ID: {student.index}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full border-2 ${getLikelihoodColor(student.likelihood)}`}>
                          <span className="font-bold text-lg">{student.likelihood}</span>
                        </div>
                      </div>
                    </td>
                    
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${getPriorityColor(student.priority)}`}></div>
                        <span className="font-medium text-gray-800">{student.priority} Priority</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleViewReport(student)}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all flex items-center space-x-2 shadow-md hover:shadow-lg"
                      >
                        <FontAwesomeIcon icon={faEye} />
                        <span>View Details</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredAndSortedData.length === 0 && (
            <div className="text-center py-16">
              <FontAwesomeIcon icon={faUsers} className="text-gray-300 text-5xl mb-4" />
              <p className="text-gray-500 text-lg font-medium">No students found</p>
              <p className="text-gray-400 mt-1">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
    
    </>
  );
};

export default AI_Dashboard;