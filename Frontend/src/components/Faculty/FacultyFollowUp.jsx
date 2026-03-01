// FacultyFollowUp.jsx
import React, { useEffect, useState } from "react";
import { Sidebar } from "../Layout/Sidebar";
import { Header } from "../Layout/Header";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  MessageSquarePlus,
  Users,
  CalendarDays,
  UserSearch,
  Clock,
  Video,
  User,
  BookOpen,
  TrendingUp,
  Mail,
  Phone,
  IdCard,
  Smartphone,
  Trash2,
  Edit3,
  MoreVertical,
  Plus,
  Filter,
  Search,
  BarChart3,
  Target,
} from "lucide-react";

const FacultyFollowUp = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [followUps, setFollowUps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showStatus, setShowStatus] = useState(false);
  const [activeTab, setActiveTab] = useState("sessions");
  const [newSession, setNewSession] = useState({
    topic: "",
    summary: "",
    remarks: "",
    nextMeetingDate: "",
    mode: "In-person",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [sessionFilter, setSessionFilter] = useState("all");

  const API_BASE = "http://localhost:5000/api";

  // ✅ Load current user from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      console.log("Current user loaded:", storedUser);
      setCurrentUser(storedUser);
    } else {
      toast.error("User not found. Please log in again.");
    }
  }, []);

  // ✅ Fetch students assigned to the faculty
  useEffect(() => {
    if (!currentUser?.id) {
      console.log("Waiting for user ID...");
      return;
    }

    const fetchStudents = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("token");
        console.log("Fetching students for faculty ID:", currentUser.id);

        const res = await fetch(`${API_BASE}/students`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          throw new Error(`Failed to fetch students: ${res.status}`);
        }

        const data = await res.json();
        console.log("All students from API:", data);

        // Filter students where assignedFaculty matches current user's ID
        const filteredStudents = data.filter((student) => {
          const isAssigned = student.assignedFaculty === currentUser.id;
          console.log(`Student ${student.name} - Assigned: ${isAssigned}`, {
            studentAssignedFaculty: student.assignedFaculty,
            currentUser: currentUser.id,
          });
          return isAssigned;
        });

        console.log("Filtered students for faculty:", filteredStudents);
        setStudents(filteredStudents);

        if (filteredStudents.length > 0) {
          setSelectedStudent(filteredStudents[0]);
          fetchFollowUps(filteredStudents[0]._id);
        } else {
          console.log("No students assigned to this faculty");
        }
      } catch (error) {
        console.error("Error fetching students:", error);
        toast.error("Failed to load students. Check console for details.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [currentUser]);

  // ✅ Fetch follow-up sessions for selected student
  const fetchFollowUps = async (studentId) => {
    try {
      console.log("Fetching follow-ups for student:", studentId);
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE}/followups/student/${studentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        if (res.status === 404) {
          console.log("No follow-ups found (404) - setting empty array");
          setFollowUps([]);
          return;
        }
        throw new Error(`Failed to fetch follow-ups: ${res.status}`);
      }

      const data = await res.json();
      console.log("Follow-ups data received:", data);
      setFollowUps(data.sessions || []);
    } catch (error) {
      console.error("Fetch follow-ups error:", error);
      toast.error("Unable to fetch follow-up records");
      setFollowUps([]);
    }
  };


  // ✅ Add a new follow-up session and trigger email via n8n
  const handleAddSession = async () => {
    if (!selectedStudent) {
      toast.warn("Please select a student first");
      return;
    }

    if (!newSession.topic.trim() || !newSession.summary.trim()) {
      toast.warn("Please fill topic and summary fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");

       if (showStatus && selectedStudent.applicationStatus) {
      await fetch(`${API_BASE}/students/${selectedStudent._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          applicationStatus: selectedStudent.applicationStatus,
        }),
      });
    }

      // Prepare payload for backend
      const payload = {
        studentId: selectedStudent._id,
        assignedFacultyName:
          currentUser.assignedFacultyName || currentUser.name,
        topic: newSession.topic,
        summary: newSession.summary,
        remarks: newSession.remarks,
        nextMeetingDate: newSession.nextMeetingDate,
        mode: newSession.mode,
      };

      console.log("Sending follow-up data to backend:", payload);

      // Add session to backend
      const res = await fetch(`${API_BASE}/followups/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("Backend response:", data);

      if (res.ok) {
        toast.success("Follow-up session added successfully!");

        // Refresh sessions list
        fetchFollowUps(selectedStudent._id);

        // Trigger n8n webhook to send email
        try {
          const webhookUrl =
            "https://vinayakr.app.n8n.cloud/webhook-test/admission-feedback"; // <-- replace with your webhook URL

          const emailPayload = {
            student: {
              name: selectedStudent.name,
              email: selectedStudent.email,
            },
            faculty: {
              name: currentUser.assignedFacultyName || currentUser.name,
            },
            session: {
              topic: newSession.topic,
              mode: newSession.mode,
              nextMeetingDate: newSession.nextMeetingDate,
            },
          };

          const webhookRes = await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(emailPayload),
          });

          if (!webhookRes.ok) {
            console.error("n8n webhook failed:", await webhookRes.text());
          } else {
            console.log("Email triggered via n8n successfully");
          }
        } catch (err) {
          console.error("Error calling n8n webhook:", err);
        }

        // Reset form
        setNewSession({
          topic: "",
          summary: "",
          remarks: "",
          nextMeetingDate: "",
          mode: "In-person",
        });
      } else {
        toast.error(data.message || "Failed to add session");
      }
    } catch (error) {
      console.error("Add session error:", error);
      toast.error("Server connection failed");
    }
  };

  // ✅ Delete a follow-up session
  const handleDeleteSession = async (sessionId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this session? This action cannot be undone.",
      )
    ) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${API_BASE}/followups/${sessionId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        toast.success("Session deleted successfully!");
        // Refresh the follow-ups list
        fetchFollowUps(selectedStudent._id);
      } else {
        const data = await res.json();
        toast.error(data.message || "Failed to delete session");
      }
    } catch (error) {
      console.error("Delete session error:", error);
      toast.error("Server connection failed");
    }
  };

  // Filter sessions based on search and filter criteria
  const filteredSessions = followUps.filter((session) => {
    const matchesSearch =
      session.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.summary.toLowerCase().includes(searchTerm.toLowerCase());

    const now = new Date();
    const sessionDate = new Date(session.nextMeetingDate);

    switch (sessionFilter) {
      case "upcoming":
        return matchesSearch && session.nextMeetingDate && sessionDate > now;
      case "past":
        return (
          matchesSearch && (!session.nextMeetingDate || sessionDate <= now)
        );
      case "online":
        return matchesSearch && session.mode === "Online";
      case "in-person":
        return matchesSearch && session.mode === "In-person";
      default:
        return matchesSearch;
    }
  });

  // Stats calculation
  const stats = {
    totalStudents: students.length,
    totalSessions: followUps.length,
    upcomingSessions: followUps.filter(
      (f) => f.nextMeetingDate && new Date(f.nextMeetingDate) > new Date(),
    ).length,
    onlineSessions: followUps.filter((f) => f.mode === "Online").length,
    completionRate:
      students.length > 0
        ? Math.round((followUps.length / (students.length * 2)) * 100)
        : 0, // Assuming 2 sessions per student as target
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="flex-1 p-6 overflow-y-auto">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
                    <MessageSquarePlus className="w-6 h-6 text-white" />
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900">
                    Student Counseling & Follow-ups
                  </h1>
                </div>
                <p className="text-gray-600">
                  Manage mentorship sessions and track student progress
                </p>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-3">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200/60 text-center min-w-28 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-blue-600">
                    {stats.totalStudents}
                  </div>
                  <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
                    <Users className="w-3 h-3" />
                    Students
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200/60 text-center min-w-28 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-green-600">
                    {stats.totalSessions}
                  </div>
                  <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
                    <BarChart3 className="w-3 h-3" />
                    Sessions
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200/60 text-center min-w-28 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-purple-600">
                    {stats.completionRate}%
                  </div>
                  <div className="text-sm text-gray-600">Progress</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Student List - Left Sidebar */}
            <div className="xl:col-span-1 space-y-6">
              {/* Students Card */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    My Students
                  </h2>
                  <span className="bg-blue-100 text-blue-600 px-2.5 py-1 rounded-full text-sm font-medium">
                    {students.length}
                  </span>
                </div>

                {/* Search Bar */}
                <div className="relative mb-4">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search students..."
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-gray-50/50"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                {loading ? (
                  <div className="space-y-3">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-12 bg-gray-200 rounded-lg"></div>
                      </div>
                    ))}
                  </div>
                ) : students.length > 0 ? (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {students
                      .filter(
                        (student) =>
                          student.name
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase()) ||
                          student.applicationId
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase()),
                      )
                      .map((student) => (
                        <div
                          key={student._id}
                          className={`p-4 rounded-xl cursor-pointer transition-all duration-200 border-2 ${
                            selectedStudent?._id === student._id
                              ? "border-blue-500 bg-gradient-to-r from-blue-50 to-blue-100/50 shadow-md"
                              : "border-gray-100 bg-white hover:border-blue-300 hover:shadow-md"
                          }`}
                          onClick={() => {
                            console.log("Selected student:", student);
                            setSelectedStudent(student);
                            fetchFollowUps(student._id);
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md">
                                {student.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900 text-sm">
                                  {student.name}
                                </h3>
                                <p className="text-xs text-gray-600">
                                  {student.preferredDepartment1}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-semibold text-blue-600">
                                {student.cetPercentile}%
                              </p>
                              <p className="text-xs text-gray-500">CET</p>
                            </div>
                          </div>
                          {/* Student contact info */}
                          <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                            <Smartphone className="w-3 h-3" />
                            <span>{student.phone}</span>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <UserSearch className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">
                      No students assigned yet
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Students will appear here when assigned to you
                    </p>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
            </div>

            {/* Main Content Area */}
            <div className="xl:col-span-3">
              {selectedStudent ? (
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 overflow-hidden backdrop-blur-sm">
                  {/* Student Header */}
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>

                    <div className="flex items-center justify-between relative z-10">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg border border-white/30">
                          {selectedStudent.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold">
                            {selectedStudent.name}
                          </h2>
                          <div className="flex items-center gap-4 mt-1 text-blue-100">
                            <span className="flex items-center gap-1">
                              <BookOpen className="w-4 h-4" />
                              {selectedStudent.preferredDepartment1}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <IdCard className="w-4 h-4" />
                              {selectedStudent.applicationId}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Smartphone className="w-4 h-4" />
                              {selectedStudent.phone}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm border border-white/30">
                          {selectedStudent.applicationStatus}
                        </div>
                        <div className="text-xs text-blue-200 mt-1">
                          CET: {selectedStudent.cetPercentile}%
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="border-b border-gray-200 bg-gray-50/50">
                    <div className="flex space-x-8 px-6">
                      <button
                        className={`py-4 px-1 font-medium text-sm border-b-2 transition-all duration-200 ${
                          activeTab === "sessions"
                            ? "border-blue-500 text-blue-600"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                        onClick={() => setActiveTab("sessions")}
                      >
                        <CalendarDays className="w-4 h-4 inline mr-2" />
                        Counseling Sessions ({followUps.length})
                      </button>
                      <button
                        className={`py-4 px-1 font-medium text-sm border-b-2 transition-all duration-200 ${
                          activeTab === "profile"
                            ? "border-blue-500 text-blue-600"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                        onClick={() => setActiveTab("profile")}
                      >
                        <User className="w-4 h-4 inline mr-2" />
                        Student Profile
                      </button>
                    </div>
                  </div>

                  {/* Tab Content */}
                  <div className="p-6">
                    {activeTab === "sessions" && (
                      <div className="space-y-6">
                        {/* Session Controls */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-blue-600" />
                            Session History
                          </h3>

                          <div className="flex flex-wrap gap-3">
                            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                              <button
                                className={`px-3 py-1.5 text-sm rounded-md transition-all duration-200 ${
                                  sessionFilter === "all"
                                    ? "bg-white text-blue-600 shadow-sm"
                                    : "text-gray-600 hover:text-gray-900"
                                }`}
                                onClick={() => setSessionFilter("all")}
                              >
                                All
                              </button>
                              {/* <button
                                className={`px-3 py-1.5 text-sm rounded-md transition-all duration-200 ${
                                  sessionFilter === "upcoming" 
                                    ? "bg-white text-orange-600 shadow-sm" 
                                    : "text-gray-600 hover:text-gray-900"
                                }`}
                                onClick={() => setSessionFilter("upcoming")}
                              >
                                Upcoming
                              </button> */}
                              <button
                                className={`px-3 py-1.5 text-sm rounded-md transition-all duration-200 ${
                                  sessionFilter === "online"
                                    ? "bg-white text-green-600 shadow-sm"
                                    : "text-gray-600 hover:text-gray-900"
                                }`}
                                onClick={() => setSessionFilter("online")}
                              >
                                Online
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Session History */}
                        {filteredSessions.length > 0 ? (
                          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                            {filteredSessions.map((session, index) => (
                              <SessionCard
                                key={session._id || index}
                                session={session}
                                onDelete={handleDeleteSession}
                              />
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-12 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-2xl border-2 border-dashed border-gray-300">
                            <CalendarDays className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500 text-lg font-medium">
                              No sessions found
                            </p>
                            <p className="text-sm text-gray-400 mt-1">
                              {sessionFilter !== "all"
                                ? `No ${sessionFilter} sessions match your criteria`
                                : "Start by adding your first counseling session"}
                            </p>
                          </div>
                        )}

                        {/* Add New Session Form */}
                        <div className="border-t pt-6">
                          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <MessageSquarePlus className="w-5 h-5 text-green-600" />
                            Add New Counseling Session
                          </h3>

                          <div className="bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-2xl p-6 border border-gray-200/60">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Session Topic *
                                </label>
                                <input
                                  type="text"
                                  placeholder="e.g., Academic Progress Review, Career Guidance..."
                                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white/70"
                                  value={newSession.topic}
                                  onChange={(e) =>
                                    setNewSession({
                                      ...newSession,
                                      topic: e.target.value,
                                    })
                                  }
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Meeting Mode
                                </label>
                                <select
                                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white/70"
                                  value={newSession.mode}
                                  onChange={(e) =>
                                    setNewSession({
                                      ...newSession,
                                      mode: e.target.value,
                                    })
                                  }
                                >
                                  <option value="In-person">In-person</option>
                                  <option value="Online">Online</option>
                                  <option value="Phone">Phone</option>
                                </select>
                              </div>

                              <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Session Summary *
                                </label>
                                <textarea
                                  placeholder="Detailed discussion points, outcomes, and key takeaways..."
                                  rows="3"
                                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white/70"
                                  value={newSession.summary}
                                  onChange={(e) =>
                                    setNewSession({
                                      ...newSession,
                                      summary: e.target.value,
                                    })
                                  }
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Next Meeting Date
                                </label>
                                <input
                                  type="date"
                                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white/70"
                                  value={newSession.nextMeetingDate}
                                  onChange={(e) =>
                                    setNewSession({
                                      ...newSession,
                                      nextMeetingDate: e.target.value,
                                    })
                                  }
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Additional Remarks
                                </label>
                                <input
                                  type="text"
                                  placeholder="Any special notes or follow-up actions..."
                                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white/70"
                                  value={newSession.remarks}
                                  onChange={(e) =>
                                    setNewSession({
                                      ...newSession,
                                      remarks: e.target.value,
                                    })
                                  }
                                />
                              </div>
                          
<div className="mb-4">
  <label className="flex items-center gap-3 cursor-pointer">
    
    <div className="relative">
      <input
        type="checkbox"
        checked={showStatus}
        onChange={() => setShowStatus(!showStatus)}
        className="sr-only peer"
      />

      {/* Switch Track */}
      <div className="w-11 h-6 bg-gray-300 rounded-full peer 
                      peer-checked:bg-blue-500 transition-colors"></div>

      {/* Switch Circle */}
      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full
                      transition-all peer-checked:translate-x-5"></div>
    </div>

    <span className="text-sm font-medium text-gray-700">
      Update Application Status
    </span>
  </label>
</div>


{/* Status Dropdown (ONLY WHEN TOGGLE ON) */}
{showStatus && (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      Update the Status
    </label>

    <select
      value={selectedStudent?.applicationStatus || ""}
      onChange={(e) =>
        setSelectedStudent({
          ...selectedStudent,
          applicationStatus: e.target.value,
        })
      }
      className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                 transition-colors bg-white/70 cursor-pointer"
    >
      <option value="" disabled>
        Select status
      </option>
      <option value="Pending">Pending</option>
      <option value="Provisional">Provisional</option>
      <option value="Confirmed">Confirmed</option>
      <option value="Rejected">Rejected</option>
    </select>
  </div>
)}
                            </div>
                            
                            


                            <button
                              onClick={handleAddSession}
                              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 hover:scale-105"
                            >
                              <MessageSquarePlus className="w-5 h-5" />
                              Add Counseling Session
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "profile" && selectedStudent && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900 text-lg">
                            Personal Information
                          </h4>
                          <InfoRow
                            label="Application ID"
                            value={selectedStudent.applicationId}
                          />
                          <InfoRow
                            label="Email"
                            value={selectedStudent.email}
                          />
                          <InfoRow
                            label="Phone"
                            value={selectedStudent.phone}
                          />
                          <InfoRow
                            label="Gender"
                            value={selectedStudent.gender}
                          />
                          <InfoRow
                            label="Category"
                            value={selectedStudent.category}
                          />
                          <InfoRow
                            label="Assigned Faculty"
                            value={selectedStudent.assignedFacultyName}
                          />
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900 text-lg">
                            Academic Information
                          </h4>
                          <InfoRow
                            label="CET Percentile"
                            value={`${selectedStudent.cetPercentile}%`}
                          />
                          <InfoRow
                            label="HSC Percentage"
                            value={`${selectedStudent.hscPercentage}%`}
                          />
                          <InfoRow
                            label="SSC Percentage"
                            value={`${selectedStudent.sscPercentage}%`}
                          />
                          <InfoRow
                            label="Board Type"
                            value={selectedStudent.boardType}
                          />
                          <InfoRow
                            label="Preferred Department"
                            value={selectedStudent.preferredDepartment1}
                          />
                          <InfoRow
                            label="Secondary Preference"
                            value={
                              selectedStudent.preferredDepartment2 || "N/A"
                            }
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 p-12 text-center backdrop-blur-sm">
                  <UserSearch className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    No Student Selected
                  </h3>
                  <p className="text-gray-600">
                    Choose a student from the list to view and manage counseling
                    sessions
                  </p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

// Session Card Component with Delete Action
const SessionCard = ({ session, onDelete }) => {
  const [showActions, setShowActions] = useState(false);

  return (
    <div className="border border-gray-200 rounded-2xl p-4 hover:shadow-lg transition-all duration-200 bg-gradient-to-r from-white to-gray-50/50 group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-gray-900 text-lg">
              {session.topic}
            </h4>
            <div className="relative">
              <button
                onClick={() => setShowActions(!showActions)}
                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors opacity-0 group-hover:opacity-100"
              >
                <MoreVertical className="w-4 h-4 text-gray-400" />
              </button>

              {showActions && (
                <div className="absolute right-0 top-8 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10 min-w-32">
                  <button
                    onClick={() => {
                      onDelete(session._id);
                      setShowActions(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 mt-1">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                session.mode === "Online"
                  ? "bg-green-100 text-green-800 border border-green-200"
                  : session.mode === "Phone"
                    ? "bg-purple-100 text-purple-800 border border-purple-200"
                    : "bg-blue-100 text-blue-800 border border-blue-200"
              }`}
            >
              {session.mode === "Online" ? (
                <Video className="w-3 h-3" />
              ) : session.mode === "Phone" ? (
                <Phone className="w-3 h-3" />
              ) : (
                <User className="w-3 h-3" />
              )}
              {session.mode}
            </span>
            <span className="text-sm text-gray-500">
              {new Date(session.date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-600 mb-1">
            <strong>Summary:</strong>
          </p>
          <p className="text-gray-800">{session.summary}</p>
        </div>
        {session.remarks && (
          <div>
            <p className="text-gray-600 mb-1">
              <strong>Remarks:</strong>
            </p>
            <p className="text-gray-800">{session.remarks}</p>
          </div>
        )}
      </div>

      {session.nextMeetingDate && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-sm text-blue-600 font-medium flex items-center gap-1">
            <CalendarDays className="w-4 h-4" />
            Next Meeting:{" "}
            {new Date(session.nextMeetingDate).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      )}
    </div>
  );
};

// Helper component for profile info
const InfoRow = ({ label, value }) => (
  <div className="flex justify-between items-center py-2 border-b border-gray-100">
    <span className="text-gray-600 font-medium">{label}</span>
    <span className="text-gray-900 font-semibold">{value || "N/A"}</span>
  </div>
);

export default FacultyFollowUp;
