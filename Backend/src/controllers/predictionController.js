import axios from "axios";
import Student from "../models/studentModel.js";

export const runAdmissionPrediction = async (req, res) => {
  const branchMapping = {
    "Computer Science": "Computer Science & Engineering",

    "CSE-AIML": 
      "Computer Science & Engineering (Artificial Intelligence & Machine Learning)",

    "CSE-Datascience": "Computer Science & Engineering (Data Science)",

    "Civil Engineering": "Civil Engineering",

    "Mechanical Engineering": "Mechanical Engineering",

    "Electronics and Telecommunication":
      "Electronics & Telecommunication Engineering",

    "Chemical Engineering": "Chemical Engineering",
  };

  try {
    const students = await Student.find({});

    if (!students.length) {
      return res.status(400).json({ message: "No students found" });
    }

    const formattedData = students.map((s) => ({
      student_name: s.name || "Unknown",
      mobile_number: s.phone || "",
      gender: s.gender || "male",
      admission_category: s.category || "Open",
      // branch: s.preferredDepartment1 || "Not Selected",
      branch: branchMapping[s.preferredDepartment1] || "unknown",
      district: s.address?.district || "Unknown",
      taluka: s.address?.city || "Unknown",
      mht_cet_score: s.cetPercentile || 0,
      jee_score: s.jeeScore || 0,
      choice_factors: s.interest || "Not Provided",
      awareness_source: "Unknown",
      visited_before: "Yes",
      admission_experience: "Not Provided",
      future_plans: s.interest || "Not Provided",
      attended_seminar: "Yes",
      accommodation: s.hostelRequired ? "Yes" : "No",
      transport_mode: s.transportMode || "Two Wheelers",
      other_suggestions: "Everything is good",
    }));
    console.log("my data is ", formattedData);
    // Call Flask
    const flaskResponse = await axios.post(
      "http://127.0.0.1:3000/api/predict-from-db",
      formattedData,
    );

    // Just return success

    res.json(flaskResponse.data);
    console.log("my flask data is ", flaskResponse.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Prediction failed" });
  }
};
