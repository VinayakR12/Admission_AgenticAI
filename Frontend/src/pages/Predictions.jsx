"use client"

import { useState } from "react"
import { api } from "../api/client.js"

export default function Predictions() {
  const [features, setFeatures] = useState({ marks: "", attendance: "", extracurricular: "" })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const predict = async (e) => {
    e.preventDefault()
    setLoading(true)
    setResult(null)
    try {
      const { data } = await api.post("/ai/predict-admission", features)
      setResult(data)
    } finally {
      setLoading(false)
    }
  }

  const setField = (k) => (e) => setFeatures((prev) => ({ ...prev, [k]: e.target.value }))

  return (
    <div className="card" style={{ maxWidth: 600 }}>
      <h3 style={{ marginTop: 0 }}>Admission Probability</h3>
      <form onSubmit={predict} className="grid">
        <input className="input" placeholder="Marks (0-100)" value={features.marks} onChange={setField("marks")} />
        <input
          className="input"
          placeholder="Attendance (0-100)"
          value={features.attendance}
          onChange={setField("attendance")}
        />
        <input
          className="input"
          placeholder="Extracurricular (0-100)"
          value={features.extracurricular}
          onChange={setField("extracurricular")}
        />
        <button className="btn" disabled={loading}>
          {loading ? "Predicting..." : "Predict"}
        </button>
      </form>
      {result && (
        <div style={{ marginTop: 12 }}>
          <div>
            Probability: <span className="badge">{Math.round(result.probability * 100)}%</span>
          </div>
          <div className="muted" style={{ marginTop: 6 }}>
            {result.explanation}
          </div>
        </div>
      )}
    </div>
  )
}
