import express from "express";
import multer from "multer";
import {
  uploadCSV,
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", authenticateToken, upload.single("csvFile"), uploadCSV);
router.get("/", authenticateToken, getStudents);
router.get("/:id", authenticateToken, getStudentById);
router.post("/", authenticateToken, createStudent);
router.put("/:id", authenticateToken, updateStudent);
router.delete("/:id", authenticateToken, deleteStudent);

export default router;
