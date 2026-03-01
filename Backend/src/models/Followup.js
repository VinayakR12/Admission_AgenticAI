// import mongoose from "mongoose";

// const followUpSchema = new mongoose.Schema(
//   {
//     student: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Student",
//       required: true,
//     },
//     faculty: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     facultyName: { type: String, required: true },
//     studentName: { type: String, required: true },
//     department: { type: String },
    
//     // Array of all counseling sessions / discussions
//     sessions: [
//       {
//         date: { type: Date, default: Date.now },
//         mode: { type: String, enum: ["In-person", "Online"], default: "In-person" },
//         topic: { type: String, required: true },
//         summary: { type: String, required: true },
//         remarks: { type: String },
//         nextMeetingDate: { type: Date },
//       },
//     ],
//   },
//   { timestamps: true }
// );

// // Ensure one faculty cannot create follow-up for student not assigned to them
// followUpSchema.index({ student: 1, faculty: 1 }, { unique: true });

// export default mongoose.model("FollowUp", followUpSchema);
// models/Followup.js
import mongoose from "mongoose";

const followUpSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    faculty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    facultyName: { type: String, required: true },
    studentName: { type: String, required: true },
    studentPhone: { type: String, required: true }, // ✅ Added student phone
    applicationId: { type: String, required: true }, // ✅ Added application ID
    department: { type: String, required: true },
    assignedFacultyName: { type: String, required: true }, // ✅ Added assigned faculty name
    
    // Array of all counseling sessions / discussions
    sessions: [
      {
        date: { type: Date, default: Date.now },
        mode: { type: String, enum: ["In-person", "Online"], default: "In-person" },
        topic: { type: String, required: true },
        summary: { type: String, required: true },
        remarks: { type: String },
        nextMeetingDate: { type: Date },
      },
    ],
  },
  { timestamps: true }
);

// Ensure one faculty cannot create follow-up for student not assigned to them
followUpSchema.index({ student: 1, faculty: 1 }, { unique: true });

export default mongoose.model("FollowUp", followUpSchema);