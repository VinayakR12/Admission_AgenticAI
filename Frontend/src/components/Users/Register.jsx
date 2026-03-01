import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { Header } from "../Layout/Header";
import { Sidebar } from "../Layout/Sidebar";
export default function AddFaculty() {
  const [formData, setFormData] = useState({
    empID: "",
    name: "",
    email: "",
    role: "Faculty",
    department: "",
    designation: "",
    experience: "",
    expertise: "",
    language: "",
    region: "",
    totalCapacity: "",
    password: "123"
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const departments = [
    "Computer Science",
    "CSE-AIML",
    "CSE-Datascience",
    "Civil Engineering",
    "Mechanical Engineering",
    "Electronics and Telecommunication",
    "Chemical Engineering"
  ];

  const roles = ["Faculty", "Admin"];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showSuccessAlert = (message) => {
    Swal.fire({
      title: '<i class="fas fa-check-circle text-green-500 text-4xl"></i>',
      html: `<div class="text-center">
               <h3 class="text-xl font-bold text-gray-800 mb-2">Success!</h3>
               <p class="text-gray-600">${message}</p>
             </div>`,
      icon: 'success',
      background: '#fff',
      showConfirmButton: true,
      confirmButtonColor: '#10B981',
      confirmButtonText: '<i class="fas fa-thumbs-up mr-2"></i>Continue',
      customClass: {
        popup: 'rounded-2xl shadow-2xl border border-green-100',
        confirmButton: 'px-6 py-3 rounded-lg font-semibold'
      }
    });
  };

  const showErrorAlert = (message) => {
    Swal.fire({
      title: '<i class="fas fa-exclamation-circle text-red-500 text-4xl"></i>',
      html: `<div class="text-center">
               <h3 class="text-xl font-bold text-gray-800 mb-2">Error!</h3>
               <p class="text-gray-600">${message}</p>
             </div>`,
      icon: 'error',
      background: '#fff',
      showConfirmButton: true,
      confirmButtonColor: '#EF4444',
      confirmButtonText: '<i class="fas fa-redo mr-2"></i>Try Again',
      customClass: {
        popup: 'rounded-2xl shadow-2xl border border-red-100',
        confirmButton: 'px-6 py-3 rounded-lg font-semibold'
      }
    });
  };

  const showWarningAlert = (message) => {
    Swal.fire({
      title: '<i class="fas fa-exclamation-triangle text-yellow-500 text-4xl"></i>',
      html: `<div class="text-center">
               <h3 class="text-xl font-bold text-gray-800 mb-2">Warning!</h3>
               <p class="text-gray-600">${message}</p>
             </div>`,
      icon: 'warning',
      background: '#fff',
      showConfirmButton: true,
      confirmButtonColor: '#F59E0B',
      confirmButtonText: '<i class="fas fa-check mr-2"></i>Understand',
      customClass: {
        popup: 'rounded-2xl shadow-2xl border border-yellow-100',
        confirmButton: 'px-6 py-3 rounded-lg font-semibold'
      }
    });
  };

  const showLoadingAlert = () => {
    Swal.fire({
      title: '<div class="flex flex-col items-center"><i class="fas fa-spinner fa-spin text-blue-500 text-4xl mb-4"></i><h3 class="text-xl font-bold text-gray-800">Processing</h3></div>',
      html: '<p class="text-gray-600 text-center">Please wait while we add the faculty member...</p>',
      background: '#fff',
      showConfirmButton: false,
      allowOutsideClick: false,
      customClass: {
        popup: 'rounded-2xl shadow-2xl border border-blue-100'
      }
    });
  };

  const validateForm = () => {
    if (formData.experience < 0 || formData.experience > 50) {
      showWarningAlert("Experience should be between 0 and 50 years!");
      return false;
    }
    if (formData.totalCapacity < 1 || formData.totalCapacity > 100) {
      showWarningAlert("Total capacity should be between 1 and 100!");
      return false;
    }
    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      showWarningAlert("Please enter a valid email address!");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    showLoadingAlert();

    try {
      const res = await axios.post("http://localhost:5000/api/auth", {
        ...formData,
        expertise: formData.expertise.split(",").map((x) => x.trim()),
        language: formData.language.split(",").map((x) => x.trim()),
      });
      
      Swal.close();
      showSuccessAlert(res.data.message || "Faculty member has been added successfully to the system!");
      
      // Reset form
      setFormData({
        empID: "",
        name: "",
        email: "",
        role: "Faculty",
        department: "",
        designation: "",
        experience: "",
        expertise: "",
        language: "",
        region: "",
        totalCapacity: "",
        password: "123"
      });

    } catch (err) {
      Swal.close();
      showErrorAlert(err.response?.data?.message || "Failed to add faculty member. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputFields = [
    { 
      name: "empID", 
      label: "Employee ID", 
      icon: "fas fa-id-card", 
      type: "text",
      placeholder: "Enter Employee ID"
    },
    { 
      name: "name", 
      label: "Full Name", 
      icon: "fas fa-user", 
      type: "text",
      placeholder: "Enter Full Name"
    },
    { 
      name: "email", 
      label: "Email Address", 
      icon: "fas fa-envelope", 
      type: "email",
      placeholder: "Enter Email Address"
    },
    { 
      name: "designation", 
      label: "Designation", 
      icon: "fas fa-briefcase", 
      type: "text",
      placeholder: "Enter Designation"
    },
    { 
      name: "experience", 
      label: "Experience (Years)", 
      icon: "fas fa-chart-line", 
      type: "number",
      placeholder: "Years of Experience"
    },
    { 
      name: "totalCapacity", 
      label: "Total Capacity", 
      icon: "fas fa-users", 
      type: "number",
      placeholder: "Enter Capacity"
    },
    { 
      name: "region", 
      label: "Region", 
      icon: "fas fa-globe", 
      type: "text",
      placeholder: "Enter Region"
    },
  ];

  return (
     <>
    
     <div className="flex h-screen bg-gradient-to-br from-blue-50 to-blue-100">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
              <Header title="Admin Dashboard - 2025" />
    
              <main className="flex-1 overflow-y-auto p-6 space-y-6">
     
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-8 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          {/* Form Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8">
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 p-3 rounded-xl">
                <i className="fas fa-user-plus text-2xl text-white"></i>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Faculty Registration Form</h2>
                <p className="text-blue-100">Please fill in all the required information accurately</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Dynamic Input Fields */}
              {inputFields.map((field, index) => (
                <motion.div
                  key={field.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="space-y-2"
                >
                  <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <i className={`${field.icon} text-blue-500 text-sm`}></i>
                    <span>{field.label}</span>
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 shadow-sm"
                    placeholder={field.placeholder}
                    required
                  />
                </motion.div>
              ))}

              {/* Role Select */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="space-y-2"
              >
                <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                  <i className="fas fa-user-tag text-blue-500 text-sm"></i>
                  <span>Role</span>
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 shadow-sm bg-white"
                  required
                >
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </motion.div>

              {/* Department Select */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="space-y-2"
              >
                <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                  <i className="fas fa-building text-blue-500 text-sm"></i>
                  <span>Department</span>
                </label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 shadow-sm bg-white"
                  required
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </motion.div>

              {/* Empty div for grid alignment */}
              {/* <div className="hidden lg:block"></div> */}

              {/* Expertise */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="space-y-2 md:col-span-3"
              >
                <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                  <i className="fas fa-lightbulb text-blue-500 text-sm"></i>
                  <span>Expertise (comma-separated)</span>
                </label>
                <input
                  type="text"
                  name="expertise"
                  value={formData.expertise}
                  onChange={handleChange}
                 className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 shadow-sm"
                  placeholder="e.g. Data Science, 3D Modelling"
                  required
                />
              </motion.div>

              {/* Languages */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="space-y-2 md:col-span-2 lg:col-span-3"
              >
                <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                  <i className="fas fa-language text-blue-500 text-sm"></i>
                  <span>Languages (comma-separated)</span>
                </label>
                <input
                  type="text"
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 shadow-sm"
                  placeholder="e.g., English, Hindi, Marathi, Spanish"
                  required
                />
              </motion.div>
            </div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex justify-center pt-6 border-t border-gray-200"
            >
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center space-x-3 px-8 py-4 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 ${
                  isSubmitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    <span>Adding Faculty Member...</span>
                  </>
                ) : (
                  <>
                    <i className="fas fa-user-plus"></i>
                    <span>Add Faculty Member</span>
                  </>
                )}
              </motion.button>
            </motion.div>
          </form>
        </div>

        {/* Information Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6 shadow-sm"
        >
          <div className="flex items-start space-x-4">
            <div className="bg-blue-100 p-3 rounded-xl">
              <i className="fas fa-info-circle text-blue-600 text-xl"></i>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Important Instructions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-check-circle text-green-500"></i>
                  <span className="text-sm">Separate multiple expertise areas with commas</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="fas fa-check-circle text-green-500"></i>
                  <span className="text-sm">List all spoken languages separated by commas</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="fas fa-check-circle text-green-500"></i>
                  <span className="text-sm">Ensure email format is correct (user@domain.com)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="fas fa-check-circle text-green-500"></i>
                  <span className="text-sm">Capacity should be between 1-100 students</span>
                </div>
              </div>
              <div className="mt-4 p-4 bg-white rounded-lg border border-blue-100">
                <p className="text-sm text-gray-700 font-medium">Example Format:</p>
                <p className="text-sm text-gray-600 mt-1">
                  <span className="font-semibold">Expertise:</span> Artificial Intelligence, Machine Learning, Data Science<br/>
                  <span className="font-semibold">Languages:</span> English, Hindi, Marathi
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

    </div>
    </main>
        </div>
      </div>
    </>
  );
}