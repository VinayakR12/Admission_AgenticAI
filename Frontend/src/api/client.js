// src/api/client.js
import axios from "axios"

const baseURL = import.meta?.env?.VITE_API_BASE_URL || "http://localhost:5000/api"

export const api = axios.create({
  baseURL,
})

// Utility to set or remove the auth token
export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`
  } else {
    delete api.defaults.headers.common["Authorization"]
  }
}

// ✅ Proper logout logic (exported so Header.jsx can use it)
export function logoutUser() {
  try {
    // Remove stored auth info
    localStorage.removeItem("token")
    localStorage.removeItem("user")

    // Clear auth header
    setAuthToken(null)
    window.location.href = "/login"
  } catch (err) {
    console.error("Logout error:", err)
  }
}
