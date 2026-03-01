import { useAuth } from "./modules/auth/AuthContext.jsx";
import { Routes, Route, Navigate, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import Students from "./pages/Students.jsx";
import Upload from "./pages/Upload.jsx";
import Analytics from "./pages/Analytics.jsx";
// import Predictions from "./pages/Predictions.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import HomePage from "./pages/Home.jsx";
import Profile from "./components/Users/Profile.jsx";
import Register from "./components/Users/Register.jsx";
import Setting from "./components/ManageUsers/Setting.jsx";
import AddStdents from "./components/Users/AddStudent.jsx";
import FacultyInfo from "./components/ManageUsers/FacultyInfo.jsx";
import FacultyAllocatment from "./components/Users/FacultyAllocatment.jsx";
import FacultyDashboard from "./pages/FacultyDashboard.jsx";
import { setAuthToken } from "./api/client.js";
import Footer from "./components/Layout/Footer.jsx";
import Followup from "./components/Faculty/FacultyFollowUp.jsx";
import AI_Index from "./AI_Prediction/AI_Index.jsx";
import AI_Dashboard from "./AI_Prediction/AI_Dashboard.jsx";
import AI_Report from "./AI_Prediction/AI_Report.jsx";
import FacultyChatbot from "./components/Faculty/FacultyChatbot.jsx";
import SendNotice from "./components/Users/SendNotice.jsx";

export default function App() {
  const token = localStorage.getItem("token");
  if (token) {
    setAuthToken(token);
  }
  return (
    <>
      <div>
        <main className="main">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/setting" element={<Setting />} />
            <Route path="/addStudent" element={<AddStdents />} />
            <Route path="/staffInfo" element={<FacultyInfo />} />
            <Route path="/allotement" element={<FacultyAllocatment />} />
            <Route path="/" element={<HomePage />} />
            <Route path="/followup" element={<Followup />} />
            <Route path="/notice" element={<SendNotice />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/userdashboard"
              element={
                <ProtectedRoute>
                  {" "}
                  <FacultyDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/register"
              element={
                <ProtectedRoute>
                  <Register />
                </ProtectedRoute>
              }
            />
            <Route
              path="/students"
              element={
                <ProtectedRoute>
                  <Students />
                </ProtectedRoute>
              }
            />
            <Route
              path="/upload"
              element={
                <ProtectedRoute>
                  <Upload />
                </ProtectedRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <Analytics />
                </ProtectedRoute>
              }
            />
            <Route path="/prediction" element={<AI_Index />} />
            <Route path="/ai-dashboard" element={<AI_Dashboard />} />
            <Route path="/ai-chatbot" element={<FacultyChatbot />} />
            <Route path="/ai-report/:index" element={<AI_Report />} />
            <Route path="*" element={<div className="card">Not Found</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}
