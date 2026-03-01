// const express = require("express")
// const cors = require("cors")
// const morgan = require("morgan")
// const mongoose = require("mongoose")
// const path = require("path")
// require("dotenv").config()

// const app = express()

// app.use(cors({ origin: ["http://localhost:5173", "http://127.0.0.1:5173"], credentials: true }))
// app.use(express.json({ limit: "5mb" }))
// app.use(morgan("dev"))

// const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/agetic_ai"
// mongoose
//   .connect(MONGODB_URI)
//   .then(() => console.log("[v0] MongoDB connected"))
//   .catch((err) => console.error("[v0] MongoDB error", err.message))

// app.get("/api/health", (req, res) => res.json({ ok: true, service: "Agetic AI Backend" }))

// app.use("/api/auth", require("./src/routes/auth"))
// app.use("/api/students", require("./src/routes/students"))
// app.use("/api/analytics", require("./src/routes/analytics"))
// app.use("/api/messages", require("./src/routes/messages"))
// app.use("/api/ai", require("./src/routes/ai"))

// const PORT = process.env.PORT || 5000
// app.listen(PORT, () => console.log(`[v0] Backend running on http://localhost:${PORT}`))


import dotenv from "dotenv";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import axios from "axios";
dotenv.config();
const PORT = process.env.PORT || 5000;

connectDB();


app.listen(PORT, () => console.log(`🚀 Agetic AI Backend running on port ${PORT}`));
