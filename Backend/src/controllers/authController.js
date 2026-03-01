import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import bcrypt from "bcryptjs";

// export const registerUser = async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;
//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(400).json({ error: "User already exists" });

//     const user = new User({ name, email, password, role: role || "faculty" });
//     await user.save();

//     const token = jwt.sign(
//       { id: user._id, email: user.email, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "24h" }
//     );

//     res.status(201).json({
//       message: "User created successfully",
//       token,
//       user: { id: user._id, name: user.name, email: user.email, role: user.role },
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };


// Create new user
// export const addUser = async (req, res) => {
//   try {
//     const { name, email, role, password, department } = req.body;

//     if (!name || !email || !role || !password) {
//       return res.status(400).json({ message: "All fields are required." });
//     }

//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(400).json({ message: "User already exists." });

//     const newUser = await User.create({ name, email, role, password,department });
//     res.status(201).json({ message: "User added successfully", user: newUser });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    // Create JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    // Send response
    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// Add new faculty
export const addUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ message: "Faculty added successfully", user });
  } catch (error) {
    console.error("Add Faculty Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get all faculty
export const getUser = async (req, res) => {
  try {
    const faculties = await User.find().sort({ createdAt: -1 });
    res.json(faculties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update faculty
export const updateFaculty = async (req, res) => {
  try {
    const faculty = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!faculty) return res.status(404).json({ message: "Faculty not found" });
    res.json({ message: "Faculty updated successfully", faculty });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// export const updatePassword = async (req, res) => {
//   try {
//     const { password } = req.body;
//     const userId = req.params.id;

//     // Find user
//     const user = await User.findById(userId);
//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Update password and let the pre-save middleware hash it
//     user.password = password; // Set plain text password
//     await user.save(); // This will trigger the pre-save middleware to hash it

//     res.json({ message: "Password updated successfully" });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
// controllers/authController.js - Only updatePassword function
// Delete faculty
export const updatePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.params.id;

    // Validate input
    if (!currentPassword || !newPassword) {
      console.log('❌ Missing fields - currentPassword:', !!currentPassword, 'newPassword:', !!newPassword);
      return res.status(400).json({ message: "Current password and new password are required" });
    }
    // Find user
    const user = await User.findById(userId);
    
    if (!user) {
      console.log('❌ User not found in database');
      return res.status(404).json({ message: "User not found" });
    }

    

    // Verify current password
    console.log('🔐 Comparing current password...');
    const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password);
    console.log('🔑 Password comparison result:', isCurrentPasswordValid);

    if (!isCurrentPasswordValid) {
      console.log('❌ Current password does not match');
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    user.password = newPassword;
    
    await user.save();
    
    console.log('✅ Password updated successfully!');
    
    res.json({ message: "Password updated successfully" });

  } catch (error) {
    console.error('💥 [ERROR] Password update failed:');
    
    // Check for specific error types
    if (error.name === 'CastError') {
      console.error('🗄️ MongoDB CastError - Invalid ID format');
      return res.status(400).json({ message: "Invalid user ID format" });
    }
    
    if (error.name === 'ValidationError') {
      console.error('📋 Mongoose validation error:', error.errors);
      return res.status(400).json({ message: "Validation failed", errors: error.errors });
    }

    res.status(500).json({ 
      message: "Internal server error",
      error: error.message 
    });
  }
};


export const deleteFaculty = async (req, res) => {
  try {
    const faculty = await User.findByIdAndDelete(req.params.id);
    if (!faculty) return res.status(404).json({ message: "Faculty not found" });
    res.json({ message: "Faculty deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
