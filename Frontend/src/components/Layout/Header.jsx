import { useState, useEffect, useRef } from "react"
import { Home,Bell, Search, LogOut, Settings, User } from "lucide-react"
import toast, { Toaster } from "react-hot-toast"
import { logoutUser } from "../../api/client"
import { Link } from "react-router-dom"


export function Header({ title = "Dashboard" }) {
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "Admin User",
    role: "Administrator",
  }
   const dashboardPath = user?.role === "Faculty" ? "/userdashboard" : "/dashboard";


  const [menuOpen, setMenuOpen] = useState(false)
  const dropdownRef = useRef(null)

  const handleLogout = () => {
    toast.success("Logging out...", {
      duration: 1500,
      style: {
        background: "#2563eb",
        color: "#fff",
        fontWeight: "600",
        borderRadius: "10px",
        padding: "12px 20px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      },
      iconTheme: { primary: "#fff", secondary: "#2563eb" },
    })
    setTimeout(() => logoutUser(), 1000)
  }

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <>
      <Toaster position="top-right" />
 {/* <div className="flex items-center justify-start h-24 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 shadow-lg relative overflow-hidden"> */}

      <header className="bg-white border-b border-gray-200 shadow-md sticky top-0 z-50">
        <div className="flex flex-wrap items-center justify-between px-6 py-4">
          {/* Left Section */}
          <div>
            <h1 className="text-2xl font-bold text-blue-700 tracking-tight">{title}</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Welcome to <span className="font-semibold text-blue-600">Agentic AI</span> — Intelligent Admission System
            </p>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4 md:space-x-6 mt-3 md:mt-0">
            {/* Search Bar */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search students..."
                className="pl-10 pr-4 py-2 bg-blue-50 border border-blue-100 rounded-lg text-sm text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all w-56"
              />
            </div>

            {/* Notifications */}
            <button
              className="relative p-2 rounded-full bg-blue-50 hover:bg-blue-100 transition duration-300 shadow-sm"
              title="Notifications"
            >
              <Bell className="h-5 w-5 text-blue-600" />
              <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-red-500 rounded-full animate-pulse"></span>
            </button>

            {/* Profile Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center space-x-3 bg-blue-50 px-3 py-2 rounded-xl shadow-sm hover:shadow-md transition duration-300 border border-blue-100"
              >
                <img
                  src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg"
                  alt="User Avatar"
                  className="w-10 h-10 rounded-full border border-blue-200"
                />
                <div className="text-left text-sm">
                  <p className="font-semibold text-blue-800 leading-tight">{user.name}</p>
                  <p className="text-gray-500 text-xs capitalize">{user.role}</p>
                </div>
                <i
                  className={`fa-solid fa-circle-chevron-down text-blue-600 text-lg transition-transform duration-300 ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                ></i>
              </button>

              {/* Dropdown Menu */}
              {menuOpen && (
                <div className="absolute right-0 mt-3 w-48 bg-white border border-blue-100 rounded-xl shadow-lg py-2 z-50 animate-fadeIn">
                 <Link
  to="/profile"
  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 rounded-lg hover:bg-blue-100 hover:text-blue-800 transition-colors shadow-sm"
>
  <User className="h-4 w-4 text-blue-600 mr-2" /> Profile
</Link>
<Link
  to={dashboardPath}
  className="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-200 group"
  onClick={() => setMenuOpen(false)}
>
  <Home className="h-4 w-4 text-indigo-600 mr-3 group-hover:scale-110 transition-transform" />
  <span>Dashboard</span>
</Link>
                  <Link to="/setting"
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 transition"
                  >
                    <Settings className="h-4 w-4 text-blue-600 mr-2" /> Settings
                  </Link>
                  <hr className="my-1 border-blue-100" />
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
                  >
                    <LogOut className="h-4 w-4 text-red-500 mr-2" /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Simple dropdown animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-6px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.2s ease-out;
          }
        `}
      </style>
    </>
  )
}
