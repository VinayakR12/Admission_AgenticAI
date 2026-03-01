// import React from "react";
// import { User, Mail, Key } from "lucide-react";
// import SimpleHeader from "../Layout/SimpleHeader.jsx"

// export default function UserProfile({ user }) {
//   // Example user data if props not passed
//   const profile = user || {
//     name: "Admin User",
//     email: "admin@dypcet.edu.in",
//     role: "super_admin",
//     id: "68d4e6252a8398d75b7c054b",
//   };

//   const roleColors = {
//     super_admin: "bg-red-100 text-red-800",
//     admin: "bg-blue-100 text-blue-800",
//     user: "bg-green-100 text-green-800",
//   };

//   return (
//     <>
//     <SimpleHeader />
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
//       <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-8 border border-blue-200 animate-fadeIn">
//         {/* Header / Avatar */}
//         <div className="flex flex-col items-center text-center mb-8">
//           <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mb-4 shadow-lg">
//           <img
//                   src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg"
//                   alt="User Avatar"
//                   className="w-70  rounded-full border border-blue-200"
//                 />
//           </div>
//           <h1 className="text-2xl font-bold text-gray-800">{profile.name}</h1>
//           <span
//             className={`mt-2 px-3 py-1 rounded-full text-sm font-semibold ${roleColors[profile.role] || "bg-gray-100 text-gray-800"}`}
//           >
//             {profile.role.replace("_", " ").toUpperCase()}
//           </span>
//         </div>

//         {/* User Info */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//             <User className="h-5 w-5 text-blue-500 mr-3" />
//             <div>
//               <p className="text-sm text-gray-500">Name</p>
//               <p className="font-medium text-gray-800">{profile.name}</p>
//             </div>
//           </div>
//           <div className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//             <Mail className="h-5 w-5 text-blue-500 mr-3" />
//             <div>
//               <p className="text-sm text-gray-500">Email</p>
//               <p className="font-medium text-gray-800">{profile.email}</p>
//             </div>
//           </div>

//           <div className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//             <Key className="h-5 w-5 text-green-500 mr-3" />
//             <div>
//               <p className="text-sm text-gray-500">User ID</p>
//               <p className="font-medium text-gray-800">{profile.empID}</p>
//             </div>
//           </div>

//           <div className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//             <User className="h-5 w-5 text-purple-500 mr-3" />
//             <div>
//               <p className="text-sm text-gray-500">Role</p>
//               <p className="font-medium text-gray-800">{profile.role}</p>
//             </div>
//           </div>
//         </div>

//         {/* Optional Actions */}
//         <div className="mt-8 flex justify-center gap-4">
//           <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors font-medium">
//             Edit Profile
//           </button>
//           <button className="px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg shadow-sm hover:bg-gray-300 transition-colors font-medium">
//             Logout
//           </button>
//         </div>
//       </div>
//     </div>
//     </>
//   );
// }



// import React, { useState, useEffect } from "react";
// import { User, Mail, Key, LogOut } from "lucide-react";
// import SimpleHeader from "../Layout/SimpleHeader.jsx"
// import toast, { Toaster } from "react-hot-toast";
// import axios from "axios"
// export default function UserProfile() {
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Fetch user profile from API
//   useEffect(() => {
//     const fetchUserProfile = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const userData = localStorage.getItem("user");
        
//         if (!token || !userData) {
//           toast.error("Please login to view profile");
//           return;
//         }

//         const user = JSON.parse(userData);
//         const response = await axios.get(`http://localhost:5000/api/auth`);
//         const userProfile = response.data.find(item => item._id === user.id);
//         console.log(userProfile)
//         setProfile(userProfile);
//       } catch (error) {
//         console.error('Error fetching profile:', error);
//         toast.error('Failed to load profile');
//         // Fallback to localStorage data
//         const userData = localStorage.getItem("user");
//         if (userData) {
//           setProfile(JSON.parse(userData));
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUserProfile();
//   }, []);

//   // Handle logout
//   const handleLogout = () => {
//     toast.success("Logging out...");
//     setTimeout(() => {
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//       window.location.href = "/login";
//     }, 1500);
//   };

//   const roleColors = {
//     super_admin: "bg-red-100 text-red-800",
//     admin: "bg-blue-100 text-blue-800",
//     faculty: "bg-green-100 text-green-800",
//     user: "bg-gray-100 text-gray-800",
//   };

//   if (loading) {
//     return (
//       <>
//         <SimpleHeader />
//         <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
//           <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-8 border border-blue-200">
//             <div className="animate-pulse">
//               <div className="flex flex-col items-center text-center mb-8">
//                 <div className="w-24 h-24 rounded-full bg-gray-200 mb-4"></div>
//                 <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
//                 <div className="h-4 bg-gray-200 rounded w-1/2"></div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {[1, 2, 3, 4].map(i => (
//                   <div key={i} className="flex items-center bg-gray-50 p-4 rounded-xl">
//                     <div className="h-5 w-5 bg-gray-200 rounded mr-3"></div>
//                     <div className="flex-1">
//                       <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
//                       <div className="h-5 bg-gray-200 rounded w-2/3"></div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </>
//     );
//   }

//   if (!profile) {
//     return (
//       <>
//         <SimpleHeader />
//         <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
//           <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-8 border border-blue-200 text-center">
//             <div className="text-red-500 text-6xl mb-4">⚠️</div>
//             <h2 className="text-2xl font-bold text-gray-800 mb-2">Profile Not Found</h2>
//             <p className="text-gray-600 mb-4">Unable to load user profile</p>
//             <button 
//               onClick={() => window.location.reload()}
//               className="px-6 py-2.5 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors font-medium"
//             >
//               Try Again
//             </button>
//           </div>
//         </div>
//       </>
//     );
//   }

//   return (
//     <>
//       <SimpleHeader />
//       <Toaster position="top-right" />
      
//       <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
//         <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-8 border border-blue-200 animate-fadeIn">
//           {/* Header / Avatar */}
//           <div className="flex flex-col items-center text-center mb-8">
//             <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mb-4 shadow-lg">
//               <img
//                 src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg"
//                 alt="User Avatar"
//                 className="w-full h-full rounded-full border border-blue-200 object-cover"
//               />
//             </div>
//             <h1 className="text-2xl font-bold text-gray-800">{profile.name}</h1>
//             <span
//               className={`mt-2 px-3 py-1 rounded-full text-sm font-semibold ${roleColors[profile.role] || "bg-gray-100 text-gray-800"}`}
//             >
//               {profile.role?.replace("_", " ").toUpperCase()}
//             </span>
//           </div>

//           {/* User Info */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//               <User className="h-5 w-5 text-blue-500 mr-3" />
//               <div>
//                 <p className="text-sm text-gray-500">Name</p>
//                 <p className="font-medium text-gray-800">{profile.name}</p>
//               </div>
//             </div>
//             <div className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//               <Mail className="h-5 w-5 text-blue-500 mr-3" />
//               <div>
//                 <p className="text-sm text-gray-500">Email</p>
//                 <p className="font-medium text-gray-800">{profile.email}</p>
//               </div>
//             </div>

//             <div className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//               <Key className="h-5 w-5 text-green-500 mr-3" />
//               <div>
//                 <p className="text-sm text-gray-500">Employee ID</p>
//                 <p className="font-medium text-gray-800">{profile.empID}</p>
//               </div>
//             </div>

//             <div className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//               <User className="h-5 w-5 text-purple-500 mr-3" />
//               <div>
//                 <p className="text-sm text-gray-500">Role</p>
//                 <p className="font-medium text-gray-800">{profile.role}</p>
//               </div>
//             </div>

//             {/* Additional fields from your schema */}
//             {profile.department && (
//               <div className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//                 <User className="h-5 w-5 text-orange-500 mr-3" />
//                 <div>
//                   <p className="text-sm text-gray-500">Department</p>
//                   <p className="font-medium text-gray-800">{profile.department}</p>
//                 </div>
//               </div>
//             )}

//             {profile.designation && (
//               <div className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//                 <User className="h-5 w-5 text-indigo-500 mr-3" />
//                 <div>
//                   <p className="text-sm text-gray-500">Designation</p>
//                   <p className="font-medium text-gray-800">{profile.designation}</p>
//                 </div>
//               </div>
//             )}

//             {profile.experience && (
//               <div className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//                 <User className="h-5 w-5 text-teal-500 mr-3" />
//                 <div>
//                   <p className="text-sm text-gray-500">Experience</p>
//                   <p className="font-medium text-gray-800">{profile.experience} years</p>
//                 </div>
//               </div>
//             )}

//             {profile.region && (
//               <div className="flex items-center bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//                 <User className="h-5 w-5 text-pink-500 mr-3" />
//                 <div>
//                   <p className="text-sm text-gray-500">Region</p>
//                   <p className="font-medium text-gray-800">{profile.region}</p>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Expertise Section */}
//           {profile.expertise && profile.expertise.length > 0 && (
//             <div className="mt-6">
//               <h3 className="text-lg font-semibold text-gray-800 mb-3">Areas of Expertise</h3>
//               <div className="flex flex-wrap gap-2">
//                 {profile.expertise.map((skill, index) => (
//                   <span
//                     key={index}
//                     className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
//                   >
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Languages Section */}
//           {profile.language && profile.language.length > 0 && (
//             <div className="mt-4">
//               <h3 className="text-lg font-semibold text-gray-800 mb-3">Languages</h3>
//               <div className="flex flex-wrap gap-2">
//                 {profile.language.map((lang, index) => (
//                   <span
//                     key={index}
//                     className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
//                   >
//                     {lang}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Capacity Information */}
//           {(profile.totalCapacity || profile.currentAllocated) && (
//             <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
//               <h3 className="text-lg font-semibold text-gray-800 mb-2">Capacity Information</h3>
//               <div className="grid grid-cols-2 gap-4">
//                 {profile.totalCapacity && (
//                   <div>
//                     <p className="text-sm text-gray-500">Total Capacity</p>
//                     <p className="font-medium text-gray-800">{profile.totalCapacity} students</p>
//                   </div>
//                 )}
//                 {profile.currentAllocated && (
//                   <div>
//                     <p className="text-sm text-gray-500">Currently Allocated</p>
//                     <p className="font-medium text-gray-800">{profile.currentAllocated} students</p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           )}

//           {/* Actions */}
//           <div className="mt-8 flex justify-center gap-4">
//             <button 
//               onClick={() => window.location.href = '/edit-profile'}
//               className="px-6 py-2.5 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors font-medium"
//             >
//               Edit Profile
//             </button>
//             <button 
//               onClick={handleLogout}
//               className="px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg shadow-sm hover:bg-gray-300 transition-colors font-medium flex items-center gap-2"
//             >
//               <LogOut className="h-4 w-4" />
//               Logout
//             </button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }



import React, { useState, useEffect } from "react";
import { 
  User, Mail, Key, LogOut, Briefcase, Award, MapPin, 
  Languages, BarChart3, Calendar, Building, GraduationCap,
  Shield, Users, BookOpen, Globe
} from "lucide-react";
import SimpleHeader from "../Layout/SimpleHeader.jsx"
import toast, { Toaster } from "react-hot-toast";
import axios from "axios"

export default function UserProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch user profile from API
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const userData = localStorage.getItem("user");
        
        if (!token || !userData) {
          toast.error("Please login to view profile");
          return;
        }

        const user = JSON.parse(userData);
        const response = await axios.get(`http://localhost:5000/api/auth`);
        const userProfile = response.data.find(item => item._id === user.id);
        console.log(userProfile)
        setProfile(userProfile);
      } catch (error) {
        console.error('Error fetching profile:', error);
        toast.error('Failed to load profile');
        // Fallback to localStorage data
        const userData = localStorage.getItem("user");
        if (userData) {
          setProfile(JSON.parse(userData));
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  // Handle logout
  const handleLogout = () => {
    toast.success("Logging out...");
    setTimeout(() => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }, 1500);
  };

  const roleColors = {
    admin: "bg-gradient-to-r from-red-500 to-pink-600 text-white",
    faculty: "bg-gradient-to-r from-blue-500 to-purple-600 text-white",
  };

  const departmentColors = {
    "Computer Engineering": "from-purple-500 to-pink-500",
    "IT Engineering": "from-blue-500 to-cyan-500",
    "Mechanical Engineering": "from-orange-500 to-red-500",
    "Civil Engineering": "from-green-500 to-emerald-500",
    "Electrical Engineering": "from-yellow-500 to-amber-500",
    "default": "from-gray-500 to-gray-600"
  };

  if (loading) {
    return (
      <>
        <SimpleHeader />
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl max-w-4xl w-full p-8 border border-white/20">
            <div className="animate-pulse">
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-28 h-28 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 mb-4"></div>
                <div className="h-7 bg-gray-200 rounded w-2/3 mb-3"></div>
                <div className="h-5 bg-gray-200 rounded w-1/3"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="flex items-center p-4 rounded-2xl bg-gray-50/50">
                    <div className="h-6 w-6 bg-gray-200 rounded-lg mr-3"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                      <div className="h-5 bg-gray-200 rounded w-3/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!profile) {
    return (
      <>
        <SimpleHeader />
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl max-w-md w-full p-8 border border-white/20 text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-red-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-10 w-10 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Profile Not Found</h2>
            <p className="text-gray-600 mb-6">Unable to load user profile information</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 font-medium"
            >
              Try Again
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SimpleHeader />
      <Toaster position="top-right" />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Profile Header */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 mb-8 border border-white/20">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Avatar Section */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-32 h-32 rounded-2xl bg-gradient-to-r from-blue-400 to-purple-500 p-1.5 shadow-2xl">
                    <img
                      src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg"
                      alt="User Avatar"
                      className="w-full h-full rounded-2xl object-cover border-4 border-white"
                    />
                  </div>
                  <div className={`absolute -bottom-2 -right-2 px-4 py-1.5 rounded-full text-sm font-bold shadow-lg ${roleColors[profile.role] || roleColors.faculty}`}>
                    <Shield className="h-3 w-3 inline mr-1" />
                    {profile.role?.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* User Info */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {profile.name}
                </h1>
                <p className="text-lg text-gray-600 mb-4">{profile.designation}</p>
                <div className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r ${departmentColors[profile.department] || departmentColors.default} text-white shadow-lg`}>
                  <Building className="h-4 w-4 mr-2" />
                  {profile.department}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200">
                  <Calendar className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-xl font-bold text-gray-800">{profile.experience || 0}</div>
                  <div className="text-xs text-gray-600">Years Exp</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border border-green-200">
                  <Users className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <div className="text-xl font-bold text-gray-800">{profile.currentAllocated || 0}/{profile.totalCapacity || 0}</div>
                  <div className="text-xs text-gray-600">Students</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Personal Information */}
            <div className="lg:col-span-2 space-y-8">
              {/* Basic Information Card */}
              <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 border border-white/20">
                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <User className="h-5 w-5 mr-2 text-blue-600" />
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-blue-100/50 rounded-2xl border border-blue-200/50">
                    <Mail className="h-5 w-5 text-blue-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold text-gray-800">{profile.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 bg-gradient-to-r from-green-50 to-green-100/50 rounded-2xl border border-green-200/50">
                    <Key className="h-5 w-5 text-green-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">Employee ID</p>
                      <p className="font-semibold text-gray-800">{profile.empID}</p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 bg-gradient-to-r from-purple-50 to-purple-100/50 rounded-2xl border border-purple-200/50">
                    <Briefcase className="h-5 w-5 text-purple-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">Designation</p>
                      <p className="font-semibold text-gray-800">{profile.designation}</p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 bg-gradient-to-r from-orange-50 to-orange-100/50 rounded-2xl border border-orange-200/50">
                    <Calendar className="h-5 w-5 text-orange-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">Experience</p>
                      <p className="font-semibold text-gray-800">{profile.experience} years</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Expertise & Languages */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Expertise */}
                <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 border border-white/20">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <Award className="h-5 w-5 mr-2 text-purple-600" />
                    Areas of Expertise
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.expertise && profile.expertise.length > 0 ? (
                      profile.expertise.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 rounded-xl text-sm font-medium border border-purple-200/50"
                        >
                          <BookOpen className="h-3 w-3 inline mr-1" />
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm">No expertise areas added</p>
                    )}
                  </div>
                </div>

                {/* Languages */}
                <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 border border-white/20">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <Languages className="h-5 w-5 mr-2 text-green-600" />
                    Languages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.language && profile.language.length > 0 ? (
                      profile.language.map((lang, index) => (
                        <span
                          key={index}
                          className="px-3 py-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 rounded-xl text-sm font-medium border border-green-200/50"
                        >
                          <Globe className="h-3 w-3 inline mr-1" />
                          {lang}
                        </span>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm">No languages added</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Additional Info & Actions */}
            <div className="space-y-8">
              {/* Capacity Information */}
              <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 border border-white/20">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                  Capacity Overview
                </h3>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-200">
                    <div className="text-2xl font-bold text-blue-600 mb-1">{profile.totalCapacity || 0}</div>
                    <div className="text-sm text-gray-600">Total Capacity</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200">
                    <div className="text-2xl font-bold text-green-600 mb-1">{profile.currentAllocated || 0}</div>
                    <div className="text-sm text-gray-600">Currently Allocated</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border border-purple-200">
                    <div className="text-2xl font-bold text-purple-600 mb-1">
                      {(profile.totalCapacity || 0) - (profile.currentAllocated || 0)}
                    </div>
                    <div className="text-sm text-gray-600">Available Slots</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}