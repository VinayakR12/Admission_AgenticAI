import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Eye, EyeOff, Brain, Lock, Mail } from "lucide-react"
import toast, { Toaster } from "react-hot-toast"
import { api, setAuthToken } from "../api/client"
import  SimpleHeader from "../components/Layout/SimpleHeader"
function LoadingSpinner({ size = "sm", className = "" }) {
  const spinnerSize = size === "sm" ? "h-4 w-4" : "h-6 w-6"
  return (
    <svg
      className={`animate-spin text-white ${spinnerSize} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v8H4z"
      ></path>
    </svg>
  )
}

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({ email: "", password: "" })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const res = await api.post("/auth/login", formData)

      const { token, user } = res.data
      localStorage.setItem("token", token)
      localStorage.setItem("user", JSON.stringify(user))

      setAuthToken(token)
      console.log("log : ",user,token)

      toast.success("Login successful!", {
        position: "top-right",
        style: {
          background: "#10b981",
          color: "#fff",
          borderRadius: "10px",
          padding: "10px 16px",
        },
      })

      setTimeout(() => {
        if(user.role=="Faculty"){
navigate("/userdashboard")
        }else{navigate("/dashboard")}
        
        window.location.reload()
      }, 200)
    } catch (error) {
      toast.error(
        error.response?.data?.error || "Login failed. Please try again.",
        {
          position: "top-right",
          style: { background: "#ef4444", color: "#fff" },
        }
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
    <SimpleHeader />
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-100 to-indigo-200 flex items-center justify-center px-4 sm:px-6 lg:px-8 animate-gradient-x">
      <Toaster />
      <div className="max-w-md w-full backdrop-blur-sm bg-white/60 shadow-xl rounded-3xl p-8 border border-white/30">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center space-x-3">
            <Brain className="h-12 w-12 text-indigo-600 animate-bounce" />
            <div>
              <h1 className="text-2xl font-extrabold text-gray-800">
                Agentic AI
              </h1>
              <p className="text-sm text-gray-600">DYPCET Kolhapur</p>
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-800">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Access the intelligent admission system
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-indigo-400" />
            <input
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="admin@dypcet.edu.in"
              className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-300 bg-white/70 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-indigo-400" />
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-300 bg-white/70 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <LoadingSpinner size="sm" className="mr-2" />
            ) : (
              "Sign in"
            )}
          </button>
        </form>
      </div>

      {/* Gradient Animation */}
      <style>{`
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 10s ease infinite;
        }
      `}</style>
    </div>
    </>
  )
}
