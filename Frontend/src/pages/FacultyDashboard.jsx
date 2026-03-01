// import { useState, useEffect } from "react"
// import { Sidebar } from "../components/Layout/Sidebar"
// import { Header } from "../components/Layout/Header"
// import ProtectedRoute from "../components/ProtectedRoute"
// import { Users, MessageSquare, Clock, TrendingUp, UserCheck, Calendar, BookOpen, Target, Mail, Phone } from "lucide-react"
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
// import { Link } from "react-router-dom"
// import toast from "react-hot-toast"

// const API_URL = "http://localhost:5000/api/students"
// const FACULTY_API_URL = "http://localhost:5000/api/auth"

// export default function FacultyDashboard() {
//   const [loading, setLoading] = useState(true)
//   const [students, setStudents] = useState([])
//   const [faculty, setFaculty] = useState(null)
//   const [myStudents, setMyStudents] = useState([])
//   const [stats, setStats] = useState({
//     totalStudents: 0,
//     pendingApplications: 0,
//     capacityUtilization: 0,
//     availableCapacity: 0,
//     departmentDistribution: [],
//     performanceMetrics: {},
//     genderDistribution: { male: 0, female: 0 }
//   })

//   // Fetch data
// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try {
// //         const token = localStorage.getItem("token")
// //         const currentUser = JSON.parse(localStorage.getItem("user"))

// //         // Fetch current faculty details
// //         const facultyRes = await fetch(`${FACULTY_API_URL}`, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         })
// //         const facultyData = await facultyRes.json()

// //         const loggedInFaculty = facultyData.find(
// //   (faculty) => faculty._id === currentUser.id
// // );
// // console.log("My Faculty",loggedInFaculty)
// //         setFaculty(loggedInFaculty)

// //         // Fetch all students
// //         const studentsRes = await fetch(API_URL, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         })
// //         const studentsData = await studentsRes.json()

// //         // Filter students assigned to this faculty
// //         const assignedStudents = studentsData.filter(student =>
// //           student.assignedFaculty === currentUser.id
// //         )

// //         setStudents(studentsData)
// //         setMyStudents(assignedStudents)
// //         calculateStats(assignedStudents, facultyData)

// //       } catch (error) {
// //         console.error("Error fetching data:", error)
// //         toast.error("Failed to load dashboard data")
// //       } finally {
// //         setLoading(false)
// //       }
// //     }

// //     fetchData()
// //   }, [])
// // Fetch student and faculty data
// useEffect(() => {
//   const fetchData = async () => {
//     try {
//       const token = localStorage.getItem("token")
//       console.log("TOKEN:", token)

//       // ================= STUDENTS =================
//       const studentRes = await fetch(API_URL, {
//         headers: { Authorization: `Bearer ${token}` },
//       })

//       if (!studentRes.ok) throw new Error("Student API Failed")

//       const studentData = await studentRes.json()
//       console.log("Student API RAW:", studentData)

//       // Ensure array
//       const safeStudents = Array.isArray(studentData) ? studentData : studentData.students || []

//       // ================= FACULTY =================
//       const facultyRes = await fetch(FACULTY_API_URL, {
//         headers: { Authorization: `Bearer ${token}` },
//       })

//       if (!facultyRes.ok) throw new Error("Faculty API Failed")

//       const facultyData = await facultyRes.json()
//       console.log("Faculty API RAW:", facultyData)

//       // Ensure array
//       const safeFaculties = Array.isArray(facultyData) ? facultyData : facultyData.users || []

//       // ================= FILTER =================
//       const filteredData = safeStudents.filter((s) => Number(s.admissionYear) === 2025)

//       setStudents(safeStudents)
//       setYear2025Data(filteredData)
//       setFaculties(safeFaculties)

//       // ================= STATS =================
//       const totalPlanned = plannedIntake.reduce((sum, dept) => sum + dept.intake, 0)
//       const completionRate = Math.round((filteredData.length / totalPlanned) * 100)

//       const genderDist = filteredData.reduce((acc, student) => {
//         if (student.gender?.toLowerCase() === "male") acc.male++
//         else if (student.gender?.toLowerCase() === "female") acc.female++
//         return acc
//       }, { male: 0, female: 0 })

//       const departmentCount = filteredData.reduce((acc, student) => {
//         const dept = student.preferredDepartment1 || "Unknown"
//         acc[dept] = (acc[dept] || 0) + 1
//         return acc
//       }, {})

//       const topDepts = Object.entries(departmentCount)
//         .sort((a, b) => b[1] - a[1])
//         .slice(0, 3)
//         .map(([name, count]) => ({ name, count }))

//       const totalFacultyCapacity = safeFaculties.reduce((sum, faculty) => sum + (faculty.totalCapacity || 0), 0)
//       const utilizedCapacity = safeFaculties.reduce((sum, faculty) => sum + (faculty.currentAllocated || 0), 0)

//       setStats({
//         totalStudents: filteredData.length,
//         pendingApplications: filteredData.filter((s) => s.applicationStatus === "Pending Review").length,
//         facultyCapacity: totalFacultyCapacity,
//         utilizedCapacity: utilizedCapacity,
//         completionRate: completionRate > 100 ? 100 : completionRate,
//         genderDistribution: genderDist,
//         topDepartments: topDepts
//       })

//     } catch (error) {
//       console.error("DASHBOARD FETCH ERROR:", error)
//       toast.error("Failed to load dashboard data")
//     } finally {
//       setLoading(false)
//     }
//   }

//   fetchData()
// }, [])

// useEffect(() => {
//   console.log("Students STATE Updated:", students)
// }, [students])

// useEffect(() => {
//   console.log("Faculties STATE Updated:", faculties)
// }, [faculties])
//   const calculateStats = (assignedStudents, facultyData) => {
//     const totalCapacity = facultyData.totalCapacity || 0
//     const currentAllocated = assignedStudents.length
//     const availableCapacity = totalCapacity - currentAllocated
//     const utilizationRate = totalCapacity > 0 ? Math.round((currentAllocated / totalCapacity) * 100) : 0

//     // Department distribution
//     const departmentCount = assignedStudents.reduce((acc, student) => {
//       const dept = student.preferredDepartment1 || "Unknown"
//       acc[dept] = (acc[dept] || 0) + 1
//       return acc
//     }, {})

//     const departmentData = Object.entries(departmentCount).map(([name, value]) => ({
//       department: name,
//       students: value
//     }))

//     // Gender distribution
//     const genderDist = assignedStudents.reduce((acc, student) => {
//       if (student.gender?.toLowerCase() === 'male') acc.male++
//       else if (student.gender?.toLowerCase() === 'female') acc.female++
//       return acc
//     }, { male: 0, female: 0 })

//     // Performance metrics
//     const avgCetPercentile = assignedStudents.length > 0
//       ? Math.round(assignedStudents.reduce((sum, s) => sum + (s.cetPercentile || 0), 0) / assignedStudents.length)
//       : 0

//     const pendingApplications = assignedStudents.filter(s =>
//       s.applicationStatus === "Pending Review"
//     ).length

//     const highPerformers = assignedStudents.filter(s => (s.cetPercentile || 0) > 90).length
//     const needAttention = assignedStudents.filter(s => (s.cetPercentile || 0) < 60).length

//     setStats({
//       totalStudents: currentAllocated,
//       pendingApplications,
//       capacityUtilization: utilizationRate,
//       availableCapacity,
//       departmentDistribution: departmentData,
//       performanceMetrics: {
//         avgCetPercentile,
//         highPerformers,
//         needAttention,
//         averageStudents: currentAllocated - highPerformers - needAttention
//       },
//       genderDistribution: genderDist
//     })
//   }

//   if (loading) {
//     return (
//       <ProtectedRoute>
//         <div className="flex h-screen bg-white">
//           <Sidebar />
//           <div className="flex-1 flex items-center justify-center">
//             <div className="text-center">
//               <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent mx-auto"></div>
//               <p className="mt-4 text-gray-600">Loading your dashboard...</p>
//             </div>
//           </div>
//         </div>
//       </ProtectedRoute>
//     )
//   }

//   // Department chart data
//   const departmentChartData = stats.departmentDistribution

//   // Gender data for pie chart
//   const genderData = [
//     { name: 'Female', value: stats.genderDistribution.female, color: '#EC4899' },
//     { name: 'Male', value: stats.genderDistribution.male, color: '#3B82F6' }
//   ]

//   // Application status data
//   const statusData = [
//     { name: 'Pending Review', value: stats.pendingApplications, color: '#F59E0B' },
//     { name: 'Under Process', value: Math.max(1, Math.floor(stats.totalStudents * 0.3)), color: '#6366F1' },
//     { name: 'Completed', value: Math.max(1, Math.floor(stats.totalStudents * 0.5)), color: '#10B981' }
//   ]

//   // Monthly trend data (based on actual allocation dates)
//   const monthlyTrendData = [
//     { month: 'Jan', students: Math.floor(stats.totalStudents * 0.1) },
//     { month: 'Feb', students: Math.floor(stats.totalStudents * 0.2) },
//     { month: 'Mar', students: Math.floor(stats.totalStudents * 0.3) },
//     { month: 'Apr', students: Math.floor(stats.totalStudents * 0.5) },
//     { month: 'May', students: Math.floor(stats.totalStudents * 0.7) },
//     { month: 'Jun', students: Math.floor(stats.totalStudents * 0.8) },
//     { month: 'Jul', students: stats.totalStudents },
//   ]

//   const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D']

//   return (
//     <ProtectedRoute>
//       <div className="flex h-screen bg-white">
//         <Sidebar />
//         <div className="flex-1 flex flex-col overflow-hidden">
//           <Header title="Faculty Dashboard" />

//           {/* Welcome Section */}
//           <div className="px-6 pt-6">
//             <div className="flex justify-between items-center">
//               <div>
//                 <h1 className="text-3xl font-bold text-gray-900">
//                   Welcome, Prof. {faculty?.name}!
//                 </h1>
//                 <p className="text-gray-600 mt-1">
//                   Mentorship overview for {new Date().getFullYear()} academic year
//                 </p>
//               </div>
//               <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg">
//                 <p className="text-sm font-medium">Department</p>
//                 <p className="text-xl font-bold">{faculty?.department}</p>
//               </div>
//             </div>
//           </div>

//           <main className="flex-1 overflow-y-auto p-6 space-y-6">
//             {/* Key Metrics Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//               {/* Total Assigned Students */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm text-gray-600 font-medium">Assigned Students</p>
//                     <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalStudents}</p>
//                     <div className="flex items-center mt-2">
//                       <div className="w-full bg-gray-200 rounded-full h-2">
//                         <div
//                           className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
//                           style={{ width: `${stats.capacityUtilization}%` }}
//                         ></div>
//                       </div>
//                       <span className="text-xs text-gray-500 ml-2">
//                         {stats.capacityUtilization}% of capacity
//                       </span>
//                     </div>
//                   </div>
//                   <div className="bg-blue-50 p-3 rounded-lg group-hover:bg-blue-100 transition-colors">
//                     <Users className="h-8 w-8 text-blue-600" />
//                   </div>
//                 </div>
//               </div>

//               {/* Capacity Utilization */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm text-gray-600 font-medium">Capacity </p>
//                     <p className="text-3xl font-bold text-green-600">20</p>
//                     {/* <p className="text-3xl font-bold text-green-600">{stats.availableCapacity}</p> */}
//                     <p className="text-xs text-gray-500 mt-1">slots available</p>
//                   </div>
//                   <div className="bg-green-50 p-3 rounded-lg group-hover:bg-green-100 transition-colors">
//                     <Target className="h-8 w-8 text-green-600" />
//                   </div>
//                 </div>
//               </div>

//               {/* Pending Applications */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm text-gray-600 font-medium">Pending Reviews</p>
//                     <p className="text-3xl font-bold text-yellow-600">{stats.pendingApplications}</p>
//                     <p className="text-xs text-gray-500 mt-1">awaiting action</p>
//                   </div>
//                   <div className="bg-yellow-50 p-3 rounded-lg group-hover:bg-yellow-100 transition-colors">
//                     <Clock className="h-8 w-8 text-yellow-600" />
//                   </div>
//                 </div>
//               </div>

//               {/* Performance Metrics */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm text-gray-600 font-medium">Avg CET Score</p>
//                     <p className="text-3xl font-bold text-purple-600">{stats.performanceMetrics.avgCetPercentile}%</p>
//                     <p className="text-xs text-gray-500 mt-1">across students</p>
//                   </div>
//                   <div className="bg-purple-50 p-3 rounded-lg group-hover:bg-purple-100 transition-colors">
//                     <TrendingUp className="h-8 w-8 text-purple-600" />
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Charts Section */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//               {/* Department Distribution */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
//                 <div className="flex items-center justify-between mb-6">
//                   <h3 className="text-lg font-semibold text-gray-900">Student Department Distribution</h3>
//                   <BookOpen className="h-5 w-5 text-blue-600" />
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
//                     <Bar dataKey="students" fill="#6366f1" radius={[4, 4, 0, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>

//               {/* Gender & Status Distribution */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
//                 </div>
//               </div>
//             </div>

//             {/* Additional Metrics */}
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//               {/* Faculty Profile */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Profile</h3>
//                 <div className="space-y-4">
//                   <div className="flex justify-between items-center py-2 border-b border-gray-100">
//                     <span className="text-gray-600">Employee ID</span>
//                     <span className="font-semibold text-gray-900">{faculty?.empID}</span>
//                   </div>
//                   <div className="flex justify-between items-center py-2 border-b border-gray-100">
//                     <span className="text-gray-600">Designation</span>
//                     <span className="font-semibold text-gray-900">{faculty?.designation}</span>
//                   </div>
//                   <div className="flex justify-between items-center py-2 border-b border-gray-100">
//                     <span className="text-gray-600">Experience</span>
//                     <span className="font-semibold text-gray-900">{faculty?.experience} years</span>
//                   </div>
//                   <div className="flex justify-between items-center py-2 border-b border-gray-100">
//                     <span className="text-gray-600">Total Capacity</span>
//                     <span className="font-semibold text-gray-900">{faculty?.totalCapacity}</span>
//                   </div>
//                   <div className="flex justify-between items-center py-2">
//                     <span className="text-gray-600">Region</span>
//                     <span className="font-semibold text-gray-900">{faculty?.region}</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Performance Insights */}
//               <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Performance</h3>
//                 <div className="space-y-4">
//                   <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
//                     <div className="text-2xl font-bold text-green-600">{stats.performanceMetrics.highPerformers}</div>
//                     <p className="text-sm text-gray-600">High Performers</p>
//                     <p className="text-xs text-gray-500">CET &gt; 90%</p>
//                   </div>
//                   <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
//                     <div className="text-2xl font-bold text-blue-600">{stats.performanceMetrics.averageStudents}</div>
//                     <p className="text-sm text-gray-600">Average Students</p>
//                     <p className="text-xs text-gray-500">CET 60-90%</p>
//                   </div>
//                   <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
//                     <div className="text-2xl font-bold text-orange-600">{stats.performanceMetrics.needAttention}</div>
//                     <p className="text-sm text-gray-600">Need Attention</p>
//                     <p className="text-xs text-gray-500">CET &lt; 60%</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Quick Actions */}
//               <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-6 rounded-xl shadow-lg text-white">
//                 <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
//                 <div className="space-y-3">
//                   <Link
//                     to="/students"
//                     className="flex items-center space-x-3 p-3 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
//                   >
//                     <Users className="h-5 w-5" />
//                     <span>View My Students</span>
//                   </Link>
//                   <button className="flex items-center space-x-3 p-3 bg-white/20 rounded-lg hover:bg-white/30 transition-colors w-full">
//                     <Mail className="h-5 w-5" />
//                     <span>Send Bulk Email</span>
//                   </button>
//                   <button className="flex items-center space-x-3 p-3 bg-white/20 rounded-lg hover:bg-white/30 transition-colors w-full">
//                     <Phone className="h-5 w-5" />
//                     <span>Schedule Calls</span>
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Recent Students Table */}
//             <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
//               <div className="flex items-center justify-between mb-6">
//                 <h3 className="text-lg font-semibold text-gray-900">Recently Assigned Students</h3>
//                 <Link
//                   to="/students"
//                   className="text-blue-600 hover:text-blue-800 text-sm font-medium"
//                 >
//                   View All Students
//                 </Link>
//               </div>
//               <div className="overflow-x-auto">
//                 <table className="w-full">
//                   <thead className="bg-blue-800">
//                     <tr>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-blue-100 uppercase">Name</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-blue-100 uppercase">Department</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-blue-100 uppercase">CET %</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-blue-100 uppercase">Status</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-blue-100 uppercase">Contact</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-gray-200">
//                     {myStudents.slice(0, 5).map((student) => (
//                       <tr key={student._id} className="hover:bg-gray-50 transition-colors">
//                         <td className="px-6 py-4 font-medium text-gray-900">{student.name}</td>
//                         <td className="px-6 py-4 text-gray-700">{student.preferredDepartment1}</td>
//                         <td className="px-6 py-4 text-gray-700">{student.cetPercentile}%</td>
//                         <td className="px-6 py-4">
//                           <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
//                             {student.applicationStatus}
//                           </span>
//                         </td>
//                         <td className="px-6 py-4 text-gray-700">{student.phone}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//                 {myStudents.length === 0 && (
//                   <div className="text-center py-8 text-gray-500">
//                     <Users className="h-12 w-12 mx-auto mb-3 text-gray-300" />
//                     <p>No students assigned to you yet</p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </main>
//         </div>
//       </div>
//     </ProtectedRoute>
//   )
// }

import { useState, useEffect } from "react";
import { Sidebar } from "../components/Layout/Sidebar";
import { Header } from "../components/Layout/Header";
import ProtectedRoute from "../components/ProtectedRoute";
import {
  Users,
  MessageSquare,
  Clock,
  TrendingUp,
  UserCheck,
  Calendar,
  BookOpen,
  Target,
  Mail,
  Phone,
  Award,
  Activity,
  BarChart3,
  PieChart as PieChartIcon,
  GraduationCap,
  Star,
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock3,
  UserPlus,
  FileText,
  Bell,
  Download,
  RefreshCw,
  ChevronRight,
  Home,
  MapPin,
  Briefcase,
} from "lucide-react";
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
  AreaChart,
  Area,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ComposedChart,
} from "recharts";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const API_URL = "http://localhost:5000/api/students";
const FACULTY_API_URL = "http://localhost:5000/api/auth";

// Color palette
const COLORS = {
  primary: [
    "#6366F1",
    "#8B5CF6",
    "#06B6D4",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#EC4899",
  ],
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  info: "#3B82F6",
  purple: "#8B5CF6",
  pink: "#EC4899",
  indigo: "#6366F1",
};

// Custom tooltip component
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-2xl border border-gray-100">
        <p className="font-semibold text-gray-900 mb-2">{label}</p>
        {payload.map((entry, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-4 text-sm"
          >
            <span style={{ color: entry.color }}>{entry.name}:</span>
            <span className="font-bold text-gray-900">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function FacultyDashboard() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [students, setStudents] = useState([]);
  const [currentUser, setcurrentUser] = useState({});
  const [faculty, setFaculty] = useState(null);
  const [myStudents, setMyStudents] = useState([]);
  const [allFaculties, setAllFaculties] = useState([]);
  const [stats, setStats] = useState({
    totalStudents: 0,
    pendingApplications: 0,
    capacityUtilization: 0,
    availableCapacity: 0,
    totalCapacity: 0,
    departmentDistribution: [],
    performanceMetrics: {
      avgCetPercentile: 0,
      highPerformers: 0,
      needAttention: 0,
      averageStudents: 0,
      topPerformer: null,
    },
    genderDistribution: { male: 0, female: 0, other: 0 },
    applicationStatus: { pending: 0, approved: 0, rejected: 0 },
    monthlyTrend: [],
    categoryDistribution: {},
    cityDistribution: [],
  });

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const currentUser = JSON.parse(localStorage.getItem("user"));
        // console.log("user na", currentUser.name)
        setcurrentUser(currentUser);
        if (!token || !currentUser) {
          toast.error("Authentication failed");
          return;
        }

        // Fetch all faculties
        const facultyRes = await fetch(FACULTY_API_URL, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!facultyRes.ok) throw new Error("Faculty API Failed");
        const facultyData = await facultyRes.json();

        // Find logged in faculty
        const safeFaculties = Array.isArray(facultyData)
          ? facultyData
          : facultyData.users || [];
        const loggedInFaculty = safeFaculties.find(
          (f) => f._id === currentUser.id,
        );

        if (!loggedInFaculty) {
          toast.error("Faculty profile not found");
          return;
        }

        setFaculty(loggedInFaculty);
        setAllFaculties(safeFaculties);

        // Fetch all students
        const studentsRes = await fetch(API_URL, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!studentsRes.ok) throw new Error("Student API Failed");
        const studentsData = await studentsRes.json();

        const safeStudents = Array.isArray(studentsData)
          ? studentsData
          : studentsData.students || [];

        // Filter students assigned to this faculty
        const assignedStudents = safeStudents.filter(
          (student) => student.assignedFaculty === currentUser.id,
        );

        setStudents(safeStudents);
        setMyStudents(assignedStudents);

        // Calculate comprehensive stats
        calculateStats(assignedStudents, loggedInFaculty, safeStudents);
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const calculateStats = (assignedStudents, facultyData, allStudents) => {
    const totalCapacity = facultyData?.totalCapacity || 20;
    const currentAllocated = assignedStudents.length;
    const availableCapacity = Math.max(0, totalCapacity - currentAllocated);
    const utilizationRate =
      totalCapacity > 0
        ? Math.round((currentAllocated / totalCapacity) * 100)
        : 0;

    // Department distribution
    const departmentCount = assignedStudents.reduce((acc, student) => {
      const dept = student.preferredDepartment1 || "Unknown";
      acc[dept] = (acc[dept] || 0) + 1;
      return acc;
    }, {});

    const departmentData = Object.entries(departmentCount).map(
      ([name, value]) => ({
        department: name.split(" ")[0],
        fullName: name,
        students: value,
        color:
          COLORS.primary[Math.floor(Math.random() * COLORS.primary.length)],
      }),
    );

    // Gender distribution
    const genderDist = assignedStudents.reduce(
      (acc, student) => {
        const gender = student.gender?.toLowerCase();
        if (gender === "male") acc.male++;
        else if (gender === "female") acc.female++;
        else acc.other++;
        return acc;
      },
      { male: 0, female: 0, other: 0 },
    );

    // Application status
    const statusDist = assignedStudents.reduce(
      (acc, student) => {
        const status = student.applicationStatus?.toLowerCase() || "pending";
        if (status.includes("pending")) acc.pending++;
        else if (status.includes("accept") || status.includes("approved"))
          acc.approved++;
        else if (status.includes("reject")) acc.rejected++;
        else acc.pending++;
        return acc;
      },
      { pending: 0, approved: 0, rejected: 0 },
    );

    // Performance metrics
    const cetScores = assignedStudents
      .map((s) => s.cetPercentile || 0)
      .filter((score) => score > 0);
    const avgCetPercentile =
      cetScores.length > 0
        ? Math.round(
            cetScores.reduce((sum, score) => sum + score, 0) / cetScores.length,
          )
        : 0;

    const highPerformers = assignedStudents.filter(
      (s) => (s.cetPercentile || 0) >= 90,
    ).length;
    const needAttention = assignedStudents.filter(
      (s) => (s.cetPercentile || 0) < 60 && s.cetPercentile > 0,
    ).length;
    const averageStudents = currentAllocated - highPerformers - needAttention;

    // Find top performer
    const topPerformer = assignedStudents.reduce((best, current) => {
      return (current.cetPercentile || 0) > (best?.cetPercentile || 0)
        ? current
        : best;
    }, null);

    // Category distribution
    const categoryDist = assignedStudents.reduce((acc, student) => {
      const category = student.category || "Unknown";
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {});

    // City distribution
    const cityDist = assignedStudents.reduce((acc, student) => {
      const city = student.address?.city || "Unknown";
      acc[city] = (acc[city] || 0) + 1;
      return acc;
    }, {});

    const topCities = Object.entries(cityDist)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([city, count]) => ({ city, count }));

    // Monthly trend (simulated based on createdAt)
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const monthlyData = months.map((month) => ({ month, students: 0 }));

    assignedStudents.forEach((student) => {
      if (student.createdAt) {
        const date = new Date(student.createdAt);
        const monthIndex = date.getMonth();
        if (monthIndex >= 0 && monthIndex < 12) {
          monthlyData[monthIndex].students++;
        }
      }
    });

    setStats({
      totalStudents: currentAllocated,
      pendingApplications: statusDist.pending,
      capacityUtilization: utilizationRate,
      availableCapacity,
      totalCapacity,
      departmentDistribution: departmentData,
      performanceMetrics: {
        avgCetPercentile,
        highPerformers,
        needAttention,
        averageStudents,
        topPerformer,
      },
      genderDistribution: genderDist,
      applicationStatus: statusDist,
      monthlyTrend: monthlyData,
      categoryDistribution: categoryDist,
      cityDistribution: topCities,
    });
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const token = localStorage.getItem("token");
      const currentUser = JSON.parse(localStorage.getItem("user"));

      // Fetch fresh data
      const studentsRes = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const studentsData = await studentsRes.json();
      const safeStudents = Array.isArray(studentsData)
        ? studentsData
        : studentsData.students || [];

      const assignedStudents = safeStudents.filter(
        (student) => student.assignedFaculty === currentUser.id,
      );

      setStudents(safeStudents);
      setMyStudents(assignedStudents);
      calculateStats(assignedStudents, faculty, safeStudents);

      toast.success("Dashboard refreshed!", {
        icon: "🔄",
        style: { borderRadius: "10px", background: "#333", color: "#fff" },
      });
    } catch (error) {
      toast.error("Failed to refresh");
    } finally {
      setRefreshing(false);
    }
  };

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
              <p className="mt-6 text-lg text-gray-600 font-medium">
                Loading your dashboard...
              </p>
              <p className="text-sm text-gray-500">
                Preparing your mentorship overview
              </p>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  // Gender data for pie chart
  const genderData = [
    {
      name: "Female",
      value: stats.genderDistribution.female,
      color: "#EC4899",
    },
    { name: "Male", value: stats.genderDistribution.male, color: "#3B82F6" },
    { name: "Other", value: stats.genderDistribution.other, color: "#8B5CF6" },
  ].filter((item) => item.value > 0);

  // Application status data
  const statusData = [
    {
      name: "Pending",
      value: stats.applicationStatus.pending,
      color: "#F59E0B",
      icon: Clock3,
    },
    {
      name: "Approved",
      value: stats.applicationStatus.approved,
      color: "#10B981",
      icon: CheckCircle,
    },
    {
      name: "Rejected",
      value: stats.applicationStatus.rejected,
      color: "#EF4444",
      icon: XCircle,
    },
  ].filter((item) => item.value > 0);

  // Category data
  const categoryData = Object.entries(stats.categoryDistribution).map(
    ([name, value], index) => ({
      name,
      value,
      color: COLORS.primary[index % COLORS.primary.length],
    }),
  );

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header title="Faculty Dashboard" />

          {/* Welcome Section */}
          <div className="px-8 pt-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Welcome back, {currentUser.name || "Professor"}!
                </h1>
                <p className="text-gray-600 mt-2 text-lg">
                  Here's your mentorship overview for {new Date().getFullYear()}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={handleRefresh}
                  disabled={refreshing}
                  className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
                >
                  <RefreshCw
                    className={`h-4 w-4 text-indigo-600 ${refreshing ? "animate-spin" : ""}`}
                  />
                  <span className="text-gray-700 font-medium">
                    {refreshing ? "Refreshing..." : "Refresh"}
                  </span>
                </button>
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <p className="text-sm font-medium opacity-90">
                    {faculty?.designation}
                  </p>
                  <p className="text-xl font-bold">{faculty?.department}</p>
                </div>
              </div>
            </div>
          </div>

          <main className="flex-1 overflow-y-auto p-8 space-y-8">
            {/* KPI Section - 5 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {/* Assigned Students */}
              <div className="group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-500 p-3 rounded-xl shadow-lg">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                      {stats.capacityUtilization}% of capacity
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 font-medium">
                    Assigned Students
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {stats.totalStudents}
                  </p>
                  <div className="mt-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">
                        Capacity: {stats.totalCapacity}
                      </span>
                      <span className="font-semibold text-indigo-600">
                        {stats.availableCapacity} left
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2.5 rounded-full transition-all duration-1000"
                        style={{ width: `${stats.capacityUtilization}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pending Reviews */}
              <div className="group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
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
                  <p className="text-sm text-gray-600 font-medium">
                    Pending Reviews
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {stats.pendingApplications}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2.5 rounded-full"
                        style={{
                          width: `${(stats.pendingApplications / stats.totalStudents) * 100}%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500">
                      {stats.totalStudents > 0
                        ? Math.round(
                            (stats.pendingApplications / stats.totalStudents) *
                              100,
                          )
                        : 0}
                      %
                    </span>
                  </div>
                </div>
              </div>

              {/* Average CET Score */}
              <div className="group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-400/10 to-emerald-400/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl shadow-lg">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                      Performance
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 font-medium">
                    Avg. CET Score
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {stats.performanceMetrics.avgCetPercentile}%
                  </p>
                  <div className="mt-4 flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-xs text-gray-600">
                      {stats.performanceMetrics.highPerformers} high performers
                    </span>
                  </div>
                </div>
              </div>

              {/* High Performers */}
              <div className="group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl shadow-lg">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                      Top talent
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 font-medium">
                    High Performers
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {stats.performanceMetrics.highPerformers}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    CET percentile ≥ 90%
                  </p>
                </div>
              </div>

              {/* Need Attention */}
              <div className="group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-400/10 to-red-400/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gradient-to-br from-rose-500 to-red-500 p-3 rounded-xl shadow-lg">
                      <AlertCircle className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
                      Needs attention
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 font-medium">
                    Need Attention
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {stats.performanceMetrics.needAttention}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    CET percentile &lt; 60%
                  </p>
                </div>
              </div>
            </div>

            {/* Charts Section - 2 Main Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Department Distribution */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Student Distribution
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      By preferred department
                    </p>
                  </div>
                  <div className="bg-indigo-50 p-3 rounded-xl">
                    <BarChart3 className="h-6 w-6 text-indigo-600" />
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={stats.departmentDistribution}
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      dataKey="department"
                      stroke="#6b7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#6b7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar
                      dataKey="students"
                      fill="#6366F1"
                      name="Students"
                      radius={[8, 8, 0, 0]}
                      barSize={40}
                    >
                      {stats.departmentDistribution.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS.primary[index % COLORS.primary.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Monthly Trend */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Student Assignment Trend
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Monthly student assignments
                    </p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-xl">
                    <Activity className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart
                    data={stats.monthlyTrend}
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                  >
                    <defs>
                      <linearGradient
                        id="studentGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#6366F1"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="#8B5CF6"
                          stopOpacity={0.1}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      dataKey="month"
                      stroke="#6b7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#6b7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="students"
                      stroke="#6366F1"
                      fillOpacity={1}
                      fill="url(#studentGradient)"
                      name="Students"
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
                  <h3 className="text-lg font-bold text-gray-900">
                    Gender Distribution
                  </h3>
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
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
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
                      <div
                        className="text-2xl font-bold"
                        style={{ color: item.color }}
                      >
                        {item.value}
                      </div>
                      <div className="text-xs text-gray-500">{item.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Application Status */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">
                    Application Status
                  </h3>
                  <div className="bg-yellow-50 p-2 rounded-lg">
                    <FileText className="h-5 w-5 text-yellow-600" />
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) =>
                        `${(percent * 100).toFixed(0)}%`
                      }
                      labelLine={false}
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-6 space-y-2">
                  {statusData.map((status, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: status.color }}
                        ></div>
                        <span className="text-gray-600">{status.name}</span>
                      </div>
                      <span className="font-semibold text-gray-900">
                        {status.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Category Distribution */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">
                    Category Distribution
                  </h3>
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
                      label={({ name, percent }) =>
                        `${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bottom Section - Profile, Performance, Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Faculty Profile */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Faculty Profile
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                      {faculty?.name?.charAt(0) || "P"}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{faculty?.name}</p>
                      <p className="text-sm text-gray-600">
                        {faculty?.designation}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-50 p-3 rounded-xl">
                      <p className="text-xs text-gray-500">Employee ID</p>
                      <p className="font-semibold text-gray-900">
                        {faculty?.empID}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-xl">
                      <p className="text-xs text-gray-500">Experience</p>
                      <p className="font-semibold text-gray-900">
                        {faculty?.experience} years
                      </p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-xl">
                      <p className="text-xs text-gray-500">Department</p>
                      <p className="font-semibold text-gray-900">
                        {faculty?.department?.split(" ")[0]}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-xl">
                      <p className="text-xs text-gray-500">Region</p>
                      <p className="font-semibold text-gray-900 capitalize">
                        {faculty?.region}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Expertise
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {faculty?.expertise?.map((exp, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full"
                        >
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Performance Insights */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Performance Insights
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                      <div className="text-2xl font-bold text-green-600">
                        {stats.performanceMetrics.highPerformers}
                      </div>
                      <p className="text-xs text-gray-600">High</p>
                      <p className="text-[10px] text-gray-500">≥90%</p>
                    </div>
                    <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                      <div className="text-2xl font-bold text-blue-600">
                        {stats.performanceMetrics.averageStudents}
                      </div>
                      <p className="text-xs text-gray-600">Average</p>
                      <p className="text-[10px] text-gray-500">60-90%</p>
                    </div>
                    <div className="text-center p-3 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl">
                      <div className="text-2xl font-bold text-orange-600">
                        {stats.performanceMetrics.needAttention}
                      </div>
                      <p className="text-xs text-gray-600">Need</p>
                      <p className="text-[10px] text-gray-500">&lt;60%</p>
                    </div>
                  </div>

                  {stats.performanceMetrics.topPerformer && (
                    <div className="p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl border border-yellow-200">
                      <div className="flex items-center gap-3">
                        <Award className="h-8 w-8 text-yellow-600" />
                        <div>
                          <p className="text-xs text-gray-500">Top Performer</p>
                          <p className="font-semibold text-gray-900">
                            {stats.performanceMetrics.topPerformer.name}
                          </p>
                          <p className="text-xs text-gray-600">
                            CET:{" "}
                            {
                              stats.performanceMetrics.topPerformer
                                .cetPercentile
                            }
                            %
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Top Cities
                    </p>
                    <div className="space-y-2">
                      {stats.cityDistribution.map((city, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between text-sm"
                        >
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-600">{city.city}</span>
                          </div>
                          <span className="font-semibold text-gray-900">
                            {city.count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-6 rounded-2xl shadow-xl">
                <h3 className="text-lg font-bold text-white mb-4">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/students"
                    className="bg-white/20 hover:bg-white/30 p-4 rounded-xl text-white transition-all duration-300 backdrop-blur-sm group"
                  >
                    <Users className="h-6 w-6 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium">My Students</span>
                  </Link>
                  <button className="bg-white/20 hover:bg-white/30 p-4 rounded-xl text-white transition-all duration-300 backdrop-blur-sm group">
                    <Mail className="h-6 w-6 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium">Bulk Email</span>
                  </button>
                  <button className="bg-white/20 hover:bg-white/30 p-4 rounded-xl text-white transition-all duration-300 backdrop-blur-sm group">
                    <Phone className="h-6 w-6 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium">Schedule</span>
                  </button>
                  <button className="bg-white/20 hover:bg-white/30 p-4 rounded-xl text-white transition-all duration-300 backdrop-blur-sm group">
                    <FileText className="h-6 w-6 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium">Reports</span>
                  </button>
                  <button className="bg-white/20 hover:bg-white/30 p-4 rounded-xl text-white transition-all duration-300 backdrop-blur-sm group col-span-2">
                    <Calendar className="h-6 w-6 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium">
                      Schedule Meetings
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Recent Students Table */}
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Recently Assigned Students
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Latest students under your mentorship
                  </p>
                </div>
                <Link
                  to="/students"
                  className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  View All
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-indigo-50 to-purple-50">
                      <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                        Student
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                        Department
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                        CET Score
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                        Contact
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {myStudents.slice(0, 5).map((student, index) => (
                      <tr
                        key={student._id}
                        className="hover:bg-gray-50 transition-colors group"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                              {student.name?.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {student.name}
                              </p>
                              <p className="text-xs text-gray-500">
                                {student.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-700">
                            {student.preferredDepartment1?.split(" ")[0]}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-semibold ${
                                student.cetPercentile >= 90
                                  ? "text-green-600"
                                  : student.cetPercentile >= 60
                                    ? "text-blue-600"
                                    : "text-orange-600"
                              }`}
                            >
                              {student.cetPercentile}%
                            </span>
                            {student.cetPercentile >= 90 && (
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              student.applicationStatus
                                ?.toLowerCase()
                                .includes("pending")
                                ? "bg-yellow-100 text-yellow-800"
                                : student.applicationStatus
                                      ?.toLowerCase()
                                      .includes("accept")
                                  ? "bg-green-100 text-green-800"
                                  : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {student.applicationStatus}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <a
                              href={`tel:${student.phone}`}
                              className="text-gray-400 hover:text-indigo-600 transition-colors"
                            >
                              <Phone className="h-4 w-4" />
                            </a>
                            <a
                              href={`mailto:${student.email}`}
                              className="text-gray-400 hover:text-indigo-600 transition-colors"
                            >
                              <Mail className="h-4 w-4" />
                            </a>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Link
                            to="/students"
                            className="text-indigo-600 hover:text-indigo-800 text-sm font-medium opacity-75 group-hover:opacity-100 transition-opacity"
                          >
                            View Profile
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {myStudents.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="h-10 w-10 text-gray-400" />
                    </div>
                    <p className="text-gray-600 font-medium">
                      No students assigned yet
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Students will appear here once assigned to you
                    </p>
                  </div>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
