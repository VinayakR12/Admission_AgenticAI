"use client"

import { useEffect, useState } from "react"
import { api } from "../api/client.js"
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

export default function Analytics() {
  const [data, setData] = useState(null)
  useEffect(() => {
    api
      .get("/analytics/dashboard")
      .then(({ data }) => setData(data))
      .catch(() => {})
  }, [])
  const chartData = data?.trend || [
    { name: "Week 1", value: 10 },
    { name: "Week 2", value: 16 },
    { name: "Week 3", value: 22 },
    { name: "Week 4", value: 18 },
  ]
  return (
    <div className="grid" style={{ gap: 14 }}>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Applications Trend</h3>
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={chartData}>
              <Line type="monotone" dataKey="value" stroke="#22a3ff" strokeWidth={3} />
              <CartesianGrid stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="name" stroke="#9fb2cc" />
              <YAxis stroke="#9fb2cc" />
              <Tooltip
                contentStyle={{ background: "#0f1a2b", border: "1px solid rgba(255,255,255,0.08)", color: "#e6edf6" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
