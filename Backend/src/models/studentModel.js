import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  applicationId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  dob: { type: Date, required: true },
  category: { type: String, required: true },
  nationality: { type: String, default: "Indian" },

  address: {
    street: { type: String },
    city: { type: String },
    district: { type: String },
    state: { type: String },
    pincode: { type: String },
  },

  previousCollege: {
    name: { type: String },
    address: { type: String },
  },

  sscPercentage: { type: Number, required: true },
  hscPercentage: { type: Number, required: true },
  cetPercentile: { type: Number, default :0 },
  jeeScore: { type: Number, default: 0 },
  boardType: { type: String },

  familyIncome: { type: Number },
  parentOccupation: { type: String },

  preferredDepartment1: { type: String, required: true },
  preferredDepartment2: { type: String },
  interest: { type: String },

  hostelRequired: { type: Boolean, default: false },
  transportMode: { type: String, enum: ["Private", "Bus", "Other"], default: "Private" },
  languagePreference: { type: String, default: "Marathi" },

  assignedFaculty: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: "Unassigned" },
  assignedFacultyName: { type:"String" ,default: null },

  applicationStatus: {
    type: String,
    enum: ["Pending", "Provisional", "Confirmed", "Rejected"],
    default: "Pending",
  },

  admissionYear: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },

  
});
studentSchema.index({ email: 1, admissionYear: 1 }, { unique: true });
studentSchema.index({ applicationId: 1, admissionYear: 1 }, { unique: true });

export default mongoose.model("Student", studentSchema);

