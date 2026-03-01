import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import followUpRoutes from "./routes/followUpRoutes.js";
import predictionRoutes from "./routes/predictionRoutes.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/followups", followUpRoutes);
app.use("/api/prediction", predictionRoutes);
app.get("/api/protected", (req, res) => res.json({ message: "Protected route active!" }));

export default app;
