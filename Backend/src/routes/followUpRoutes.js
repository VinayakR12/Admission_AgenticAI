// import express from "express";
// import FollowUp from "../models/Followup.js";
// import Student from "../models/Student.js";
// import { verifyToken } from "../middleware/auth.js"; // your existing JWT middleware

// const router = express.Router();

// // ✅ Add a new discussion or follow-up session
// router.post("/add", verifyToken, async (req, res) => {
//   try {
//     const { studentId, topic, summary, remarks, nextMeetingDate, mode } = req.body;
//     const facultyId = req.user.id; // from token

//     // Verify student-faculty mapping
//     const student = await Student.findById(studentId);
//     if (!student) return res.status(404).json({ message: "Student not found" });
//     if (student.assignedFaculty?.toString() !== facultyId)
//       return res.status(403).json({ message: "Unauthorized access" });

//     let followUp = await FollowUp.findOne({ student: studentId, faculty: facultyId });

//     if (!followUp) {
//       // Create new follow-up record for this student
//       followUp = new FollowUp({
//         student: studentId,
//         faculty: facultyId,
//         facultyName: req.user.name,
//         studentName: student.name,
//         department: req.user.department,
//         sessions: [{ topic, summary, remarks, nextMeetingDate, mode }],
//       });
//     } else {
//       // Add new session to existing record
//       followUp.sessions.push({ topic, summary, remarks, nextMeetingDate, mode });
//     }

//     await followUp.save();
//     res.status(200).json({ message: "Session added successfully", followUp });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });

// // ✅ Fetch all discussions for the logged-in faculty
// router.get("/faculty", verifyToken, async (req, res) => {
//   try {
//     const facultyId = req.user.id;
//     const followUps = await FollowUp.find({ faculty: facultyId })
//       .populate("student", "name email applicationId")
//       .sort({ updatedAt: -1 });
//     res.json(followUps);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ✅ Get discussion history for a specific student
// router.get("/student/:id", verifyToken, async (req, res) => {
//   try {
//     const facultyId = req.user.id;
//     const followUp = await FollowUp.findOne({
//       student: req.params.id,
//       faculty: facultyId,
//     });
//     if (!followUp) return res.status(404).json({ message: "No follow-up found" });
//     res.json(followUp);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// export default router;


import express from "express";
import { authenticateToken } from "../middleware/authMiddleware.js";
import {
  addFollowUp,  deleteSession,
  getFacultyFollowUps,
  getStudentFollowUp,
} from "../controllers/followUpController.js";

const router = express.Router();

// Routes
router.post("/add", authenticateToken, addFollowUp);
router.get("/faculty", authenticateToken, getFacultyFollowUps);
router.get("/student/:id", authenticateToken, getStudentFollowUp);
router.delete("/:sessionId", authenticateToken, deleteSession);



export default router;
