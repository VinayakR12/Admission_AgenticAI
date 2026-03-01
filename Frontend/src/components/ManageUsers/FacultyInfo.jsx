import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import SimpleHeader from "../Layout/SimpleHeader"
import { motion, AnimatePresence } from "framer-motion";

export default function FacultyDashboard() {
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [experienceFilter, setExperienceFilter] = useState("All");
  const [capacityFilter, setCapacityFilter] = useState("All");

  const departments = [
    "All",
    "Computer Science",
    "CSE-AIML",
    "CSE-Datascience",
    "Civil Engineering",
    "Mechanical Engineering",
    "Electronics and Telecommunication",
    "Chemical Engineering"
  ];

  const experienceRanges = [
    "All",
    "0-5 years",
    "5-10 years",
    "10-15 years",
    "15+ years"
  ];

  const capacityRanges = [
    "All",
    "Low (1-20)",
    "Medium (21-50)",
    "High (51-100)"
  ];

  useEffect(() => {
    fetchFaculties();
  }, []);

  const fetchFaculties = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/auth");
      setFaculties(res.data);
    } catch (err) {
      showErrorAlert("Failed to fetch faculty data");
    } finally {
      setLoading(false);
    }
  };

  const showSuccessAlert = (message) => {
    Swal.fire({
      title: '<i class="fas fa-check-circle text-green-500 text-3xl"></i>',
      html: `<div class="text-center">
               <h3 class="text-lg font-bold text-gray-800 mb-2">Success!</h3>
               <p class="text-gray-600">${message}</p>
             </div>`,
      background: '#fff',
      showConfirmButton: false,
      timer: 2000,
      customClass: {
        popup: 'rounded-2xl shadow-2xl border border-green-100'
      }
    });
  };

  const showErrorAlert = (message) => {
    Swal.fire({
      title: '<i class="fas fa-exclamation-circle text-red-500 text-3xl"></i>',
      html: `<div class="text-center">
               <h3 class="text-lg font-bold text-gray-800 mb-2">Error!</h3>
               <p class="text-gray-600">${message}</p>
             </div>`,
      background: '#fff',
      showConfirmButton: true,
      confirmButtonColor: '#EF4444',
      confirmButtonText: 'OK',
      customClass: {
        popup: 'rounded-2xl shadow-2xl border border-red-100'
      }
    });
  };

  const confirmDelete = (faculty) => {
    Swal.fire({
      title: '<i class="fas fa-trash-alt text-red-500 text-3xl"></i>',
      html: `<div class="text-center">
               <h3 class="text-lg font-bold text-gray-800 mb-2">Delete Faculty?</h3>
               <p class="text-gray-600">Delete ${faculty.name}? This action cannot be undone.</p>
             </div>`,
      background: '#fff',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      customClass: {
        popup: 'rounded-2xl shadow-2xl border border-red-100'
      }
    }).then(async (result) => {
      if (result.isConfirmed) {
        await deleteFaculty(faculty._id);
      }
    });
  };

  const deleteFaculty = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/auth/${id}`);
      showSuccessAlert("Faculty deleted successfully!");
      fetchFaculties();
      if (selectedFaculty && selectedFaculty._id === id) {
        setSelectedFaculty(null);
        setIsEditing(false);
      }
    } catch (err) {
      showErrorAlert("Failed to delete faculty");
    }
  };

  const startEdit = (faculty) => {
    setSelectedFaculty(faculty);
    setIsEditing(true);
    setEditFormData({
      name: faculty.name,
      empID: faculty.empID,
      email: faculty.email,
      role: faculty.role,
      department: faculty.department,
      designation: faculty.designation,
      experience: faculty.experience,
      expertise: Array.isArray(faculty.expertise) ? faculty.expertise.join(", ") : faculty.expertise,
      language: Array.isArray(faculty.language) ? faculty.language.join(", ") : faculty.language,
      region: faculty.region,
      totalCapacity: faculty.totalCapacity,
      currentAllocated: faculty.currentAllocated
    });
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setEditFormData({});
  };

  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

  const updateFaculty = async (e) => {
    e.preventDefault();
    try {
      const updateData = {
        ...editFormData,
        expertise: editFormData.expertise.split(",").map((x) => x.trim()),
        language: editFormData.language.split(",").map((x) => x.trim()),
      };

      await axios.put(`http://localhost:5000/api/auth/${selectedFaculty._id}`, updateData);
      showSuccessAlert("Faculty information updated successfully!");
      setIsEditing(false);
      setEditFormData({});
      fetchFaculties();
      
      // Update the selected faculty with new data
      const updatedFaculty = { ...selectedFaculty, ...updateData };
      setSelectedFaculty(updatedFaculty);
    } catch (err) {
      showErrorAlert("Failed to update faculty information");
    }
  };

  const filteredFaculties = faculties.filter(faculty => {
    const matchesSearch = faculty.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faculty.email?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = selectedDepartment === "All" || faculty.department === selectedDepartment;
    
    const matchesExperience = experienceFilter === "All" || 
      (experienceFilter === "0-5 years" && faculty.experience <= 5) ||
      (experienceFilter === "5-10 years" && faculty.experience > 5 && faculty.experience <= 10) ||
      (experienceFilter === "10-15 years" && faculty.experience > 10 && faculty.experience <= 15) ||
      (experienceFilter === "15+ years" && faculty.experience > 15);
    
    const matchesCapacity = capacityFilter === "All" ||
      (capacityFilter === "Low (1-20)" && faculty.totalCapacity <= 20) ||
      (capacityFilter === "Medium (21-50)" && faculty.totalCapacity > 20 && faculty.totalCapacity <= 50) ||
      (capacityFilter === "High (51-100)" && faculty.totalCapacity > 50);

    return matchesSearch && matchesDepartment && matchesExperience && matchesCapacity;
  });

  // Calculate statistics
  const stats = {
    total: faculties.length,
    available: faculties.filter(f => f.currentAllocated < f.totalCapacity).length,
    highExperience: faculties.filter(f => f.experience > 10).length,
    avgExperience: faculties.length > 0 ? 
      (faculties.reduce((sum, f) => sum + (f.experience || 0), 0) / faculties.length).toFixed(1) : 0,
    totalCapacity: faculties.reduce((sum, f) => sum + (f.totalCapacity || 0), 0),
    totalAllocated: faculties.reduce((sum, f) => sum + (f.currentAllocated || 0), 0)
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-blue-600 text-4xl mb-4"></i>
          <p className="text-gray-600">Loading faculty data...</p>
        </div>
      </div>
    );
  }

  return (
    <>
    <SimpleHeader />
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Faculty Management Dashboard
          </h1>
          <p className="text-gray-600">
            Manage and view all faculty members with complete details
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8"
        >
          <div className="bg-white rounded-xl p-4 shadow-lg border border-blue-100">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg mr-4">
                <i className="fas fa-users text-blue-600 text-lg"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
                <p className="text-sm text-gray-600">Total Faculty</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg border border-green-100">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg mr-4">
                <i className="fas fa-user-check text-green-600 text-lg"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.available}</p>
                <p className="text-sm text-gray-600">Available</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg border border-purple-100">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg mr-4">
                <i className="fas fa-star text-purple-600 text-lg"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.highExperience}</p>
                <p className="text-sm text-gray-600">10+ Years Exp</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg border border-orange-100">
            <div className="flex items-center">
              <div className="bg-orange-100 p-3 rounded-lg mr-4">
                <i className="fas fa-chart-line text-orange-600 text-lg"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.avgExperience}</p>
                <p className="text-sm text-gray-600">Avg Experience</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg border border-red-100">
            <div className="flex items-center">
              <div className="bg-red-100 p-3 rounded-lg mr-4">
                <i className="fas fa-bullseye text-red-600 text-lg"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.totalCapacity}</p>
                <p className="text-sm text-gray-600">Total Capacity</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg border border-teal-100">
            <div className="flex items-center">
              <div className="bg-teal-100 p-3 rounded-lg mr-4">
                <i className="fas fa-tasks text-teal-600 text-lg"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.totalAllocated}</p>
                <p className="text-sm text-gray-600">Allocated</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <i className="fas fa-search mr-2 text-blue-500"></i>
                Search
              </label>
              <input
                type="text"
                placeholder="Name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <i className="fas fa-building mr-2 text-blue-500"></i>
                Department
              </label>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <i className="fas fa-clock mr-2 text-blue-500"></i>
                Experience
              </label>
              <select
                value={experienceFilter}
                onChange={(e) => setExperienceFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                {experienceRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <i className="fas fa-users mr-2 text-blue-500"></i>
                Capacity
              </label>
              <select
                value={capacityFilter}
                onChange={(e) => setCapacityFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                {capacityRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Faculty List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                <h2 className="text-lg font-bold text-white flex items-center">
                  <i className="fas fa-list mr-2"></i>
                  Faculty Members ({filteredFaculties.length})
                </h2>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Faculty</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Department</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Experience</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Allocation</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredFaculties.map((faculty, index) => (
                      <motion.tr
                        key={faculty._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className={`hover:bg-blue-50 cursor-pointer transition-colors ${
                          selectedFaculty?._id === faculty._id ? 'bg-blue-100' : ''
                        }`}
                        onClick={() => {
                          setSelectedFaculty(faculty);
                          setIsEditing(false);
                        }}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="bg-blue-100 p-2 rounded-lg mr-3">
                              <i className="fas fa-user-graduate text-blue-600"></i>
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-gray-900">{faculty.name}</div>
                              <div className="text-sm text-gray-500">{faculty.designation}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{faculty.department}</div>
                          <div className="text-sm text-gray-500">{faculty.empID}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-semibold text-gray-900">{faculty.experience} years</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-20 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className="h-2 rounded-full bg-green-500"
                                style={{ width: `${(faculty.currentAllocated / faculty.totalCapacity) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600">{faculty.currentAllocated}/{faculty.totalCapacity}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div className="flex space-x-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                startEdit(faculty);
                              }}
                              className="text-blue-600 hover:text-blue-800 transition-colors"
                              title="Edit Faculty"
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                confirmDelete(faculty);
                              }}
                              className="text-red-600 hover:text-red-800 transition-colors"
                              title="Delete Faculty"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>

                {filteredFaculties.length === 0 && (
                  <div className="text-center py-8">
                    <i className="fas fa-users text-gray-300 text-4xl mb-3"></i>
                    <p className="text-gray-500">No faculty members found</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Faculty Details/Edit Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-1"
          >
            <AnimatePresence>
              {selectedFaculty ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-xl shadow-lg border border-gray-200 sticky top-6"
                >
                  <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                    <div className="flex justify-between items-center">
                      <h2 className="text-lg font-bold text-white">
                        {isEditing ? 'Edit Faculty' : 'Faculty Details'}
                      </h2>
                      <div className="flex space-x-2">
                        {!isEditing && (
                          <button
                            onClick={() => startEdit(selectedFaculty)}
                            className="text-white hover:text-blue-200 transition-colors"
                            title="Edit"
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setSelectedFaculty(null);
                            setIsEditing(false);
                          }}
                          className="text-white hover:text-blue-200 transition-colors"
                          title="Close"
                        >
                          <i className="fas fa-times"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    {isEditing ? (
                      <form onSubmit={updateFaculty} className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                          <input
                            type="text"
                            name="name"
                            value={editFormData.name || ''}
                            onChange={handleEditChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Employee ID</label>
                          <input
                            type="text"
                            name="empID"
                            value={editFormData.empID || ''}
                            onChange={handleEditChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                          <input
                            type="email"
                            name="email"
                            value={editFormData.email || ''}
                            onChange={handleEditChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
                            <select
                              name="department"
                              value={editFormData.department || ''}
                              onChange={handleEditChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                              required
                            >
                              {departments.filter(d => d !== "All").map(dept => (
                                <option key={dept} value={dept}>{dept}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Designation</label>
                            <input
                              type="text"
                              name="designation"
                              value={editFormData.designation || ''}
                              onChange={handleEditChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Experience (Years)</label>
                            <input
                              type="number"
                              name="experience"
                              value={editFormData.experience || ''}
                              onChange={handleEditChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Total Capacity</label>
                            <input
                              type="number"
                              name="totalCapacity"
                              value={editFormData.totalCapacity || ''}
                              onChange={handleEditChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Expertise (comma separated)</label>
                          <input
                            type="text"
                            name="expertise"
                            value={editFormData.expertise || ''}
                            onChange={handleEditChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            placeholder="e.g., AI, ML, Web Development"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Languages (comma separated)</label>
                          <input
                            type="text"
                            name="language"
                            value={editFormData.language || ''}
                            onChange={handleEditChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            placeholder="e.g., English, Hindi, Marathi"
                          />
                        </div>

                        <div className="flex space-x-3 pt-4">
                          <button
                            type="submit"
                            className="flex-1 bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
                          >
                            <i className="fas fa-check mr-2"></i>Save Changes
                          </button>
                          <button
                            type="button"
                            onClick={cancelEdit}
                            className="flex-1 bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition-colors flex items-center justify-center"
                          >
                            <i className="fas fa-times mr-2"></i>Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="text-center mb-6">
                          <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3">
                            <i className="fas fa-user-graduate text-blue-600 text-2xl"></i>
                          </div>
                          <h3 className="text-xl font-bold text-gray-800">{selectedFaculty.name}</h3>
                          <p className="text-gray-600">{selectedFaculty.designation}</p>
                          <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold inline-block mt-2">
                            {selectedFaculty.role}
                          </div>
                        </div>

                        <div className="space-y-4">
                          <DetailItem icon="fas fa-id-card" label="Employee ID" value={selectedFaculty.empID} />
                          <DetailItem icon="fas fa-envelope" label="Email" value={selectedFaculty.email} />
                          <DetailItem icon="fas fa-building" label="Department" value={selectedFaculty.department} />
                          <DetailItem icon="fas fa-clock" label="Experience" value={`${selectedFaculty.experience} years`} />
                          <DetailItem icon="fas fa-users" label="Allocation" value={`${selectedFaculty.currentAllocated} / ${selectedFaculty.totalCapacity}`} />
                          <DetailItem icon="fas fa-globe" label="Region" value={selectedFaculty.region} />

                          <TagList icon="fas fa-lightbulb" label="Expertise" items={selectedFaculty.expertise} />
                          <TagList icon="fas fa-language" label="Languages" items={selectedFaculty.language} />
                        </div>

                        <div className="flex space-x-3 mt-6">
                          <button
                            onClick={() => startEdit(selectedFaculty)}
                            className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
                          >
                            <i className="fas fa-edit mr-2"></i>Edit Profile
                          </button>
                          <button
                            onClick={() => confirmDelete(selectedFaculty)}
                            className="flex-1 bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center"
                          >
                            <i className="fas fa-trash mr-2"></i>Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center"
                >
                  <i className="fas fa-user-graduate text-gray-300 text-4xl mb-4"></i>
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">Select a Faculty</h3>
                  <p className="text-gray-500 text-sm">Click on any faculty member to view their complete details</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Font Awesome CDN */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
    </div>
    </>
  );
}

// Helper Components
const DetailItem = ({ icon, label, value }) => (
  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
    <div className="flex items-center">
      <i className={`${icon} text-gray-400 mr-3`}></i>
      <span className="text-gray-600">{label}</span>
    </div>
    <span className="text-gray-800 font-medium">{value}</span>
  </div>
);

const TagList = ({ icon, label, items }) => (
  <div className="p-3 bg-gray-50 rounded-lg">
    <div className="flex items-center mb-2">
      <i className={`${icon} text-gray-400 mr-3`}></i>
      <span className="text-gray-600 font-medium">{label}</span>
    </div>
    <div className="flex flex-wrap gap-2">
      {Array.isArray(items) && items.length > 0 ? (
        items.map((item, index) => (
          <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
            {item}
          </span>
        ))
      ) : (
        <span className="text-gray-500 text-sm">No {label.toLowerCase()} listed</span>
      )}
    </div>
  </div>
);