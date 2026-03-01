"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { api, setAuthToken } from "../../api/client.js"

const AuthCtx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = localStorage.getItem("token")
    const u = localStorage.getItem("user")
    if (t) {
      setToken(t)
      setAuthToken(t)
    }
    if (u) {
      try {
        setUser(JSON.parse(u))
      } catch {}
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password })
    setUser(data.user)
    setToken(data.token)
    setAuthToken(data.token)
    localStorage.setItem("token", data.token)
    localStorage.setItem("user", JSON.stringify(data.user))
    return data.user
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    setAuthToken(null)
    localStorage.removeItem("token")
    localStorage.removeItem("user")
  }

  return <AuthCtx.Provider value={{ user, token, loading, login, logout }}>{children}</AuthCtx.Provider>
}

export function useAuth() {
  return useContext(AuthCtx)
}
