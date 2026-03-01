// import React, { useState } from "react";
// import { Lock, Eye, EyeOff, CheckCircle, Key } from "lucide-react";
// import toast, { Toaster } from "react-hot-toast";
// import axios from "axios";
// import Simpleheader from "../Layout/Simpleheader"
// export default function PasswordUpdate() {
//   const [formData, setFormData] = useState({
//     currentPassword: "",
//     newPassword: "",
//     confirmPassword: ""
//   });
//   const [loading, setLoading] = useState(false);
//   const [showPasswords, setShowPasswords] = useState({
//     current: false,
//     new: false,
//     confirm: false
//   });

//   const handleInputChange = (field, value) => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: value
//     }));
//   };

//   const togglePasswordVisibility = (field) => {
//     setShowPasswords(prev => ({
//       ...prev,
//       [field]: !prev[field]
//     }));
//   };

//   const validateForm = () => {
//     if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
//       toast.error("Please fill in all fields");
//       return false;
//     }

//     if (formData.newPassword !== formData.confirmPassword) {
//       toast.error("New passwords don't match");
//       return false;
//     }

//     if (formData.newPassword.length < 6) {
//       toast.error("Password must be at least 6 characters long");
//       return false;
//     }

//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!validateForm()) return;

//     setLoading(true);

//     try {
//       const token = localStorage.getItem("token");
//       const userData = localStorage.getItem("user");
//       const user = JSON.parse(userData);

//       const response = await axios.put(
//         `http://localhost:5000/api/auth/${user.id}`,
//         {
//           password: formData.newPassword
//         },
//         {
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           }
//         }
//       );

//       toast.success("Password updated successfully!");
      
//       // Reset form
//       setFormData({
//         currentPassword: "",
//         newPassword: "",
//         confirmPassword: ""
//       });

//     } catch (error) {
//       console.error('Error updating password:', error);
//       const message = error.response?.data?.message || "Failed to update password";
//       toast.error(message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const PasswordInput = ({ label, value, field, show, onToggle }) => (
//     <div className="space-y-2">
//       <label className="text-sm font-medium text-gray-700">{label}</label>
//       <div className="relative">
//         <input
//           type={show ? "text" : "password"}
//           value={value}
//           onChange={(e) => handleInputChange(field, e.target.value)}
//           className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
//           placeholder={`Enter ${label.toLowerCase()}`}
//         />
//         <button
//           type="button"
//           onClick={() => onToggle(field)}
//           className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
//         >
//           {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <>
//     <Simpleheader/>
//       <Toaster position="top-right" />
      
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
//         <div className="max-w-md mx-auto">
//           {/* Header */}
//           <div className="text-center mb-8">
//             <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
//               <Lock className="h-8 w-8 text-white" />
//             </div>
//             <h1 className="text-2xl font-bold text-gray-800 mb-2">Update Password</h1>
//             <p className="text-gray-600">Secure your account with a new password</p>
//           </div>

//           {/* Password Form */}
//           <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
//             <form onSubmit={handleSubmit} className="space-y-5">
//               {/* Current Password */}
//               <PasswordInput
//                 label="Current Password"
//                 value={formData.currentPassword}
//                 field="currentPassword"
//                 show={showPasswords.current}
//                 onToggle={togglePasswordVisibility}
//               />

//               {/* New Password */}
//               <PasswordInput
//                 label="New Password"
//                 value={formData.newPassword}
//                 field="newPassword"
//                 show={showPasswords.new}
//                 onToggle={togglePasswordVisibility}
//               />

//               {/* Confirm Password */}
//               <PasswordInput
//                 label="Confirm Password"
//                 value={formData.confirmPassword}
//                 field="confirmPassword"
//                 show={showPasswords.confirm}
//                 onToggle={togglePasswordVisibility}
//               />

//               {/* Password Match Indicator */}
//               {formData.confirmPassword && (
//                 <div className={`flex items-center gap-2 text-sm p-3 rounded-lg ${
//                   formData.newPassword === formData.confirmPassword 
//                     ? 'bg-green-50 text-green-700 border border-green-200' 
//                     : 'bg-red-50 text-red-700 border border-red-200'
//                 }`}>
//                   {formData.newPassword === formData.confirmPassword ? (
//                     <>
//                       <CheckCircle className="h-4 w-4" />
//                       Passwords match
//                     </>
//                   ) : (
//                     <>
//                       <Key className="h-4 w-4" />
//                       Passwords don't match
//                     </>
//                   )}
//                 </div>
//               )}

//               {/* Submit Button */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:transform-none transition-all duration-200 flex items-center justify-center gap-2"
//               >
//                 {loading ? (
//                   <>
//                     <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                     Updating...
//                   </>
//                 ) : (
//                   <>
//                     <Lock className="h-5 w-5" />
//                     Update Password
//                   </>
//                 )}
//               </button>
//             </form>

//             {/* Security Note */}
//             <div className="mt-6 pt-4 border-t border-gray-100">
//               <p className="text-xs text-gray-500 text-center">
//                 Make sure your new password is strong and unique
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }


// import React, { useState } from "react";
// import { Lock, Eye, EyeOff, CheckCircle, Key } from "lucide-react";
// import toast, { Toaster } from "react-hot-toast";
// import axios from "axios";
// import Simpleheader from "../Layout/Simpleheader";

// export default function PasswordUpdate() {
//   const [formData, setFormData] = useState({
//     currentPassword: "",
//     newPassword: "",
//     confirmPassword: ""
//   });
//   const [loading, setLoading] = useState(false);
//   const [showPasswords, setShowPasswords] = useState({
//     current: false,
//     new: false,
//     confirm: false
//   });

//   const handleInputChange = (field, value) => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: value
//     }));
//   };

//   const togglePasswordVisibility = (field) => {
//     setShowPasswords(prev => ({
//       ...prev,
//       [field]: !prev[field]
//     }));
//   };

//   const validateForm = () => {
//     if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
//       toast.error("Please fill in all fields");
//       return false;
//     }

//     if (formData.newPassword !== formData.confirmPassword) {
//       toast.error("New passwords don't match");
//       return false;
//     }

//     if (formData.newPassword.length < 6) {
//       toast.error("Password must be at least 6 characters long");
//       return false;
//     }

//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!validateForm()) return;

//     setLoading(true);

//     try {
//       const token = localStorage.getItem("token");
//       const userData = localStorage.getItem("user");
//       const user = JSON.parse(userData);

//       const response = await axios.put(
//         `http://localhost:5000/api/auth/reset/${user.id}`,
//         {
//           password: formData.newPassword
//         },
//         {
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           }
//         }
//       );

//       toast.success("Password updated successfully!");
      
//       // Reset form
//       setFormData({
//         currentPassword: "",
//         newPassword: "",
//         confirmPassword: ""
//       });

//     } catch (error) {
//       console.error('Error updating password:', error);
//       const message = error.response?.data?.message || "Failed to update password";
//       toast.error(message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fixed PasswordInput component
//   const PasswordInput = ({ label, value, field, show, onToggle }) => (
//     <div className="space-y-2">
//       <label className="text-sm font-medium text-gray-700">{label}</label>
//       <div className="relative">
//         <input
//           type={show ? "text" : "password"}
//           value={value}
//           onChange={(e) => handleInputChange(field, e.target.value)}
//           className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
//           placeholder={`Enter ${label.toLowerCase()}`}
//         />
//         <button
//           type="button"
//           onClick={() => onToggle(field)}
//           className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
//         >
//           {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <>
//       <Simpleheader />
//       <Toaster position="top-right" />
      
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
//         <div className="max-w-md mx-auto">
//           {/* Header */}
//           <div className="text-center mb-8">
//             <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
//               <Lock className="h-8 w-8 text-white" />
//             </div>
//             <h1 className="text-2xl font-bold text-gray-800 mb-2">Update Password</h1>
//             <p className="text-gray-600">Secure your account with a new password</p>
//           </div>

//           {/* Password Form */}
//           <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
//             <form onSubmit={handleSubmit} className="space-y-5">
//               {/* Current Password */}
//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-gray-700">Current Password</label>
//                 <div className="relative">
//                   <input
//                     type={showPasswords.current ? "text" : "password"}
//                     value={formData.currentPassword}
//                     onChange={(e) => handleInputChange('currentPassword', e.target.value)}
//                     className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
//                     placeholder="Enter current password"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => togglePasswordVisibility('current')}
//                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
//                   >
//                     {showPasswords.current ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                   </button>
//                 </div>
//               </div>

//               {/* New Password */}
//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-gray-700">New Password</label>
//                 <div className="relative">
//                   <input
//                     type={showPasswords.new ? "text" : "password"}
//                     value={formData.newPassword}
//                     onChange={(e) => handleInputChange('newPassword', e.target.value)}
//                     className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
//                     placeholder="Enter new password"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => togglePasswordVisibility('new')}
//                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
//                   >
//                     {showPasswords.new ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                   </button>
//                 </div>
//               </div>

//               {/* Confirm Password */}
//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-gray-700">Confirm Password</label>
//                 <div className="relative">
//                   <input
//                     type={showPasswords.confirm ? "text" : "password"}
//                     value={formData.confirmPassword}
//                     onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
//                     className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
//                     placeholder="Confirm new password"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => togglePasswordVisibility('confirm')}
//                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
//                   >
//                     {showPasswords.confirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                   </button>
//                 </div>
//               </div>

//               {/* Password Match Indicator */}
//               {formData.confirmPassword && (
//                 <div className={`flex items-center gap-2 text-sm p-3 rounded-lg ${
//                   formData.newPassword === formData.confirmPassword 
//                     ? 'bg-green-50 text-green-700 border border-green-200' 
//                     : 'bg-red-50 text-red-700 border border-red-200'
//                 }`}>
//                   {formData.newPassword === formData.confirmPassword ? (
//                     <>
//                       <CheckCircle className="h-4 w-4" />
//                       Passwords match
//                     </>
//                   ) : (
//                     <>
//                       <Key className="h-4 w-4" />
//                       Passwords don't match
//                     </>
//                   )}
//                 </div>
//               )}

//               {/* Submit Button */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:transform-none transition-all duration-200 flex items-center justify-center gap-2"
//               >
//                 {loading ? (
//                   <>
//                     <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                     Updating...
//                   </>
//                 ) : (
//                   <>
//                     <Lock className="h-5 w-5" />
//                     Update Password
//                   </>
//                 )}
//               </button>
//             </form>

//             {/* Security Note */}
//             <div className="mt-6 pt-4 border-t border-gray-100">
//               <p className="text-xs text-gray-500 text-center">
//                 Make sure your new password is strong and unique
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

import React, { useState } from "react";
import { Lock, Eye, EyeOff, CheckCircle, Key } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import Simpleheader from "../Layout/SimpleHeader";

export default function PasswordUpdate() {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const validateForm = () => {
    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      toast.error("Please fill in all fields");
      return false;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("New passwords don't match");
      return false;
    }

    if (formData.newPassword.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const userData = localStorage.getItem("user");
      const user = JSON.parse(userData);

      const response = await axios.put(
        `http://localhost:5000/api/auth/reset/${user.id}`,
        {
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      toast.success("Password updated successfully!");
      
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });

    } catch (error) {
      console.error('Error updating password:', error);
      const message = error.response?.data?.message || "Failed to update password";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Simpleheader />
      <Toaster position="top-right" />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Lock className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Update Password</h1>
            <p className="text-gray-600">Secure your account with a new password</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Current Password</label>
                <div className="relative">
                  <input
                    type={showPasswords.current ? "text" : "password"}
                    value={formData.currentPassword}
                    onChange={(e) => handleInputChange('currentPassword', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('current')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                  >
                    {showPasswords.current ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">New Password</label>
                <div className="relative">
                  <input
                    type={showPasswords.new ? "text" : "password"}
                    value={formData.newPassword}
                    onChange={(e) => handleInputChange('newPassword', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('new')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                  >
                    {showPasswords.new ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showPasswords.confirm ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    placeholder="Confirm new password"
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('confirm')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                  >
                    {showPasswords.confirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {formData.confirmPassword && (
                <div className={`flex items-center gap-2 text-sm p-3 rounded-lg ${
                  formData.newPassword === formData.confirmPassword 
                    ? 'bg-green-50 text-green-700 border border-green-200' 
                    : 'bg-red-50 text-red-700 border border-red-200'
                }`}>
                  {formData.newPassword === formData.confirmPassword ? (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      Passwords match
                    </>
                  ) : (
                    <>
                      <Key className="h-4 w-4" />
                      Passwords don't match
                    </>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:transform-none transition-all duration-200 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Updating...
                  </>
                ) : (
                  <>
                    <Lock className="h-5 w-5" />
                    Update Password
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500 text-center">
                Make sure your new password is strong and unique
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}