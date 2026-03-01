
import { useState, useEffect, useRef } from "react"
import { Bell, Search, LogOut,Home, Settings, User, Brain, ChevronDown, Menu, X } from "lucide-react"
import toast, { Toaster } from "react-hot-toast"
import { logoutUser } from "../../api/client"
import { Link, useLocation } from "react-router-dom"

export default function SimpleHeader ({ title = "Dashboard" }) {
  const [user, setUser] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const dropdownRef = useRef(null)
  const location = useLocation()

  // Check if user is authenticated
  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (error) {
        console.error("Error parsing user data:", error)
        setUser(null)
      }
    } else {
      setUser(null)
    }
  }, [])

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10
      setScrolled(isScrolled)
    }
    
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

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
    setTimeout(() => {
      logoutUser()
      setUser(null)
      setMenuOpen(false)
      setMobileMenuOpen(false)
    }, 1000)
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

  // Navigation items
  const navItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Students", path: "/students" },
    { name: "Faculty", path: "/faculty" },
    { name: "Courses", path: "/courses" },
    { name: "Analytics", path: "/analytics" },
  ]

  return (
    <>
    
      <Toaster position="top-right" />
      
      {/* Header Section */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-200/50" 
          : "bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600"
      }`}>
        {/* Animated Background - Only show when not scrolled */}
        {!scrolled && (
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-white rounded-full animate-pulse-slow"></div>
            <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-white rounded-full"></div>
          </div>
        )}

        {/* Floating Particles - Only show when not scrolled */}
        {!scrolled && (
          <div className="absolute inset-0">
            <div className="absolute top-4 left-20 w-2 h-2 bg-white/30 rounded-full animate-float-1"></div>
            <div className="absolute top-8 right-32 w-1 h-1 bg-white/40 rounded-full animate-float-2"></div>
            <div className="absolute bottom-6 left-40 w-1.5 h-1.5 bg-white/20 rounded-full animate-float-3"></div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left Section - Logo and Navigation */}
            <div className="flex items-center space-x-8">
              {/* Logo */}
              <Link to="/" className="flex items-center space-x-3 group">
                <div className={`p-2 rounded-xl transition-all duration-300 group-hover:scale-105 ${
                  scrolled 
                    ? "bg-indigo-100 text-indigo-600" 
                    : "bg-white/20 text-white backdrop-blur-sm"
                }`}>
                  <Brain className="h-6 w-6" />
                </div>
                <div>
                  <h1 className={`text-xl font-bold transition-colors ${
                    scrolled ? "text-gray-900" : "text-white"
                  }`}>
                    Agentic AI
                  </h1>
                  <p className={`text-xs font-medium transition-colors ${
                    scrolled ? "text-gray-600" : "text-blue-100"
                  }`}>
                    Intelligent Admission System
                  </p>
                </div>
              </Link>

              {/* Desktop Navigation */}
              {/* <nav className="hidden lg:flex items-center space-x-1">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                      location.pathname === item.path
                        ? scrolled
                          ? "text-indigo-600 bg-indigo-50"
                          : "text-white bg-white/20"
                        : scrolled
                        ? "text-gray-700 hover:text-indigo-600 hover:bg-gray-100"
                        : "text-blue-100 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.name}
                    {location.pathname === item.path && (
                      <div className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-t-full ${
                        scrolled ? "bg-indigo-600" : "bg-white"
                      }`}></div>
                    )}
                  </Link>
                ))}
              </nav> */}
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-3">
              {/* Search Bar - Desktop */}
              {user && (
                <div className="hidden lg:block relative">
                  <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-colors ${
                    scrolled ? "text-gray-400" : "text-blue-200"
                  }`} />
                  <input
                    type="text"
                    placeholder="Search students, faculty..."
                    className={`pl-10 pr-4 py-2.5 rounded-xl text-sm placeholder:transition-colors focus:outline-none transition-all w-64 ${
                      scrolled
                        ? "bg-gray-100 border border-gray-200 placeholder-gray-500 text-gray-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        : "bg-white/10 border border-white/20 placeholder-blue-200 text-white backdrop-blur-sm focus:bg-white/20 focus:border-white/30"
                    }`}
                  />
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden p-2 rounded-lg transition-colors ${
                  scrolled 
                    ? "text-gray-600 hover:bg-gray-100" 
                    : "text-white hover:bg-white/10"
                }`}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>

              {/* User Actions */}
              {user ? (
                <div className="flex items-center space-x-3">
                  {/* Notifications */}
                  <button
                    className={`relative p-2 rounded-xl transition-all duration-300 ${
                      scrolled
                        ? "bg-gray-100 hover:bg-gray-200 text-gray-600"
                        : "bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
                    }`}
                    title="Notifications"
                  >
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
                  </button>

                  {/* Profile Dropdown */}
                  <div ref={dropdownRef} className="relative">
                    <button
                      onClick={() => setMenuOpen(!menuOpen)}
                      className={`flex items-center space-x-3 rounded-xl transition-all duration-300 group ${
                        scrolled
                          ? "bg-gray-100 hover:bg-gray-200 border border-gray-200"
                          : "bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm"
                      }`}
                    >
                      <div className="flex items-center space-x-3 px-3 py-2">
                        <div className="relative">
                          <img
                            src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg"
                            alt="User Avatar"
                            className="w-8 h-8 rounded-full border-2 border-white/50 group-hover:border-white/80 transition-colors"
                          />
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        </div>
                        <div className="text-left text-sm hidden md:block">
                          <p className={`font-semibold transition-colors ${
                            scrolled ? "text-gray-800" : "text-white"
                          }`}>
                            {user.name}
                          </p>
                          <p className={`text-xs capitalize transition-colors ${
                            scrolled ? "text-gray-600" : "text-blue-100"
                          }`}>
                            {user.role || "User"}
                          </p>
                        </div>
                        <ChevronDown 
                          className={`h-4 w-4 transition-all duration-300 ${
                            menuOpen ? "rotate-180" : ""
                          } ${
                            scrolled ? "text-gray-600" : "text-white"
                          }`} 
                        />
                      </div>
                    </button>

                    {/* Dropdown Menu */}
                    {menuOpen && (
                      <div className="absolute right-0 mt-2 w-64 bg-white/95 backdrop-blur-xl border border-gray-200/50 rounded-xl shadow-2xl py-2 z-50 animate-fadeIn">
                        {/* User Info */}
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="font-semibold text-gray-800 text-sm">{user.name}</p>
                          <p className="text-gray-600 text-xs capitalize">{user.role || "User"}</p>
                        </div>

                        {/* Menu Items */}
                        <div className="py-1">
                          <Link
                            to="/profile"
                            className="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-200 group"
                            onClick={() => setMenuOpen(false)}
                          >
                            <User className="h-4 w-4 text-indigo-600 mr-3 group-hover:scale-110 transition-transform" />
                            <span>My Profile</span>
                          </Link>
                        <Link
  to="/dashboard"
  className="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-200 group"
  onClick={() => setMenuOpen(false)}
>
  <Home className="h-4 w-4 text-indigo-600 mr-3 group-hover:scale-110 transition-transform" />
  <span>Dashboard</span>
</Link>
                          <Link
                            to="/setting"
                            className="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-200 group"
                            onClick={() => setMenuOpen(false)}
                          >
                            <Settings className="h-4 w-4 text-indigo-600 mr-3 group-hover:scale-110 transition-transform" />
                            <span>Settings</span>
                          </Link>
                         
                        </div>

                        {/* Logout Section */}
                        <div className="border-t border-gray-100 pt-1">
                          <button
                            onClick={handleLogout}
                            className="flex items-center w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200 group"
                          >
                            <LogOut className="h-4 w-4 text-red-500 mr-3 group-hover:scale-110 transition-transform" />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                // Login Button when no user
                <div className="flex items-center space-x-3">
                  <Link
                    to="/login"
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      scrolled
                        ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
                        : "bg-white text-indigo-600 hover:bg-gray-100 shadow-sm"
                    }`}
                  >
                    Login
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-200/50 bg-white/95 backdrop-blur-xl animate-slideDown">
              <div className="py-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 text-sm font-medium transition-colors ${
                      location.pathname === item.path
                        ? "text-indigo-600 bg-indigo-50 border-r-2 border-indigo-600"
                        : "text-gray-700 hover:text-indigo-600 hover:bg-gray-50"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Mobile Search */}
                {user && (
                  <div className="px-4 py-3 border-t border-gray-100">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search..."
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Enhanced animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { 
              opacity: 0; 
              transform: translateY(-8px) scale(0.95); 
            }
            to { 
              opacity: 1; 
              transform: translateY(0) scale(1); 
            }
          }
          .animate-fadeIn {
            animation: fadeIn 0.2s ease-out;
          }

          @keyframes slideDown {
            from { 
              opacity: 0;
              transform: translateY(-10px);
            }
            to { 
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-slideDown {
            animation: slideDown 0.3s ease-out;
          }

          @keyframes pulse-slow {
            0%, 100% { opacity: 0.1; }
            50% { opacity: 0.2; }
          }
          .animate-pulse-slow {
            animation: pulse-slow 4s ease-in-out infinite;
          }

          @keyframes float-1 {
            0%, 100% { transform: translateY(0px) translateX(0px); }
            50% { transform: translateY(-10px) translateX(5px); }
          }
          .animate-float-1 {
            animation: float-1 6s ease-in-out infinite;
          }

          @keyframes float-2 {
            0%, 100% { transform: translateY(0px) translateX(0px); }
            50% { transform: translateY(-15px) translateX(-5px); }
          }
          .animate-float-2 {
            animation: float-2 8s ease-in-out infinite;
          }

          @keyframes float-3 {
            0%, 100% { transform: translateY(0px) translateX(0px); }
            50% { transform: translateY(-8px) translateX(8px); }
          }
          .animate-float-3 {
            animation: float-3 7s ease-in-out infinite;
          }
        `}
      </style>
    </>
  )
}