import FollowUp from "../models/Followup.js";
import Student from "../models/studentModel.js";

export const addFollowUp = async (req, res) => {
  console.log("Backend user data:", req.user);

  try {
    const { studentId, topic, summary, remarks, nextMeetingDate, mode } =
      req.body;
    const facultyId = req.user.id;

    console.log("Processing follow-up for student:", studentId);

    const student = await Student.findById(studentId);
    if (!student) {
      console.log("Student not found with ID:", studentId);
      return res.status(404).json({ message: "Student not found" });
    }

    // Check if student is assigned to this faculty
    if (student.assignedFaculty?.toString() !== facultyId) {
      console.log("Unauthorized access - Student not assigned to faculty");
      return res
        .status(403)
        .json({ message: "Unauthorized access - Student not assigned to you" });
    }

    console.log("Student found:", {
      name: student.name,
      phone: student.phone,
      applicationId: student.applicationId,
      assignedFacultyName: student.assignedFacultyName,
    });

    // Check if follow-up document already exists
    let followUp = await FollowUp.findOne({
      student: studentId,
      faculty: facultyId,
    });

    if (!followUp) {
      // Create new follow-up document with all student data
      followUp = new FollowUp({
        student: studentId,
        faculty: facultyId,
        facultyName: student.assignedFacultyName,
        studentName: student.name,
        studentPhone: student.phone, // ✅ Save student phone
        applicationId: student.applicationId, // ✅ Save application ID
        department: req.user.department || student.preferredDepartment1,
        assignedFacultyName: student.assignedFacultyName || req.user.name, // ✅ Save assigned faculty name
        sessions: [
          {
            topic,
            summary,
            remarks,
            nextMeetingDate: nextMeetingDate
              ? new Date(nextMeetingDate)
              : undefined,
            mode,
          },
        ],
      });
      console.log("Creating new follow-up document");
    } else {
      // Add session to existing follow-up
      followUp.sessions.push({
        topic,
        summary,
        remarks,
        nextMeetingDate: nextMeetingDate
          ? new Date(nextMeetingDate)
          : undefined,
        mode,
      });
      console.log("Adding session to existing follow-up");
    }

    await followUp.save();
    console.log("Follow-up saved successfully with ID:", followUp._id);

    res.status(200).json({
      message: "Session added successfully",
      followUp: {
        _id: followUp._id,
        studentName: followUp.studentName,
        studentPhone: followUp.studentPhone,
        applicationId: followUp.applicationId,
        sessions: followUp.sessions,
      },
    });
  } catch (err) {
    console.error("Error in addFollowUp:", err);
    res.status(500).json({
      message: "Server error",
      error: err.message,
      details: err.errors,
    });
  }
};

// ✅ Fetch all discussions for the logged-in faculty
export const getFacultyFollowUps = async (req, res) => {
  try {
    const facultyId = req.user.id;
    console.log("Fetching all follow-ups for faculty:", facultyId);

    const followUps = await FollowUp.find({ faculty: facultyId })
      .populate(
        "student",
        "name email applicationId phone preferredDepartment1 cetPercentile assignedFacultyName",
      )
      .sort({ updatedAt: -1 });

    console.log(`Found ${followUps.length} follow-up documents`);
    res.json(followUps);
  } catch (err) {
    console.error("Error in getFacultyFollowUps:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get discussion history for a specific student
export const getStudentFollowUp = async (req, res) => {
  try {
    const facultyId = req.user.id;
    const studentId = req.params.id;

    console.log(
      "Fetching follow-ups for student:",
      studentId,
      "faculty:",
      facultyId,
    );

    const followUp = await FollowUp.findOne({
      student: studentId,
      faculty: facultyId,
    }).populate(
      "student",
      "name email applicationId phone preferredDepartment1 cetPercentile assignedFacultyName",
    );

    if (!followUp) {
      console.log("No follow-up document found for this student-faculty pair");
      return res.status(404).json({
        message: "No follow-up records found",
        sessions: [],
      });
    }

    console.log("Found follow-up with", followUp.sessions.length, "sessions");
    res.json(followUp);
  } catch (err) {
    console.error("Error in getStudentFollowUp:", err);
    res.status(500).json({ message: err.message });
  }
};

export const deleteSession = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const facultyId = req.user.id;

    console.log("Deleting session:", sessionId, "for faculty:", facultyId);

    // Find the follow-up document for this faculty that contains the session
    const followUp = await FollowUp.findOne({
      faculty: facultyId,
      "sessions._id": sessionId,
    });

    if (!followUp) {
      console.log("Session not found in any follow-up document");
      return res.status(404).json({ message: "Session not found" });
    }

    // Filter out the session to delete
    const originalLength = followUp.sessions.length;
    followUp.sessions = followUp.sessions.filter(
      (s) => s._id.toString() !== sessionId,
    );

    if (followUp.sessions.length === originalLength) {
      console.log("Session ID not found in sessions array");
      return res.status(404).json({ message: "Session not found" });
    }

    await followUp.save();

    console.log("Session deleted successfully");
    res.json({ message: "Session deleted successfully" });
  } catch (err) {
    console.error("Error deleting session:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
