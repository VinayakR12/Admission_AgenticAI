import Student from "../models/studentModel.js";
import { parseStudentCSV } from "../utils/csvProcessor.js";

// =======================
// Upload CSV & Insert Students
// =======================
export const uploadCSV = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const admissionYear = req.body.academicYear || "2025";

    const { results, errors, rowCount } = await parseStudentCSV(
      req.file.path,
      admissionYear,
    );

    let insertedCount = 0;

    for (const data of results) {
      // Ensure unique record per email or applicationId per academic year
      // const exists = await Student.findOne({
      //   $or: [
      //     { email: data.email },
      //     { applicationId: data.applicationId }
      //   ],
      //   academicYear,
      // });
      const exists = await Student.findOne({
        $or: [
          { email: data.email, admissionYear },
          { applicationId: data.applicationId, admissionYear },
        ],
      });

      if (!exists) {
        const student = new Student(data);
        await student.save();
        insertedCount++;
      }
    }

    res.json({
      message: "CSV processed successfully",
      totalRows: rowCount,
      validRows: results.length,
      insertedRows: insertedCount,
      invalidRows: errors.length,
      errors: errors.slice(0, 10), // show first 10 errors
    });
  } catch (error) {
    console.error("CSV Upload Error:", error);
    res.status(500).json({ error: error.message });
  }
};

// =======================
// Get All Students
// =======================
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// =======================
// Get Student by ID
// =======================
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// =======================
// Create Student (Manual)
// =======================
export const createStudent = async (req, res) => {
  try {
    const exists = await Student.findOne({
      $or: [
        { email: req.body.email },
        { applicationId: req.body.applicationId },
      ],
      academicYear: req.body.academicYear,
    });

    if (exists)
      return res
        .status(400)
        .json({ error: "Student already exists for this academic year" });

    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// =======================
// Update Student by ID
// =======================
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// =======================
// Delete Student by ID
// =======================
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
