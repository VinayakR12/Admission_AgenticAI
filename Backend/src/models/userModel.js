// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";

// const userSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   role: { type: String, enum: ["Faculty","Admin"], default: "Faculty" },
//   password: { type: String, required: true },
//   specification:{ type: String, required: true },
// }, { timestamps: true });

// // Hash password before saving
// userSchema.pre("save", async function(next) {
//   if (!this.isModified("password")) return next();
//   this.password = await bcrypt.hash(this.password, 10);
//   next();
// });

// export default mongoose.model("User", userSchema);


import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    empID: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, default:"faculty" },
    department: { type: String, required: true },
    designation: { type: String, required: true },
    experience: { type: Number, required: true },
    expertise: { type: [String], required: true },
    language: { type: [String], default: [] },
    region: { type: String, default: "India" },
    totalCapacity: { type: Number, required: true },
    currentAllocated: { type: Number, default: 0 },
    password: { type: String },
  },
  { timestamps: true }
);
userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

export default mongoose.model("User", userSchema);
