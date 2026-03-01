import React, { useState } from "react"
import { Upload, Download } from "lucide-react"
import toast, { Toaster } from "react-hot-toast"
import { Sidebar } from "../components/Layout/Sidebar"
import { Header } from "../components/Layout/Header"
import ProtectedRoute from "../components/ProtectedRoute"
import { Link } from "react-router-dom";

export default function UploadPage() {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [academicYear, setAcademicYear] = useState("2025")

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true)
    else if (e.type === "dragleave") setDragActive(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0])
  }

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) handleFile(e.target.files[0])
  }

  const handleFile = async (file) => {
    if (file.type !== "text/csv") {
      toast.error("Please upload a CSV file")
      return
    }

    setUploadedFile(file)
    setUploading(true)
    setUploadProgress(0)

    const formData = new FormData()
    formData.append("csvFile", file)
    formData.append("academicYear", academicYear)

    try {
      const token = localStorage.getItem("token")

      const response = await fetch("http://localhost:5000/api/students/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })

      const data = await response.json()

      if (data.insertedRows > 0) {
        toast.success(`${data.insertedRows} students imported successfully!`, {
          style: { background: "#22c55e", color: "#fff", fontWeight: "bold" },
        })
      }

      if (data.invalidRows > 0) {
        toast.error(`${data.invalidRows} students failed validation`, {
          style: { background: "#ef4444", color: "#fff", fontWeight: "bold" },
        })
      }

      if (data.validRows - data.insertedRows > 0) {
        toast(`${data.validRows - data.insertedRows} students already exist and were skipped`, {
          icon: "⚠️",
          style: { background: "#f59e0b", color: "#fff", fontWeight: "bold" },
        })
      }
    } catch (error) {
      console.error("Upload error:", error)
      toast.error("Upload failed. Please try again.")
    } finally {
      setUploading(false)
      setUploadProgress(100)
    }
  }

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200">
        <Sidebar />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Header title="Upload Student Data" />

          <main className="flex-1 overflow-y-auto p-8">
            {/* CSV Upload Instructions */}
            <div className="p-6 mb-8 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-md hover:shadow-lg transition-all">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                📄 CSV Upload Instructions
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Required Columns:</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Name (Full name of student)</li>
                    <li>• Email (Valid email address)</li>
                    <li>• Phone (10-digit mobile number)</li>
                    <li>• Percentile (CET percentile score)</li>
                    <li>• Department (Preferred department)</li>
                    <li>• Application ID (Unique identifier)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Data Format:</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• CSV file format only</li>
                    <li>• Maximum file size: 10MB</li>
                    <li>• UTF-8 encoding recommended</li>
                    <li>• First row should contain headers</li>
                  </ul>
                 <button
  className="mt-3 flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
  onClick={() => {
    const link = document.createElement("a");
    link.href = "/Samples/student_admission_data.csv"; // path to your CSV file in public folder
    link.download = "student_admission_data.csv"; // suggested filename
    link.click();
  }}
>
  <Download className="h-4 w-4 mr-2" />
  Download Sample CSV
</button>

                </div>
              </div>
            </div>

            {/* Year Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Academic Year</label>
              <select
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="w-48 border border-gray-300 rounded-lg p-2 bg-white text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {/* <option value="2023">2023</option> */}
                <option value="2024">2024</option>
                <option value="2025">2025</option>
              </select>

                  
        <Link to="/addStudent" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl ml-4">
          Add Student
      </Link>

            </div>

            {/* Upload Section */}
            <div className="p-8 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-md hover:shadow-lg transition-all text-center">
              <div
                className={`border-2 border-dashed rounded-xl p-10 transition-colors ${
                  dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-blue-400"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="h-14 w-14 text-blue-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Drag & Drop your CSV file here
                </h3>
                <p className="text-sm text-gray-600 mb-4">or click below to browse from your device</p>

                <input type="file" accept=".csv" onChange={handleFileInput} className="hidden" id="file-upload" />
                <label
                  htmlFor="file-upload"
                  className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:scale-95 transition-transform cursor-pointer shadow-md"
                >
                  Choose File
                </label>
              </div>

              {uploadedFile && (
                <p className="mt-4 text-sm text-gray-600">
                  Selected File: <span className="font-medium text-blue-600">{uploadedFile.name}</span>
                </p>
              )}
            </div>

            {/* Upload Progress */}
            {uploading && (
              <div className="mt-6 bg-white/90 p-6 rounded-xl border border-gray-200 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-800">Uploading...</span>
                  <span className="text-sm text-gray-500">{uploadProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <Toaster position="top-right" reverseOrder={false} />
    </ProtectedRoute>
  )
}
