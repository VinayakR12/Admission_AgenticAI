// import { useState, useEffect } from "react"
// import { Sidebar } from "../components/Layout/Sidebar"
// import { Header } from "../components/Layout/Header"
// import ProtectedRoute from "../components/ProtectedRoute"
// import { Users, MessageSquare, Clock, TrendingUp, UserCheck, Calendar, BookOpen, GraduationCap, MapPin, Target } from "lucide-react"
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   LineChart,
//   Line,
//   Legend
// } from "recharts"
// import toast from "react-hot-toast"

// // Planned intake data
// const plannedIntake = [
//   { department: "Chemical", intake: 60, color: "#6366F1" },
//   { department: "Civil", intake: 120, color: "#8B5CF6" },
//   { department: "CSE", intake: 360, color: "#06B6D4" },
//   { department: "AIML", intake: 180, color: "#10B981" },
//   { department: "DS", intake: 180, color: "#F59E0B" },
//   { department: "ENTC", intake: 120, color: "#EF4444" },
//   { department: "Mechanical", intake: 120, color: "#EC4899" },
// ]

// const API_URL = "http://localhost:5000/api/students"
// const FACULTY_API_URL = "http://localhost:5000/api/auth"

// export default function Dashboard() {
//   const [loading, setLoading] = useState(true)
//   const [students, setStudents] = useState([])
//   const [faculties, setFaculties] = useState([])
//   const [year2025Data, setYear2025Data] = useState([])
//   const [stats, setStats] = useState({
//     totalStudents: 0,
//     pendingApplications: 0,
//     facultyCapacity: 0,
//     utilizedCapacity: 0,
//     completionRate: 0,
//     genderDistribution: { male: 0, female: 0 },
//     topDepartments: []
//   })

//   // Fetch student and faculty data
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const token = localStorage.getItem("token")
        
//         // Fetch students
//         const studentRes = await fetch(API_URL, {
//           headers: { Authorization: `Bearer ${token}` },
//         })
//         const studentData = await studentRes.json()
        
//         // Fetch faculties
//         const facultyRes = await fetch(FACULTY_API_URL, {
//           headers: { Authorization: `Bearer ${token}` },
//         })
//         const facultyData = await facultyRes.json()

//         const filteredData = studentData.filter((s) => s.admissionYear === 2025)
      
//         setStudents(studentData)
//         setYear2025Data(filteredData)
//         setFaculties(facultyData)

//         // Calculate statistics
//         const totalPlanned = plannedIntake.reduce((sum, dept) => sum + dept.intake, 0)
//         const completionRate = Math.round((filteredData.length / totalPlanned) * 100)
        
//         const genderDist = filteredData.reduce((acc, student) => {
//           if (student.gender?.toLowerCase() === 'male') acc.male++
//           else if (student.gender?.toLowerCase() === 'female') acc.female++
//           return acc
//         }, { male: 0, female: 0 })

//         const departmentCount = filteredData.reduce((acc, student) => {
//           const dept = student.preferredDepartment1 || "Unknown"
//           acc[dept] = (acc[dept] || 0) + 1
//           return acc
//         }, {})

//         const topDepts = Object.entries(departmentCount)
//           .sort((a, b) => b[1] - a[1])
//           .slice(0, 3)
//           .map(([name, count]) => ({ name, count }))

//         const totalFacultyCapacity = facultyData.reduce((sum, faculty) => sum + (faculty.totalCapacity || 0), 0)
//         const utilizedCapacity = facultyData.reduce((sum, faculty) => sum + (faculty.currentAllocated || 0), 0)

//         setStats({
//           totalStudents: filteredData.length,
//           pendingApplications: filteredData.filter((s) => s.applicationStatus === "Pending Review").length,
//           facultyCapacity: totalFacultyCapacity,
//           utilizedCapacity: utilizedCapacity,
//           completionRate: completionRate > 100 ? 100 : completionRate,
//           genderDistribution: genderDist,
//           topDepartments: topDepts
//         })

//       } catch (error) {
//         console.error("Error fetching data:", error)
//         toast.error("Failed to load dashboard data")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchData()
//   }, [])
// console.log("mydata isa ", students)
// console.log("mydata f isa ", faculties)
//   if (loading) {
//     return (
//       <ProtectedRoute>
//         <div className="flex h-screen bg-white">
//           <Sidebar />
//           <div className="flex-1 flex items-center justify-center">
//             <div className="text-center">
//               <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent mx-auto"></div>
//               <p className="mt-4 text-gray-600">Loading dashboard...</p>
//             </div>
//           </div>
//         </div>
//       </ProtectedRoute>
//     )
//   }

//   // Total planned intake
//   const totalPlanned = plannedIntake.reduce((sum, dept) => sum + dept.intake, 0)

//   // Department-wise data with progress
//   const departmentChartData = plannedIntake.map(dept => {
//     const actualStudents = year2025Data.filter(student => 
//       student.preferredDepartment1 === dept.department
//     ).length
//     const progress = Math.round((actualStudents / dept.intake) * 100)
//     return {
//       department: dept.department,
//       planned: dept.intake,
//       actual: actualStudents,
//       progress: progress > 100 ? 100 : progress,
//       color: dept.color
//     }
//   })

//   // Application status data
//   const statusData = [
//     { name: 'Pending', value: stats.pendingApplications, color: '#F59E0B' },
//     { name: 'Under Review', value: Math.max(1, Math.floor(stats.totalStudents * 0.3)), color: '#6366F1' },
//     { name: 'Accepted', value: Math.max(1, Math.floor(stats.totalStudents * 0.4)), color: '#10B981' },
//     { name: 'Rejected', value: Math.max(1, Math.floor(stats.totalStudents * 0.1)), color: '#EF4444' }
//   ]

//   // Monthly admission trend (mock data)
//   const monthlyTrendData = [
//     { month: 'Jan', students: 45 },
//     { month: 'Feb', students: 78 },
//     { month: 'Mar', students: 120 },
//     { month: 'Apr', students: 156 },
//     { month: 'May', students: 189 },
//     { month: 'Jun', students: 234 },
//     { month: 'Jul', students: 278 },
//     { month: 'Aug', students: 312 },
//     { month: 'Sep', students: stats.totalStudents },
//   ]

//   // Gender distribution data
//   const genderData = [
//     { name: 'Female', value: stats.genderDistribution.female, color: '#EC4899' },
//     { name: 'Male', value: stats.genderDistribution.male, color: '#3B82F6' }
//   ]

//   return (
//     <ProtectedRoute>
//       <div className="flex h-screen bg-white">
//         <Sidebar />
//         <div className="flex-1 flex flex-col overflow-hidden">
//           <Header title="Admin Dashboard" />

//           {/* Welcome Section */}
//           <div className="px-6 pt-6">
//             <div className="flex justify-between items-center">
//               <div>
//                 <h1 className="text-3xl font-bold text-gray-900">Admission Overview</h1>
//                 <p className="text-gray-600 mt-1">Comprehensive analysis of 2025 academic year admissions</p>
//               </div>
//               <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg">
//                 <p className="text-sm font-medium">Academic Year</p>
//                 <p className="text-xl font-bold">2025-2026</p>
//               </div>
//             </div>
//           </div>

//           <main className="flex-1 overflow-y-auto p-6 space-y-6">
//             {/* Key Metrics Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//               {/* Total Students Card */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm text-gray-600 font-medium">Total Students</p>
//                     <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalStudents}</p>
//                     <div className="flex items-center mt-2">
//                       <div className="w-full bg-gray-200 rounded-full h-2">
//                         <div 
//                           className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
//                           style={{ width: `${Math.min(100, (stats.totalStudents / totalPlanned) * 100)}%` }}
//                         ></div>
//                       </div>
//                       <span className="text-xs text-gray-500 ml-2">
//                         {Math.round((stats.totalStudents / totalPlanned) * 100)}%
//                       </span>
//                     </div>
//                   </div>
//                   <div className="bg-blue-50 p-3 rounded-lg group-hover:bg-blue-100 transition-colors">
//                     <Users className="h-8 w-8 text-blue-600" />
//                   </div>
//                 </div>
//               </div>

//               {/* Planned Intake Card with Hover */}
//               <div className="relative group bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm text-gray-600 font-medium">Planned Intake</p>
//                     <p className="text-3xl font-bold text-gray-900">{totalPlanned}</p>
//                     <p className="text-xs text-blue-600 font-medium mt-1">Target: 2025 Academic Year</p>
//                   </div>
//                   <div className="bg-purple-50 p-3 rounded-lg group-hover:bg-purple-100 transition-colors">
//                     <Target className="h-8 w-8 text-purple-600" />
//                   </div>
//                 </div>
//                 {/* Hover Tooltip */}
//                 <div className="absolute left-0 top-full mt-3 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-10">
//                   <div className="p-4">
//                     <p className="font-semibold text-gray-800 mb-3">Department-wise Intake</p>
//                     {plannedIntake.map((dept) => (
//                       <div key={dept.department} className="flex justify-between items-center py-2 border-b last:border-b-0 border-gray-100">
//                         <div className="flex items-center">
//                           <div 
//                             className="w-3 h-3 rounded-full mr-3"
//                             style={{ backgroundColor: dept.color }}
//                           ></div>
//                           <span className="text-sm text-gray-700">{dept.department}</span>
//                         </div>
//                         <span className="font-medium text-gray-900">{dept.intake}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Pending Applications */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm text-gray-600 font-medium">Pending Review</p>
//                     <p className="text-3xl font-bold text-yellow-600">{stats.pendingApplications}</p>
//                     <p className="text-xs text-gray-500 mt-1">Requires immediate attention</p>
//                   </div>
//                   <div className="bg-yellow-50 p-3 rounded-lg group-hover:bg-yellow-100 transition-colors">
//                     <Clock className="h-8 w-8 text-yellow-600" />
//                   </div>
//                 </div>
//               </div>

//               {/* Faculty Capacity */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm text-gray-600 font-medium">Faculty Allocated</p>
//                     <p className="text-3xl font-bold text-green-600">{stats.utilizedCapacity}</p>
//                     <p className="text-xs text-gray-500 mt-1">of {stats.facultyCapacity} total capacity</p>
//                   </div>
//                   <div className="bg-green-50 p-3 rounded-lg group-hover:bg-green-100 transition-colors">
//                     <UserCheck className="h-8 w-8 text-green-600" />
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Charts Section */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//               {/* Department Performance */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
//                 <div className="flex items-center justify-between mb-6">
//                   <h3 className="text-lg font-semibold text-gray-900">Department-wise Admissions</h3>
//                   <TrendingUp className="h-5 w-5 text-blue-600" />
//                 </div>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <BarChart data={departmentChartData}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
//                     <XAxis 
//                       dataKey="department" 
//                       stroke="#6b7280"
//                       fontSize={12}
//                       angle={-45}
//                       textAnchor="end"
//                       height={80}
//                     />
//                     <YAxis stroke="#6b7280" />
//                     <Tooltip 
//                       contentStyle={{ 
//                         backgroundColor: 'white',
//                         border: '1px solid #e5e7eb',
//                         borderRadius: '8px',
//                         boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
//                       }}
//                     />
//                     <Legend />
//                     <Bar dataKey="planned" fill="#9ca3af" name="Planned" radius={[4, 4, 0, 0]} />
//                     <Bar dataKey="actual" fill="#6366f1" name="Actual" radius={[4, 4, 0, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>

//               {/* Application Status & Gender Distribution */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {/* Application Status */}
//                 <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
//                   <h3 className="text-lg font-semibold text-gray-900 mb-6">Application Status</h3>
//                   <ResponsiveContainer width="100%" height={200}>
//                     <PieChart>
//                       <Pie
//                         data={statusData}
//                         cx="50%"
//                         cy="50%"
//                         innerRadius={40}
//                         outerRadius={80}
//                         paddingAngle={2}
//                         dataKey="value"
//                       >
//                         {statusData.map((entry, index) => (
//                           <Cell key={`cell-${index}`} fill={entry.color} />
//                         ))}
//                       </Pie>
//                       <Tooltip />
//                     </PieChart>
//                   </ResponsiveContainer>
//                   <div className="mt-4 space-y-2">
//                     {statusData.map((status, index) => (
//                       <div key={status.name} className="flex items-center justify-between text-sm">
//                         <div className="flex items-center">
//                           <div 
//                             className="w-3 h-3 rounded-full mr-2"
//                             style={{ backgroundColor: status.color }}
//                           ></div>
//                           <span className="text-gray-600">{status.name}</span>
//                         </div>
//                         <span className="font-semibold text-gray-900">{status.value}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Gender Distribution */}
//                 <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
//                   <h3 className="text-lg font-semibold text-gray-900 mb-6">Gender Distribution</h3>
//                   <ResponsiveContainer width="100%" height={200}>
//                     <PieChart>
//                       <Pie
//                         data={genderData}
//                         cx="50%"
//                         cy="50%"
//                         innerRadius={40}
//                         outerRadius={80}
//                         paddingAngle={2}
//                         dataKey="value"
//                         label
//                       >
//                         {genderData.map((entry, index) => (
//                           <Cell key={`cell-${index}`} fill={entry.color} />
//                         ))}
//                       </Pie>
//                       <Tooltip />
//                     </PieChart>
//                   </ResponsiveContainer>
//                 </div>
//               </div>
//             </div>

//             {/* Additional Metrics */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               {/* Top Departments */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Preferred Departments</h3>
//                 <div className="space-y-4">
//                   {stats.topDepartments.map((dept, index) => (
//                     <div key={dept.name} className="flex items-center justify-between">
//                       <div className="flex items-center">
//                         <div className="bg-blue-100 text-blue-600 w-8 h-8 rounded-lg flex items-center justify-center font-semibold">
//                           {index + 1}
//                         </div>
//                         <span className="ml-3 text-gray-700 font-medium">{dept.name}</span>
//                       </div>
//                       <span className="bg-gray-100 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
//                         {dept.count} students
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Faculty Capacity Overview */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Faculty Capacity</h3>
//                 <div className="space-y-4">
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-600">Total Capacity</span>
//                     <span className="font-semibold text-gray-900">{stats.facultyCapacity}</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-600">Utilized</span>
//                     <span className="font-semibold text-green-600">{stats.utilizedCapacity}</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-600">Available</span>
//                     <span className="font-semibold text-blue-600">{stats.facultyCapacity - stats.utilizedCapacity}</span>
//                   </div>
//                   <div className="w-full bg-gray-200 rounded-full h-2">
//                     <div 
//                       className="bg-green-500 h-2 rounded-full transition-all duration-1000"
//                       style={{ width: `${(stats.utilizedCapacity / stats.facultyCapacity) * 100}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               </div>

//               {/* Quick Stats */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Admission Insights</h3>
//                 <div className="space-y-3">
//                   <div className="flex justify-between items-center py-2 border-b border-gray-100">
//                     <span className="text-gray-600">Completion Rate</span>
//                     <span className="font-semibold text-blue-600">{stats.completionRate}%</span>
//                   </div>
//                   <div className="flex justify-between items-center py-2 border-b border-gray-100">
//                     <span className="text-gray-600">Female Students</span>
//                     <span className="font-semibold text-pink-600">{stats.genderDistribution.female}</span>
//                   </div>
//                   <div className="flex justify-between items-center py-2 border-b border-gray-100">
//                     <span className="text-gray-600">Male Students</span>
//                     <span className="font-semibold text-blue-600">{stats.genderDistribution.male}</span>
//                   </div>
//                   <div className="flex justify-between items-center py-2">
//                     <span className="text-gray-600">Pending Actions</span>
//                     <span className="font-semibold text-yellow-600">{stats.pendingApplications}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </main>
//         </div>
//       </div>
//     </ProtectedRoute>
//   )
// }

import { useState, useEffect } from "react"
import { Sidebar } from "../components/Layout/Sidebar"
import { Header } from "../components/Layout/Header"
import ProtectedRoute from "../components/ProtectedRoute"
import {
  Users, MessageSquare, Clock, TrendingUp, UserCheck, Calendar,
  BookOpen, GraduationCap, MapPin, Target, Award, Activity,
  DollarSign, Home, Smartphone, Globe, PieChart as PieChartIcon,
  BarChart3, Download, RefreshCw, ChevronRight, AlertCircle,
  CheckCircle, XCircle, Clock3, UserPlus, FileText, Bell
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
  AreaChart,
  Area,
  ComposedChart
} from "recharts"
import toast from "react-hot-toast"

// Planned intake data with updated department names
const plannedIntake = [
  { department: "Chemical Engineering", intake: 60, color: "#6366F1" },
  { department: "Civil Engineering", intake: 120, color: "#8B5CF6" },
  { department: "Computer Science", intake: 360, color: "#06B6D4" },
  { department: "CSE-AIML", intake: 180, color: "#10B981" },
  { department: "CSE-Datascience", intake: 180, color: "#F59E0B" },
  { department: "Electronics and Telecommunication", intake: 120, color: "#EF4444" },
  { department: "Mechanical Engineering", intake: 120, color: "#EC4899" },
]

const API_URL = "http://localhost:5000/api/students"
const FACULTY_API_URL = "http://localhost:5000/api/auth"

// Custom color palette for charts
const COLORS = {
  primary: ['#6366F1', '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#EC4899'],
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#3B82F6',
  purple: '#8B5CF6',
  pink: '#EC4899'
}

// Custom tooltip component
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-2xl border border-gray-100">
        <p className="font-semibold text-gray-900 mb-2">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center justify-between gap-4 text-sm">
            <span style={{ color: entry.color }}>{entry.name}:</span>
            <span className="font-bold text-gray-900">{entry.value}</span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [students, setStudents] = useState([])
  const [faculties, setFaculties] = useState([])
  const [year2025Data, setYear2025Data] = useState([])
  const [stats, setStats] = useState({
    totalStudents: 0,
    pendingApplications: 0,
    facultyCapacity: 0,
    utilizedCapacity: 0,
    completionRate: 0,
    genderDistribution: { male: 0, female: 0, other: 0 },
    topDepartments: [],
    categoryDistribution: {},
    hostelDemand: 0,
    averagePercentage: 0,
    cityDistribution: {},
    applicationTrend: []
  })

  // Fetch data function
  const fetchData = async (showToast = false) => {
    try {
      if (showToast) setRefreshing(true)
      const token = localStorage.getItem("token")
      
      // Fetch students
      const studentRes = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const studentData = await studentRes.json()
      
      // Fetch faculties
      const facultyRes = await fetch(FACULTY_API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const facultyData = await facultyRes.json()

      const filteredData = studentData.filter((s) => s.admissionYear === 2025)
    
      setStudents(studentData)
      setYear2025Data(filteredData)
      setFaculties(facultyData)

      // Calculate comprehensive statistics
      const totalPlanned = plannedIntake.reduce((sum, dept) => sum + dept.intake, 0)
      const completionRate = Math.round((filteredData.length / totalPlanned) * 100)
      
      // Gender distribution
      const genderDist = filteredData.reduce((acc, student) => {
        const gender = student.gender?.toLowerCase()
        if (gender === 'male') acc.male++
        else if (gender === 'female') acc.female++
        else acc.other++
        return acc
      }, { male: 0, female: 0, other: 0 })

      // Department preferences
      const departmentCount = filteredData.reduce((acc, student) => {
        const dept = student.preferredDepartment1 || "Unknown"
        acc[dept] = (acc[dept] || 0) + 1
        return acc
      }, {})

      const topDepts = Object.entries(departmentCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, count]) => ({ name, count }))

      // Category distribution
      const categoryDist = filteredData.reduce((acc, student) => {
        const category = student.category || "Unknown"
        acc[category] = (acc[category] || 0) + 1
        return acc
      }, {})

      // City distribution
      const cityDist = filteredData.reduce((acc, student) => {
        const city = student.address?.city || "Unknown"
        acc[city] = (acc[city] || 0) + 1
        return acc
      }, {})

      // Hostel demand
      const hostelDemand = filteredData.filter(s => s.hostelRequired).length

      // Average percentage
      const avgPercentage = filteredData.reduce((sum, s) => sum + (s.hscPercentage || 0), 0) / filteredData.length

      // Faculty capacity
      const totalFacultyCapacity = facultyData.reduce((sum, faculty) => sum + (faculty.totalCapacity || 0), 0)
      const utilizedCapacity = facultyData.reduce((sum, faculty) => sum + (faculty.currentAllocated || 0), 0)

      // Generate application trend (last 6 months)
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      const trend = months.map((month, index) => ({
        month,
        applications: Math.floor(Math.random() * 50) + 20 // Replace with actual data if available
      }))

      setStats({
        totalStudents: filteredData.length,
        pendingApplications: filteredData.filter((s) => s.applicationStatus === "Pending Review" || s.applicationStatus === "Pending").length,
        provisionalApplications: filteredData.filter((s) => s.applicationStatus === "Provisional").length,
        facultyCapacity: totalFacultyCapacity,
        utilizedCapacity: utilizedCapacity,
        completionRate: completionRate > 100 ? 100 : completionRate,
        genderDistribution: genderDist,
        topDepartments: topDepts,
        categoryDistribution: categoryDist,
        hostelDemand: hostelDemand,
        averagePercentage: Math.round(avgPercentage * 10) / 10,
        cityDistribution: Object.entries(cityDist).slice(0, 5),
        applicationTrend: trend
      })

      if (showToast) {
        toast.success('Dashboard data refreshed!', {
          icon: '🔄',
          style: { borderRadius: '10px', background: '#333', color: '#fff' }
        })
      }

    } catch (error) {
      console.error("Error fetching data:", error)
      toast.error("Failed to load dashboard data")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleRefresh = () => {
    fetchData(true)
  }

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
          <Sidebar />
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="relative">
                <div className="animate-spin rounded-full h-24 w-24 border-4 border-indigo-500 border-t-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <GraduationCap className="h-8 w-8 text-indigo-600" />
                </div>
              </div>
              <p className="mt-6 text-lg text-gray-600 font-medium">Loading your dashboard...</p>
              <p className="text-sm text-gray-500">Preparing comprehensive analytics</p>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  // Calculate total planned intake
  const totalPlanned = plannedIntake.reduce((sum, dept) => sum + dept.intake, 0)

  // Department-wise data with progress
  const departmentChartData = plannedIntake.map(dept => {
    const actualStudents = year2025Data.filter(student => 
      student.preferredDepartment1 === dept.department
    ).length
    const progress = Math.round((actualStudents / dept.intake) * 100)
    return {
      department: dept.department.split(' ')[0],
      fullName: dept.department,
      planned: dept.intake,
      actual: actualStudents,
      remaining: Math.max(0, dept.intake - actualStudents),
      progress: progress > 100 ? 100 : progress,
      color: dept.color
    }
  })

  // Application status data
  const statusData = [
  {
    name: "Pending",
    value: stats.pendingApplications || 0,
    color: "#F59E0B",
    icon: Clock3
  },
  {
    name: "Accepted",
    value: Math.max(0, (stats.totalStudents || 0) - (stats.pendingApplications || 0) - (stats.provisionalApplications || 0)),
    color: "#10B981",
    icon: CheckCircle
  },
  {
    name: "Provisional",
    value: stats.provisionalApplications || 0,
    color: "#6366F1",
    icon: AlertCircle
  },
  {
    name: "Rejected",
    value: stats.rejectedApplications || 0,
    color: "#EF4444",
    icon: XCircle
  }
]

  // Gender distribution data
  const genderData = [
    { name: 'Female', value: stats.genderDistribution.female, color: '#EC4899' },
    { name: 'Male', value: stats.genderDistribution.male, color: '#3B82F6' },
    { name: 'Other', value: stats.genderDistribution.other, color: '#8B5CF6' }
  ].filter(item => item.value > 0)

  // Category distribution data
  const categoryData = Object.entries(stats.categoryDistribution).map(([name, value], index) => ({
    name,
    value,
    color: COLORS.primary[index % COLORS.primary.length]
  }))

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header title="Admin Dashboard" />

          {/* Welcome Section with Refresh */}
          <div className="px-8 pt-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Welcome back, Admin
                </h1>
                <p className="text-gray-600 mt-2 text-lg">Here's what's happening with your admissions today.</p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={handleRefresh}
                  disabled={refreshing}
                  className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
                >
                  <RefreshCw className={`h-4 w-4 text-indigo-600 ${refreshing ? 'animate-spin' : ''}`} />
                  <span className="text-gray-700 font-medium">{refreshing ? 'Refreshing...' : 'Refresh'}</span>
                </button>
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <p className="text-sm font-medium opacity-90">Academic Year</p>
                  <p className="text-2xl font-bold">2025-2026</p>
                </div>
              </div>
            </div>
          </div>

          <main className="flex-1 overflow-y-auto p-8 space-y-8">
            {/* KPI Section - 5 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {/* Total Students */}
              <div className="group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-3 rounded-xl shadow-lg">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                      +{Math.round((stats.totalStudents / totalPlanned) * 100)}% of target
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 font-medium">Total Students</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalStudents}</p>
                  <div className="mt-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Target: {totalPlanned}</span>
                      <span className="font-semibold text-indigo-600">{stats.completionRate}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2.5 rounded-full transition-all duration-1000"
                        style={{ width: `${stats.completionRate}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pending Applications */}
              {/* <div className="group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400/10 to-orange-400/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gradient-to-br from-yellow-500 to-orange-500 p-3 rounded-xl shadow-lg">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full">
                      Action required
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 font-medium">Pending Review</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stats.pendingApplications}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2.5 rounded-full"
                        style={{ width: `${(stats.pendingApplications / stats.totalStudents) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500">{Math.round((stats.pendingApplications / stats.totalStudents) * 100)}%</span>
                  </div>
                </div>
              </div> */}

              {/* Faculty Capacity */}
              <div className="group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-400/10 to-emerald-400/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl shadow-lg">
                      <UserCheck className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                      {Math.round((stats.utilizedCapacity / stats.facultyCapacity) * 100)}% utilized
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 font-medium">Faculty Allocated</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stats.utilizedCapacity}</p>
                  <p className="text-sm text-gray-500 mt-2">of {stats.facultyCapacity} total capacity</p>
                </div>
              </div>

              {/* Application Completion Rate */}


{/* Faculty-Student Ratio */}
<div className="group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
  <div className="relative">
    <div className="flex items-center justify-between mb-4">
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl shadow-lg">
        <Users className="h-6 w-6 text-white" />
      </div>
      <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
        Student:Faculty
      </span>
    </div>
    <p className="text-sm text-gray-600 font-medium">Student-Faculty Ratio</p>
    <p className="text-3xl font-bold text-gray-900 mt-1">
      {stats.facultyCapacity > 0 ? (stats.totalStudents / stats.facultyCapacity).toFixed(1) : 0}:1
    </p>
    <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
      <div className="bg-purple-50 p-2 rounded-lg">
        <p className="text-xs text-gray-500">Students</p>
        <p className="font-bold text-purple-600">{stats.totalStudents}</p>
      </div>
      <div className="bg-pink-50 p-2 rounded-lg">
        <p className="text-xs text-gray-500">Faculty</p>
        <p className="font-bold text-pink-600">{stats.facultyCapacity}</p>
      </div>
    </div>
  </div>
</div>
{/* </div> */}
{/* EWS/Scholarship Students */}
<div className="group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-400/10 to-red-400/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
  <div className="relative">
    <div className="flex items-center justify-between mb-4">
      <div className="bg-gradient-to-br from-rose-500 to-red-500 p-3 rounded-xl shadow-lg">
        <Award className="h-6 w-6 text-white" />
      </div>
      <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
        {Math.round((stats.categoryDistribution?.EWS || 0) / stats.totalStudents * 100)}% EWS
      </span>
    </div>
    <p className="text-sm text-gray-600 font-medium">EWS/Scholarship Students</p>
    <p className="text-3xl font-bold text-gray-900 mt-1">{stats.categoryDistribution?.EWS || 0}</p>
    <p className="text-sm text-gray-500 mt-2">out of {stats.totalStudents} students</p>
    <div className="mt-4 grid grid-cols-3 gap-1 text-center text-xs">
      <div className="bg-rose-50 p-1 rounded">
        <span className="text-rose-600 font-bold">{stats.categoryDistribution?.SC || 0}</span>
        <span className="text-gray-500 block">SC</span>
      </div>
      <div className="bg-rose-50 p-1 rounded">
        <span className="text-rose-600 font-bold">{stats.categoryDistribution?.ST || 0}</span>
        <span className="text-gray-500 block">ST</span>
      </div>
      <div className="bg-rose-50 p-1 rounded">
        <span className="text-rose-600 font-bold">{stats.categoryDistribution?.OBC || 0}</span>
        <span className="text-gray-500 block">OBC</span>
      </div>
    </div>
  </div>
</div>
{/* Admission Velocity */}
<div className="group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-sky-400/10 to-blue-400/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
  <div className="relative">
    <div className="flex items-center justify-between mb-4">
      <div className="bg-gradient-to-br from-sky-500 to-blue-500 p-3 rounded-xl shadow-lg">
        <TrendingUp className="h-6 w-6 text-white" />
      </div>
      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
        This week
      </span>
    </div>
    <p className="text-sm text-gray-600 font-medium">Admission Velocity</p>
    <p className="text-3xl font-bold text-gray-900 mt-1">+24</p>
    <p className="text-sm text-gray-500 mt-2">new applications this week</p>
    <div className="mt-4 flex items-center gap-2 text-sm">
      <span className="text-green-600 flex items-center gap-1">
        <TrendingUp className="h-4 w-4" />
        +12%
      </span>
      <span className="text-gray-400">vs last week</span>
    </div>
  </div>
</div>
</div>

            {/* Charts Section - 2 Main Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Department Performance - Bar Chart */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Department-wise Admissions</h3>
                    <p className="text-sm text-gray-500 mt-1">Actual vs Planned intake comparison</p>
                  </div>
                  <div className="bg-indigo-50 p-3 rounded-xl">
                    <BarChart3 className="h-6 w-6 text-indigo-600" />
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={departmentChartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="department" 
                      stroke="#6b7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend verticalAlign="top" height={36} />
                    <Bar dataKey="planned" fill="#9CA3AF" name="Planned Intake" radius={[8, 8, 0, 0]} barSize={20} />
                    <Bar dataKey="actual" fill="#6366F1" name="Actual Admissions" radius={[8, 8, 0, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Application Trends - Line Chart */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Application Trends</h3>
                    <p className="text-sm text-gray-500 mt-1">Monthly application volume</p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-xl">
                    <Activity className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={stats.applicationTrend} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                    <defs>
                      <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366F1" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#6366F1" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area 
                      type="monotone" 
                      dataKey="applications" 
                      stroke="#6366F1" 
                      fillOpacity={1} 
                      fill="url(#colorApplications)" 
                      name="Applications"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Three Charts Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Gender Distribution */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Gender Distribution</h3>
                  <div className="bg-pink-50 p-2 rounded-lg">
                    <Users className="h-5 w-5 text-pink-600" />
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={genderData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {genderData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {genderData.map((item, index) => (
                    <div key={index} className="text-center">
                      <div className="text-2xl font-bold" style={{ color: item.color }}>{item.value}</div>
                      <div className="text-xs text-gray-500">{item.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Category Distribution */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Category Distribution</h3>
                  <div className="bg-green-50 p-2 rounded-lg">
                    <PieChartIcon className="h-5 w-5 text-green-600" />
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      dataKey="value"
                      label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Application Status */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Application Status</h3>
                  <div className="bg-yellow-50 p-2 rounded-lg">
                    <FileText className="h-5 w-5 text-yellow-600" />
                  </div>
                </div>
                <div className="space-y-6">
                  {statusData.map((status, index) => {
                    const Icon = status.icon
                    const percentage = Math.round((status.value / stats.totalStudents) * 100)
                    return (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Icon className="h-4 w-4" style={{ color: status.color }} />
                            <span className="text-sm font-medium text-gray-700">{status.name}</span>
                          </div>
                          <span className="text-sm font-bold text-gray-900">{status.value}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                          <div 
                            className="h-2.5 rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%`, backgroundColor: status.color }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{percentage}% of total</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Section - Additional Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Top Departments */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Most Preferred Departments</h3>
                    <p className="text-sm text-gray-500 mt-1">Based on student preferences</p>
                  </div>
                  <div className="bg-blue-50 p-2 rounded-lg">
                    <GraduationCap className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
                <div className="space-y-4">
                  {stats.topDepartments.map((dept, index) => {
                    const planned = plannedIntake.find(p => p.department === dept.name)?.intake || 0
                    const fillPercentage = Math.min(100, (dept.count / planned) * 100)
                    return (
                      <div key={dept.name} className="relative">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white text-sm font-bold">
                              {index + 1}
                            </span>
                            <span className="font-medium text-gray-800">{dept.name}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-500">Target: {planned}</span>
                            <span className="font-bold text-indigo-600">{dept.count} students</span>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden ml-10">
                          <div 
                            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2.5 rounded-full transition-all duration-1000"
                            style={{ width: `${fillPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* City Distribution */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Top Cities</h3>
                  <div className="bg-orange-50 p-2 rounded-lg">
                    <MapPin className="h-5 w-5 text-orange-600" />
                  </div>
                </div>
                {/* <div className="space-y-4">
                  {stats.cityDistribution.map(([city, count], index) => (
                    <div key={city} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-white rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-sm">
                          {index + 1}
                        </div>
                        <span className="font-medium text-gray-800">{city}</span>
                      </div>
                      <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-semibold">
                        {count}
                      </span>
                    </div>
                  ))}
                </div> */}
                <div className="space-y-4">
  {[...(stats.cityDistribution || [])]
    .sort((a, b) => b[1] - a[1])   // 🔥 sort by count (descending)
    .map(([city, count], index) => (
      <div
        key={city}
        className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-white rounded-xl hover:shadow-md transition"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-sm">
            {index + 1}
          </div>

          <span className="font-medium text-gray-800">{city}</span>
        </div>

        <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-semibold">
          {count}
        </span>
      </div>
    ))}
</div>
              </div>
            </div>

            {/* Quick Actions and Notifications */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-6 rounded-2xl shadow-xl">
                <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button className="bg-white/20 hover:bg-white/30 p-4 rounded-xl text-white transition-all duration-300 backdrop-blur-sm">
                    <UserPlus className="h-6 w-6 mb-2" />
                    <span className="text-sm font-medium">Add Student</span>
                  </button>
                  <button className="bg-white/20 hover:bg-white/30 p-4 rounded-xl text-white transition-all duration-300 backdrop-blur-sm">
                    <FileText className="h-6 w-6 mb-2" />
                    <span className="text-sm font-medium">Reports</span>
                  </button>
                  <button className="bg-white/20 hover:bg-white/30 p-4 rounded-xl text-white transition-all duration-300 backdrop-blur-sm">
                    <Calendar className="h-6 w-6 mb-2" />
                    <span className="text-sm font-medium">Schedule</span>
                  </button>
                  <button className="bg-white/20 hover:bg-white/30 p-4 rounded-xl text-white transition-all duration-300 backdrop-blur-sm">
                    <Bell className="h-6 w-6 mb-2" />
                    <span className="text-sm font-medium">Notify</span>
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 lg:col-span-2">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((_, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">New application received</p>
                        <p className="text-xs text-gray-500">2 minutes ago</p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}