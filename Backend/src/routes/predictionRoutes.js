import express from "express";
const router = express.Router();
import { runAdmissionPrediction } from "../controllers/predictionController.js";
// import { authenticateToken } from "../middleware/authMiddleware.js";

router.post("/run-prediction", runAdmissionPrediction);

export default router;