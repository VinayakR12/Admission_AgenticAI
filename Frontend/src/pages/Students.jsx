import { useState, useEffect } from "react";
import { Sidebar } from "../components/Layout/Sidebar";
import { Header } from "../components/Layout/Header";
import ProtectedRoute from "../components/ProtectedRoute";
import { Link } from "react-router-dom";
import { useAuth } from "../modules/auth/AuthContext"; // or wherever your auth context is
import { Search, Plus, Eye, Trash, ArrowUpDown, Save, X } from "lucide-react";
import Swal from "sweetalert2";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const statusColors = {
  Confirmed: "bg-green-100 text-green-800 border border-green-400",
  Provisional: "bg-yellow-100 text-yellow-800 border border-yellow-400",
  Pending: "bg-gray-200 text-gray-800 border border-gray-400",
  Rejected: "bg-red-100 text-red-800 border border-red-400",
  facultyColor: "bg-indigo-50 text-blue-900 border border-indigo-400",
};
export default function StudentsPage() {
  const [currentUser, setCurrentUser] = useState(null);

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedYear, setSelectedYear] = useState("all");
  const [selectedFaculty, setSelectedFaculty] = useState("all");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [sortDirection, setSortDirection] = useState("asc");
  const [formData, setFormData] = useState({});

  const API_URL = "http://localhost:5000/api/students";

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    setCurrentUser(user);
  }, []);
  // console.log("Happye :",currentUser)
  const isFaculty = currentUser?.role === "Faculty";
  const isAdmin = currentUser?.role === "Admin";
  // Fetch students
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      console.log("my data is : 2002", data);
      if (!Array.isArray(data)) {
        toast.error("Invalid data format from server.");
        setStudents([]);
        return;
      }
      setStudents(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch students. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = students
    .filter((student) => {
      const matchesSearch =
        student.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept =
        selectedDepartment === "all" ||
        student.preferredDepartment1 === selectedDepartment;
      const matchesStatus =
        selectedStatus === "all" ||
        student.applicationStatus === selectedStatus;
      const matchesYear =
        selectedYear === "all" ||
        student.admissionYear.toString() === selectedYear;
      const Faculty =
        selectedFaculty === "all" ||
        student.assignedFacultyName === selectedFaculty;

      const facultyAccess = isFaculty
        ? student.assignedFaculty === currentUser.id
        : true;

      return (
        matchesSearch &&
        matchesDept &&
        matchesStatus &&
        matchesYear &&
        Faculty &&
        facultyAccess
      );
    })
    .sort((a, b) => {
      if (sortDirection === "asc") return a.cetPercentile - b.cetPercentile;
      return b.cetPercentile - a.cetPercentile;
    });

  const yearCount = filteredStudents.length;

  const toggleSortDirection = () => {
    setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    toast.info(
      `Sorted by score in ${sortDirection === "asc" ? "Highest" : "Lowest"} order`,
    );
  };

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setFormData(student);
    setIsEditMode(false);
  };

  const handleUpdateStudent = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_URL}/${selectedStudent._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to update student");
      const updatedStudent = await response.json();
      setStudents((prev) =>
        prev.map((s) => (s._id === updatedStudent._id ? updatedStudent : s)),
      );
      setSelectedStudent(updatedStudent);
      setIsEditMode(false);
      toast.success("Student updated successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update student.");
    }
  };

  const handleDeleteStudent = async (id) => {
    const confirmResult = await Swal.fire({
      title: "Are you sure?",
      text: "This action will permanently delete the student record.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (!confirmResult.isConfirmed) return;

    try {
      const token = localStorage.getItem("token");
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      setStudents(students.filter((s) => s._id !== id));
      Swal.fire("Deleted!", "Student has been deleted.", "success");
    } catch (error) {
      console.error(error);
      Swal.fire("Error!", "Failed to delete student.", "error");
    }
  };

  const departments = [...new Set(students.map((s) => s.preferredDepartment1))];
  const statuses = [...new Set(students.map((s) => s.applicationStatus))];
  const Faculty = [...new Set(students.map((s) => s.assignedFacultyName))];
  const academicYears = [
    ...new Set(students.map((s) => s.admissionYear)),
  ].sort();

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="flex h-screen bg-background">
          <Sidebar />
          <div className="flex-1 flex items-center justify-center">
            <p>Loading...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header title="Student Management" />
          <main className="flex-1 overflow-y-auto p-6 relative">
            <ToastContainer position="top-right" autoClose={3000} />

            {/* Top Controls */}
            <div className="pb-4 top-6 flex justify-end items-center gap-4">
              <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white px-4 py-3 rounded-lg shadow-lg text-sm font-medium">
                {selectedYear === "all"
                  ? `Total Students: ${yearCount}`
                  : `Year ${selectedYear}: ${yearCount}`}
              </div>
              {isAdmin && (
                <Link
                  to="/upload"
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
                >
                  <Plus className="h-4 w-4 mr-2" /> Add Student
                </Link>
              )}
            </div>

            {/* Filters */}
            <div className="gradient-card p-6 rounded-xl border border-border/40 mb-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Search students..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-full px-3 py-2 bg-white border rounded-lg shadow-sm focus:outline-none"
                    />
                  </div>

                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="px-3 py-2 bg-white border rounded-lg shadow-sm"
                  >
                    <option value="all">All Departments</option>
                    {departments.map((dept, idx) => (
                      <option key={`dept-${idx}`} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="px-3 py-2 bg-white border rounded-lg shadow-sm"
                  >
                    <option value="all">All Status</option>
                    {statuses.map((status, idx) => (
                      <option key={`status-${idx}`} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  {isAdmin && (
                    <select
                      value={selectedFaculty}
                      onChange={(e) => setSelectedFaculty(e.target.value)}
                      className="px-3 py-2 bg-white border rounded-lg shadow-sm"
                    >
                      <option value="all">All Faculty</option>
                      {Faculty.map((f, idx) => (
                        <option key={`status-${idx}`} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  )}
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="px-3 py-2 bg-white border rounded-lg shadow-sm"
                  >
                    <option value="all">All Years</option>
                    {academicYears.map((year, idx) => (
                      <option key={`year-${idx}`} value={year}>
                        {year}
                        {console.log("this is ", academicYears, year, idx)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={toggleSortDirection}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800"
                  >
                    <ArrowUpDown className="h-4 w-4 mr-2" />
                    Sort ({sortDirection === "asc" ? "Lowest" : "Highest"})
                  </button>
                </div>
              </div>
            </div>

            {/* Students Table */}
            <div className="gradient-card rounded-xl border border-gray-300 overflow-hidden">
              {filteredStudents.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-12 text-center">
                  <p className="text-lg text-gray-500">No students found.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-blue-800">
                      <tr>
                        {[
                          "Name",
                          "Preferrence",
                          "Year",
                          "Percentile",
                          "Status",
                          "Allocated Faculty",
                        ].map((col, idx) => (
                          <th
                            key={`head-${idx}`}
                            className="px-6 py-3 text-left text-xs font-medium text-blue-100 uppercase"
                          >
                            {col}
                          </th>
                        ))}
                        <th className="px-6 py-3 text-left text-xs font-medium text-blue-100 uppercase">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-300">
                      {filteredStudents.map((student) => (
                        <tr
                          key={student._id}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-4 font-medium">
                            {student.name}
                          </td>
                          <td className="px-6 py-4">
                            {student.preferredDepartment1}
                          </td>
                          <td className="px-6 py-4">{student.admissionYear}</td>
                          <td className="px-6 py-4">
                            {student.cetPercentile}%
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                statusColors[student.applicationStatus] ||
                                "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {student.applicationStatus || "Pending"}
                            </span>
                          </td>
                          <td className="px-2 py-4">
                            {/* <p className="bg-amber-100 rounded-xl text-center text-sm">
                              {student.assignedFacultyName || "N/A"}
                            </p> */}
                            {/* <span
  className={`px-3 py-1 rounded-full text-xs font-semibold ${
    student.assignedFacultyName
      ? statusColors.facultyColor
      : "bg-yellow-100 text-yellow-800 border border-yellow-400"
  }`}
> */}
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                statusColors.facultyColor ||
                                "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {student.assignedFacultyName || "Unassigned"}
                            </span>
                          </td>
                          <td className="px-6 py-4 flex space-x-2">
                            <button
                              onClick={() => handleViewStudent(student)}
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <Eye className="h-5 w-5" />
                            </button>
                            {/* <button
                              onClick={() => handleDeleteStudent(student._id)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash className="h-5 w-5" />
                            </button> */}
                            {isAdmin && (
                              <button
                                onClick={() => handleDeleteStudent(student._id)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <Trash className="h-5 w-5" />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {selectedStudent && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl p-6 overflow-y-auto max-h-[90vh] animate-fadeIn">
                  <button
                    onClick={() => setSelectedStudent(null)}
                    className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors"
                    aria-label="Close"
                  >
                    <X className="h-6 w-6" />
                  </button>

                  <h2 className="text-3xl font-bold text-center mb-6 text-blue-700">
                    {isEditMode ? "Update Student" : "Student Details"}
                  </h2>

                  {/* Sections */}
                  {[
                    {
                      title: "Personal Information",
                      fields: [
                        "name",
                        "email",
                        "phone",
                        "gender",
                        "dob",
                        "category",
                        "nationality",
                        "familyIncome",
                        "parentOccupation",
                      ],
                    },
                    {
                      title: "Academic Information",
                      fields: [
                        "sscPercentage",
                        "hscPercentage",
                        "cetPercentile",
                        "jeeScore",
                        "boardType",
                        "admissionYear",
                      ],
                    },
                    {
                      title: "Preferences",
                      fields: [
                        "preferredDepartment1",
                        "preferredDepartment2",
                        "interest",
                        "hostelRequired",
                        "transportMode",
                        "languagePreference",
                      ],
                    },
                    {
                      title: "Allocated Faculty Counseller ",
                      fields: ["assignedFacultyName", "assignedFaculty"],
                    },
                  ].map((section, sIdx) => (
                    <div key={sIdx} className="mb-6">
                      <h3 className="text-xl font-semibold mb-3 text-gray-700 border-b pb-1">
                        {section.title}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {section.fields.map((field, fIdx) => {
                          let value = selectedStudent[field] ?? "N/A";

                          // Format date fields
                          if (
                            field.toLowerCase() === "dob" &&
                            value !== "N/A"
                          ) {
                            value = new Date(value).toISOString().split("T")[0]; // YYYY-MM-DD
                          }

                          return (
                            <div
                              key={fIdx}
                              className="flex justify-between items-center bg-gray-50 px-4 py-2 rounded-lg border border-gray-200 shadow-sm"
                            >
                              <span className="font-medium text-gray-600 capitalize">
                                {field.replace(/([A-Z])/g, " $1")}
                              </span>
                              {isEditMode ? (
                                <input
                                  type="text"
                                  value={formData[field] ?? ""}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      [field]: e.target.value,
                                    })
                                  }
                                  className="border border-gray-300 rounded-lg px-2 py-1 w-36 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                              ) : (
                                <span className="text-gray-800 font-medium break-words text-right">
                                  {value.toString()}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {/* Address Section */}
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3 text-gray-700 border-b pb-1">
                      Address
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedStudent.address &&
                        Object.entries(selectedStudent.address).map(
                          ([key, val], idx) => (
                            <div
                              key={idx}
                              className="flex justify-between items-center bg-gray-50 px-4 py-2 rounded-lg border border-gray-200 shadow-sm"
                            >
                              <span className="font-medium text-gray-600 capitalize">
                                {key}
                              </span>
                              {isEditMode ? (
                                <input
                                  type="text"
                                  value={formData.address?.[key] ?? val}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      address: {
                                        ...formData.address,
                                        [key]: e.target.value,
                                      },
                                    })
                                  }
                                  className="border border-gray-300 rounded-lg px-2 py-1 w-36 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                              ) : (
                                <span className="text-gray-800 font-medium break-words text-right">
                                  {val}
                                </span>
                              )}
                            </div>
                          ),
                        )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-end gap-3 mt-4 border-t pt-4">
                    {isEditMode ? (
                      <>
                        <button
                          onClick={() => setIsEditMode(false)}
                          className="px-5 py-2.5 rounded-lg text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors font-medium"
                        >
                          Cancel
                        </button>
                        {isAdmin && (
                          <button
                            onClick={handleUpdateStudent}
                            className="px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors font-medium flex items-center"
                          >
                            <Save className="h-4 w-4 mr-2" /> Save Changes
                          </button>
                        )}
                      </>
                    ) : (
                      isAdmin && (
                        <button
                          onClick={() => setIsEditMode(true)}
                          className="px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors font-medium"
                        >
                          Update
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
