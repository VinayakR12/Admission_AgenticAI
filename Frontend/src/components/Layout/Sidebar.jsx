// import { Link, useLocation } from "react-router-dom"
// import {
//   LayoutDashboard,
//   Users,
//   Brain,
//   Upload,
//   Settings,
// } from "lucide-react"

// const navigation = [
//   { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
//   { name: "Students", href: "/students", icon: Users },
//   { name: "Predictions", href: "/prediction", icon: Brain },
//   { name: "Upload Data", href: "/upload", icon: Upload },
//   { name: "Add Users", href: "/register", icon: Users },
 
// ]

// export function Sidebar() {
//   const location = useLocation()

//   return (
//     <div className="flex flex-col w-64 h-screen bg-white border-r border-blue-100 shadow-[4px_0_10px_rgba(59,130,246,0.05)]">
      
//       {/* --- Logo Section --- */}
//       <div className="flex items-center justify-start h-23 px-6 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 shadow-md">
//         <div className="flex items-center space-x-3">
//           <div className="bg-white p-2 rounded-xl shadow-sm">
//             <Brain className="h-7 w-7 text-blue-600" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-bold text-white tracking-wide">Agentic AI</h1>
//             <p className="text-ms font-semibold text-blue-100 font-light">DYPCET Kolhapur</p>
//           </div>
//         </div>
//       </div>

//       {/* --- Navigation --- */}
//       <nav className="flex-1 px-5 py-6 space-y-2">
//         {navigation.map((item) => {
//           const isActive = location.pathname === item.href
//           return (
//             <Link
//               key={item.name}
//               to={item.href}
//               className={`group flex items-center px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 ${
//                 isActive
//                   ? "bg-blue-600 text-white shadow-sm scale-[1.02]"
//                   : "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
//               }`}
//             >
//               <div
//                 className={`p-2 rounded-lg transition-all duration-300 ${
//                   isActive
//                     ? "bg-blue-500 text-white"
//                     : "text-blue-600 group-hover:bg-blue-100"
//                 }`}
//               >
//                 <item.icon className="h-5 w-5" />
//               </div>
//               <span className="ml-3">{item.name}</span>
//             </Link>
//           )
//         })}
//       </nav>

//       {/* --- Footer --- */}
//       <div className="px-5 py-5 border-t border-blue-100">
//         <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white text-xs py-2 rounded-lg text-center shadow-sm font-medium">
//           © {new Date().getFullYear()} Agentic AI
//         </div>
//       </div>
//     </div>
//   )
// }



// import { Link, useLocation } from "react-router-dom"
// import {
//   LayoutDashboard,
//   Users,
//   Brain,
//   Upload,
//   Settings,
//   UserPlus,
//   UserCheck,
//   Network,
//   GraduationCap,
//   BookOpen,
//   Sparkles,
//   ChevronDown,
//   ChevronRight
// } from "lucide-react"
// import { useState } from "react"

// const navigation = [
//   { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
//   { name: "Manage Users", href: "#", icon: Users, hasDropdown: true },
//   { name: "AI Allocation", href: "/allocation", icon: Sparkles },
//   { name: "Predictions", href: "/prediction", icon: Brain },
//   { name: "Upload Data", href: "/upload", icon: Upload },
// ]

// const userManagementOptions = [
//   { name: "Add Student", href: "/students", icon: GraduationCap },
//   { name: "Add Faculty", href: "/register", icon: UserCheck },
// ]

// export function Sidebar() {
//   const location = useLocation()
//   const [isUsersOpen, setIsUsersOpen] = useState(false)

//   return (
//     <div className="flex flex-col w-64 h-screen bg-white border-r border-blue-100 shadow-[4px_0_10px_rgba(59,130,246,0.05)]">
      
//       {/* --- Enhanced Logo Section --- */}
//       <div className="flex items-center justify-start h-24 px-6 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 shadow-lg relative overflow-hidden">
//         {/* Animated background elements */}
//         <div className="absolute inset-0 opacity-10">
//           <div className="absolute -top-4 -right-4 w-20 h-20 bg-white rounded-full"></div>
//           <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white rounded-full"></div>
//         </div>
        
//         <div className="flex items-center space-x-3 relative z-10">
//           <div className="bg-white/20 p-2.5 rounded-xl shadow-lg backdrop-blur-sm border border-white/20">
//             <Brain className="h-7 w-7 text-white" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-bold text-white tracking-tight">Agentic AI</h1>
//             <p className="text-xs font-medium text-blue-100 mt-0.5">DYPCET Kolhapur</p>
//           </div>
//         </div>
//       </div>

//       {/* --- Navigation --- */}
//       <nav className="flex-1 px-4 py-6 space-y-1">
//         {navigation.map((item) => {
//           const isActive = location.pathname === item.href
//           const isUsersActive = userManagementOptions.some(option => 
//             location.pathname === option.href
//           )

//           if (item.hasDropdown) {
//             return (
//               <div key={item.name} className="space-y-1">
//                 {/* Dropdown Trigger */}
//                 <button
//                   onClick={() => setIsUsersOpen(!isUsersOpen)}
//                   className={`group flex items-center justify-between w-full px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
//                     isUsersActive
//                       ? "bg-blue-100 text-blue-700 border border-blue-200"
//                       : "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
//                   }`}
//                 >
//                   <div className="flex items-center">
//                     <div
//                       className={`p-2 rounded-lg transition-all duration-300 ${
//                         isUsersActive
//                           ? "bg-blue-500 text-white"
//                           : "text-blue-600 group-hover:bg-blue-100"
//                       }`}
//                     >
//                       <item.icon className="h-5 w-5" />
//                     </div>
//                     <span className="ml-3 font-semibold">{item.name}</span>
//                   </div>
//                   <ChevronDown 
//                     className={`h-4 w-4 transition-transform duration-300 ${
//                       isUsersOpen ? "rotate-180" : ""
//                     } ${isUsersActive ? "text-blue-600" : "text-gray-400"}`} 
//                   />
//                 </button>

//                 {/* Dropdown Content */}
//                 <div className={`overflow-hidden transition-all duration-300 ${
//                   isUsersOpen ? "max-h-32 opacity-100" : "max-h-0 opacity-0"
//                 }`}>
//                   <div className="ml-4 pl-8 space-y-1 border-l-2 border-blue-200">
//                     {userManagementOptions.map((option) => {
//                       const isOptionActive = location.pathname === option.href
//                       return (
//                         <Link
//                           key={option.name}
//                           to={option.href}
//                           className={`group flex items-center px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
//                             isOptionActive
//                               ? "bg-blue-600 text-white shadow-sm scale-[1.02]"
//                               : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"
//                           }`}
//                         >
//                           <div
//                             className={`p-1.5 rounded-md transition-all duration-200 ${
//                               isOptionActive
//                                 ? "bg-blue-500 text-white"
//                                 : "text-blue-500 group-hover:bg-blue-100"
//                             }`}
//                           >
//                             <option.icon className="h-4 w-4" />
//                           </div>
//                           <span className="ml-2.5">{option.name}</span>
//                           {isOptionActive && (
//                             <ChevronRight className="h-3 w-3 ml-auto text-white" />
//                           )}
//                         </Link>
//                       )
//                     })}
//                   </div>
//                 </div>
//               </div>
//             )
//           }

//           return (
//             <Link
//               key={item.name}
//               to={item.href}
//               className={`group flex items-center px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
//                 isActive
//                   ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg scale-[1.02] shadow-blue-200"
//                   : "text-gray-700 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md"
//               }`}
//             >
//               <div
//                 className={`p-2 rounded-lg transition-all duration-300 ${
//                   isActive
//                     ? "bg-white/20 text-white"
//                     : "text-blue-600 group-hover:bg-blue-100 group-hover:scale-110"
//                 }`}
//               >
//                 <item.icon className="h-5 w-5" />
//               </div>
//               <span className="ml-3 font-semibold">{item.name}</span>
//               {isActive && (
//                 <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
//               )}
//             </Link>
//           )
//         })}
//       </nav>

//       {/* --- Enhanced Footer --- */}
//       <div className="px-4 py-5 border-t border-blue-100 bg-white/50">
//         <div className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white text-xs py-3 px-4 rounded-xl text-center shadow-lg font-semibold backdrop-blur-sm">
//           <div className="flex items-center justify-center space-x-2">
//             <Sparkles className="h-3 w-3" />
//             <span>AI Powered System</span>
//             <Sparkles className="h-3 w-3" />
//           </div>
//           <div className="mt-1 text-blue-100 text-xs font-normal">
//             © {new Date().getFullYear()} DYPCET
//           </div>
//         </div>
//       </div>

//       {/* --- System Status --- */}

//     </div>
//   )
// }



// import { Link, useLocation } from "react-router-dom"
// import {
//   LayoutDashboard,
//   Users,
//   Brain,
//   Upload,
//   UserPlus,
//   UserCheck,
//   GraduationCap,
//   Sparkles,
//   ChevronDown,
//   ChevronRight,
//   BookOpen,
//   Settings,
//   UserCog,
//   UsersRound
// } from "lucide-react"
// import { useState } from "react"

// const navigation = [
//   { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
//   { name: "Manage Students", href: "#", icon: GraduationCap, hasDropdown: true },
//   { name: "Manage Staff", href: "#", icon: UsersRound, hasDropdown: true },
//   { name: "AI Faculty Allocation", href: "/allotement", icon: Sparkles },
//   { name: "Predictions", href: "/prediction", icon: Brain },
// ]

// const studentManagementOptions = [
//   { name: "View Students", href: "/students", icon: Users },
//   { name: "Upload List", href: "/upload", icon: UserPlus },
//   { name: "Add Student", href: "/addStudent", icon: UserPlus },
// ]

// const staffManagementOptions = [
//   { name: "View Faculty", href: "/staffInfo", icon: UserCheck },
//   { name: "Add Faculty", href: "/register", icon: UserCog },
// ]

// export function Sidebar() {
//   const location = useLocation()
//   const [openDropdown, setOpenDropdown] = useState(null)

//   const toggleDropdown = (dropdownName) => {
//     setOpenDropdown(openDropdown === dropdownName ? null : dropdownName)
//   }

//   return (
//     <div className="flex flex-col w-64 h-screen bg-gradient-to-b from-slate-50 to-white border-r border-slate-200 shadow-[4px_0_25px_rgba(15,23,42,0.08)]">
      
//       {/* --- Enhanced Logo Section --- */}
//       <div className="flex items-center justify-start h-24 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 shadow-lg relative overflow-hidden">
//         {/* Animated background elements */}
//         <div className="absolute inset-0 opacity-10">
//           <div className="absolute -top-4 -right-4 w-24 h-24 bg-white rounded-full animate-pulse"></div>
//           <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white rounded-full"></div>
//         </div>
        
//         <div className="flex items-center space-x-3 relative z-10">
//           <div className="bg-white/20 p-2.5 rounded-xl shadow-lg backdrop-blur-sm border border-white/30">
//             <Sparkles className="h-7 w-7 text-white" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-bold text-white tracking-tight drop-shadow-sm">Agentic AI</h1>
//             <p className="text-xs font-medium text-blue-100 mt-0.5 tracking-wide">DYPCET Kolhapur</p>
//           </div>
//         </div>
//       </div>

//       {/* --- Navigation --- */}
//       <nav className="flex-1 px-3 py-6 space-y-1">
//         {navigation.map((item) => {
//           const isActive = location.pathname === item.href
//           const isStudentsActive = studentManagementOptions.some(option => 
//             location.pathname === option.href
//           )
//           const isStaffActive = staffManagementOptions.some(option => 
//             location.pathname === option.href
//           )

//           if (item.hasDropdown) {
//             const isStudents = item.name === "Manage Students"
//             const options = isStudents ? studentManagementOptions : staffManagementOptions
//             const isDropdownOpen = openDropdown === item.name
//             const isDropdownActive = isStudents ? isStudentsActive : isStaffActive

//             return (
//               <div key={item.name} className="space-y-1">
//                 {/* Dropdown Trigger */}
//                 <button
//                   onClick={() => toggleDropdown(item.name)}
//                   className={`group flex items-center justify-between w-full px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
//                     isDropdownActive
//                       ? "bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm"
//                       : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
//                   }`}
//                 >
//                   <div className="flex items-center">
//                     <div
//                       className={`p-1.5 rounded-lg transition-all duration-300 ${
//                         isDropdownActive
//                           ? "bg-indigo-500 text-white shadow-sm"
//                           : "text-indigo-600 group-hover:bg-indigo-100 group-hover:text-indigo-700"
//                       }`}
//                     >
//                       <item.icon className="h-4 w-4" />
//                     </div>
//                     <span className="ml-3 font-semibold text-sm">{item.name}</span>
//                   </div>
//                   <ChevronDown 
//                     className={`h-3 w-3 transition-transform duration-300 ${
//                       isDropdownOpen ? "rotate-180" : ""
//                     } ${isDropdownActive ? "text-indigo-600" : "text-slate-400"}`} 
//                   />
//                 </button>

//                 {/* Dropdown Content */}
//                 <div className={`overflow-hidden transition-all duration-300 ${
//                   isDropdownOpen ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
//                 }`}>
//                   <div className="ml-3 pl-7 space-y-0.5 border-l-2 border-slate-200">
//                     {options.map((option) => {
//                       const isOptionActive = location.pathname === option.href
//                       return (
//                         <Link
//                           key={option.name}
//                           to={option.href}
//                           className={`group flex items-center px-3 py-1.5 rounded-lg text-xs transition-all duration-200 ${
//                             isOptionActive
//                               ? "bg-indigo-600 text-white shadow-sm"
//                               : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
//                           }`}
//                         >
//                           <div
//                             className={`p-1 rounded-md transition-all duration-200 ${
//                               isOptionActive
//                                 ? "bg-white/20 text-white"
//                                 : "text-indigo-500 group-hover:bg-indigo-100"
//                             }`}
//                           >
//                             <option.icon className="h-3 w-3" />
//                           </div>
//                           <span className="ml-2.5 font-medium">{option.name}</span>
//                           {isOptionActive && (
//                             <ChevronRight className="h-2.5 w-2.5 ml-auto text-white" />
//                           )}
//                         </Link>
//                       )
//                     })}
//                   </div>
//                 </div>
//               </div>
//             )
//           }

//           return (
//             <Link
//               key={item.name}
//               to={item.href}
//               className={`group flex items-center px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
//                 isActive
//                   ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-200 scale-[1.02]"
//                   : "text-slate-700 hover:bg-slate-100 hover:text-slate-900 hover:shadow-md"
//               }`}
//             >
//               <div
//                 className={`p-1.5 rounded-lg transition-all duration-300 ${
//                   isActive
//                     ? "bg-white/20 text-white"
//                     : "text-indigo-600 group-hover:bg-indigo-100 group-hover:scale-110"
//                 }`}
//               >
//                 <item.icon className="h-4 w-4" />
//               </div>
//               <span className="ml-3 font-semibold text-sm">{item.name}</span>
//               {isActive && (
//                 <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></div>
//               )}
//             </Link>
//           )
//         })}
//       </nav>

//       {/* --- Enhanced Footer --- */}
//       {/* <div className="px-3 py-4 border-t border-slate-200 bg-white/60">
//         <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs py-2.5 px-3 rounded-xl text-center shadow-lg font-semibold">
//           <div className="flex items-center justify-center space-x-1.5">
//             <Sparkles className="h-3 w-3" />
//             <span>Intelligent Allocation System</span>
//           </div>
//           <div className="mt-1 text-indigo-100 text-xs font-normal">
//             © {new Date().getFullYear()} DYPCET Kolhapur
//           </div>
//         </div>
//       </div> */}
//     </div>
//   )
// }






import { Link, useLocation } from "react-router-dom"
import {
  LayoutDashboard,
  Users,
  Brain,
  Upload,
  UserPlus,
  UserCheck,
  GraduationCap,
  Sparkles,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Settings,Megaphone,
 Bot,
  UserCog,
  UsersRound
} from "lucide-react"
import { useState, useEffect } from "react"

// Navigation configuration for different roles
const AdminNavigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Manage Students", href: "#", icon: GraduationCap, hasDropdown: true },
  { name: "Manage Staff", href: "#", icon: UsersRound, hasDropdown: true },
  { name: "AI Faculty Allocation", href:"/allotement", icon: Sparkles },
  { name: "Predictions", href: "/prediction", icon: Brain },
  { name: "Notice", href: "/notice", icon: Megaphone },
]

const facultyNavigation = [
  { name: "Dashboard", href: "/userdashboard", icon: LayoutDashboard },
  { name: "Manage Students", href: "#", icon: GraduationCap, hasDropdown: true },
  { name: "Predictions", href: "/prediction", icon: Brain },
  { name: "Followup Meeting", href:"/followup", icon: UsersRound },
 { name: "AI Counsellor", href: "/ai-chatbot", icon: Bot }

]

const studentManagementOptions = {
  Admin: [
    { name: "View Students", href: "/students", icon: Users },
    { name: "Upload List", href: "/upload", icon: Upload },
    { name: "Add Student", href: "/addStudent", icon: UserPlus },
  ],
  faculty: [
    { name: "View Students", href: "/students", icon: Users },
  ]
}

const staffManagementOptions = {
  Admin: [
    { name: "View Faculty", href: "/staffInfo", icon: UserCheck },
    { name: "Add Faculty", href: "/register", icon: UserCog },
  ],
  faculty: [] // Empty array for faculty - they can't manage staff
}

export function Sidebar() {
  const location = useLocation()
  const [openDropdown, setOpenDropdown] = useState(null)
  const [userRole, setUserRole] = useState("Admin") // Default to Admin

  // Get user role from localStorage
  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      try {
        const user = JSON.parse(userData)
        setUserRole(user.role || "faculty")
      } catch (error) {
        console.error("Error parsing user data:", error)
        setUserRole("faculty")
      }
    }
  }, [])

  const toggleDropdown = (dropdownName) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName)
  }

  // Get navigation based on role
  const getNavigation = () => {
    return userRole === "Admin" ? AdminNavigation : facultyNavigation
  }

  // Get student management options based on role
  const getStudentManagementOptions = () => {
    return studentManagementOptions[userRole] || studentManagementOptions.faculty
  }

  // Get staff management options based on role
  const getStaffManagementOptions = () => {
    return staffManagementOptions[userRole] || []
  }

  const navigation = getNavigation()

  return (
    <div className="flex flex-col w-64 min-h-screen bg-gradient-to-b from-slate-50 to-white border-r border-slate-200 shadow-[4px_0_25px_rgba(15,23,42,0.08)]">
      
      {/* --- Enhanced Logo Section --- */}
      <div className="flex items-center justify-start h-24 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 shadow-lg relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-white rounded-full animate-pulse"></div>
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white rounded-full"></div>
        </div>
        
        <div className="flex items-center space-x-3 relative z-10">
          <div className="bg-white/20 p-2.5 rounded-xl shadow-lg backdrop-blur-sm border border-white/30">
            <Sparkles className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight drop-shadow-sm">Agentic AI</h1>
            <p className="text-xs font-medium text-blue-100 mt-0.5 tracking-wide">
              {userRole === "Admin" ? "Admin Panel" : "Faculty Panel"}
            </p>
          </div>
        </div>
      </div>

      {/* --- Role Badge --- */}
      <div className="px-3 py-2 border-b border-slate-200 bg-slate-50/50">
        <div className={`inline-flex  items-center px-4 py-1 rounded-full text-xs font-semibold justify-end ${
          userRole === "Admin" 
            ? "bg-blue-900 text-blue-100 border border-blue-300" 
            : "bg-purple-800 text-yellow-100 border border-purple-400"
        }`}>
          <div className={`w-2 h-2 rounded-full mr-2 ${
            userRole === "Admin" ? "bg-yellow-300" : "bg-green-300"
          }`}></div>
          {userRole === "Admin" ? "Administrator" : "Faculty"}
        </div>
      </div>

      {/* --- Navigation --- */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href
          
          // Check if any dropdown options are active
          const isStudentsActive = getStudentManagementOptions().some(option => 
            location.pathname === option.href
          )
          const isStaffActive = getStaffManagementOptions().some(option => 
            location.pathname === option.href
          )

          if (item.hasDropdown) {
            const isStudents = item.name === "Manage Students"
            const isStaff = item.name === "Manage Staff"
            
            // Skip staff management for faculty
            if (userRole === "faculty" && isStaff) {
              return null
            }

            const options = isStudents ? getStudentManagementOptions() : getStaffManagementOptions()
            const isDropdownOpen = openDropdown === item.name
            const isDropdownActive = isStudents ? isStudentsActive : isStaffActive

            return (
              <div key={item.name} className="space-y-1">
                {/* Dropdown Trigger */}
                <button
                  onClick={() => toggleDropdown(item.name)}
                  className={`group flex items-center justify-between w-full px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                    isDropdownActive
                      ? "bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`p-1.5 rounded-lg transition-all duration-300 ${
                        isDropdownActive
                          ? "bg-indigo-500 text-white shadow-sm"
                          : "text-indigo-600 group-hover:bg-indigo-100 group-hover:text-indigo-700"
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                    </div>
                    <span className="ml-3 font-semibold text-sm">{item.name}</span>
                  </div>
                  <ChevronDown 
                    className={`h-3 w-3 transition-transform duration-300 ${
                      isDropdownOpen ? "rotate-180" : ""
                    } ${isDropdownActive ? "text-indigo-600" : "text-slate-400"}`} 
                  />
                </button>

                {/* Dropdown Content */}
                {options.length > 0 && (
                  <div className={`overflow-hidden transition-all duration-300 ${
                    isDropdownOpen ? "max-h-32 opacity-100" : "max-h-0 opacity-0"
                  }`}>
                    <div className="ml-3 pl-7 space-y-0.5 border-l-2 border-slate-200">
                      {options.map((option) => {
                        const isOptionActive = location.pathname === option.href
                        return (
                          <Link
                            key={option.name}
                            to={option.href}
                            className={`group flex items-center px-3 py-1.5 rounded-lg text-xs transition-all duration-200 ${
                              isOptionActive
                                ? "bg-indigo-600 text-white shadow-sm"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                            }`}
                          >
                            <div
                              className={`p-1 rounded-md transition-all duration-200 ${
                                isOptionActive
                                  ? "bg-white/20 text-white"
                                  : "text-indigo-500 group-hover:bg-indigo-100"
                              }`}
                            >
                              <option.icon className="h-3 w-3" />
                            </div>
                            <span className="ml-2.5 font-medium">{option.name}</span>
                            {isOptionActive && (
                              <ChevronRight className="h-2.5 w-2.5 ml-auto text-white" />
                            )}
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          }

          return (
            <Link
              key={item.name}
              to={item.href}
              className={`group flex items-center px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-200 scale-[1.02]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900 hover:shadow-md"
              }`}
            >
              <div
                className={`p-1.5 rounded-lg transition-all duration-300 ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "text-indigo-600 group-hover:bg-indigo-100 group-hover:scale-110"
                }`}
              >
                <item.icon className="h-4 w-4" />
              </div>
              <span className="ml-3 font-semibold text-sm">{item.name}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></div>
              )}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}