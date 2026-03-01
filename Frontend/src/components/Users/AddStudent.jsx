import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Save, Plus, Trash2 } from "lucide-react";
import { Header } from "../Layout/Header";
import { Sidebar } from "../Layout/Sidebar";
export default function AddStudent() {
  const [formData, setFormData] = useState({
    applicationId: "",
    name: "",
    email: "",
    phone: "",
    gender: "Male",
    dob: "",
    category: "",
    nationality: "Indian",
    address: { street: "", city: "", district: "", state: "", pincode: "" },
    previousCollege: { name: "", address: "" },
    sscPercentage: "",
    hscPercentage: "",
    cetPercentile: 0,
    jeeScore: 0,
    boardType: "",
    familyIncome: "",
    parentOccupation: "",
    preferredDepartment1: "Computer Science",
    preferredDepartment2: "Electronics",
    interest: "",
    hostelRequired: false,
    transportMode: "Private",
    languagePreference: "Marathi",
    admissionYear: new Date().getFullYear(),
    additionalParams: [],
  });

  const genders = ["Male", "Female", "Other"];
  const departments = [
   "Computer Science",
    "CSE-AIML",
    "CSE-Datascience",
    "Civil Engineering",
    "Mechanical Engineering",
    "Electronics and Telecommunication",
    "Chemical Engineering"
  ];

  const handleChange = (e, field, nested = false, nested2 = false) => {
    if (nested2) {
      setFormData({
        ...formData,
        previousCollege: {
          ...formData.previousCollege,
          [field]: e.target.value,
        },
      });
    } else if (nested) {
      setFormData({
        ...formData,
        address: { ...formData.address, [field]: e.target.value },
      });
    } else if (field === "hostelRequired") {
      setFormData({ ...formData, [field]: e.target.checked });
    } else {
      setFormData({ ...formData, [field]: e.target.value });
    }
  };

  const handleAdditionalChange = (index, key, value) => {
    const updated = [...formData.additionalParams];
    updated[index][key] = value;
    setFormData({ ...formData, additionalParams: updated });
  };

  const addAdditionalParam = () => {
    setFormData({
      ...formData,
      additionalParams: [...formData.additionalParams, { key: "", value: "" }],
    });
  };

  const removeAdditionalParam = (index) => {
    const updated = formData.additionalParams.filter((_, idx) => idx !== index);
    setFormData({ ...formData, additionalParams: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/students", formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Student added successfully",
      });
      setFormData({
        ...formData,
        applicationId: "",
        name: "",
        email: "",
        phone: "",
        additionalParams: [],
      });
    } catch (err) {
      if (err.response?.status === 400) {
        Swal.fire({
          icon: "warning",
          title: "Exists",
          text: err.response.data.error,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to add student",
        });
      }
    }
  };

  const inputClass =
    "border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <>
      <div className="flex h-screen bg-gradient-to-br from-blue-50 to-blue-100">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header title="Admin Dashboard - 2025" />

          <main className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="min-h-screen bg-gradient-to-r from-blue-800 via-blue-600 to-blue-400 flex items-center justify-center p-5 rounded-2xl">
              <form
                onSubmit={handleSubmit}
                className="bg-white shadow-2xl rounded-3xl w-full max-w-7xl p-8 space-y-6"
              >
                <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
                  Add New Student
                </h2>

                {/* 3-column main fields */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { label: "Application ID", field: "applicationId" },
                    { label: "Name", field: "name" },
                    { label: "Email", field: "email", type: "email" },
                    { label: "Phone", field: "phone" },
                    {
                      label: "Gender",
                      field: "gender",
                      type: "select",
                      options: genders,
                    },
                    { label: "DOB", field: "dob", type: "date" },
                    { label: "Category", field: "category" },
                    { label: "Nationality", field: "nationality" },
                    { label: "SSC %", field: "sscPercentage", type: "number" },
                    { label: "HSC %", field: "hscPercentage", type: "number" },
                    {
                      label: "CET Percentile",
                      field: "cetPercentile",
                      type: "number",
                    },
                    { label: "JEE Score", field: "jeeScore", type: "number" },
                    { label: "Board Type", field: "boardType" },
                    {
                      label: "Family Income",
                      field: "familyIncome",
                      type: "number",
                    },
                    { label: "Parent Occupation", field: "parentOccupation" },
                    {
                      label: "Preferred Dept 1",
                      field: "preferredDepartment1",
                      type: "select",
                      options: departments,
                    },
                    {
                      label: "Preferred Dept 2",
                      field: "preferredDepartment2",
                      type: "select",
                      options: departments,
                    },
                    { label: "Interest", field: "interest" },
                    {
                      label: "Transport Mode",
                      field: "transportMode",
                      type: "select",
                      options: ["Private", "Bus", "Other"],
                    },
                    { label: "Language", field: "languagePreference" },
                    {
                      label: "Admission Year",
                      field: "admissionYear",
                      type: "number",
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="flex flex-col">
                      <label className="font-medium text-gray-700 mb-1">
                        {item.label}
                      </label>
                      {item.type === "select" ? (
                        <select
                          value={formData[item.field]}
                          onChange={(e) => handleChange(e, item.field)}
                          className={inputClass}
                        >
                          {item.options.map((opt, i) => (
                            <option key={i} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={item.type || "text"}
                          value={formData[item.field]}
                          onChange={(e) => handleChange(e, item.field)}
                          className={inputClass}
                        />
                      )}
                    </div>
                  ))}

                  {/* Hostel checkbox */}
                  <div className="flex items-center mt-6 col-span-3">
                    <input
                      type="checkbox"
                      checked={formData.hostelRequired}
                      onChange={(e) => handleChange(e, "hostelRequired")}
                      className="mr-2 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="font-medium text-gray-700 text-lg">
                      Hostel Required
                    </span>
                  </div>
                </div>

                {/* Address Section */}
                <h3 className="text-2xl font-semibold text-gray-700 border-b pb-2 mt-4 mb-4">
                  Address
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.keys(formData.address).map((key, idx) => (
                    <div key={idx} className="flex flex-col">
                      <label className="font-medium text-gray-700 mb-1">
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                      </label>
                      <input
                        type="text"
                        value={formData.address[key]}
                        onChange={(e) => handleChange(e, key, true)}
                        className={inputClass}
                      />
                    </div>
                  ))}
                </div>

                {/* Previous College */}
                <h3 className="text-2xl font-semibold text-gray-700 border-b pb-2 mt-4 mb-4">
                  Previous College
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.keys(formData.previousCollege).map((key, idx) => (
                    <div key={idx} className="flex flex-col">
                      <label className="font-medium text-gray-700 mb-1">
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                      </label>
                      <input
                        type="text"
                        value={formData.previousCollege[key]}
                        onChange={(e) => handleChange(e, key, false, true)}
                        className={inputClass}
                      />
                    </div>
                  ))}
                </div>

                {/* Additional Parameters */}
                <h3 className="text-2xl font-semibold text-gray-700 border-b pb-2 mt-4 mb-4">
                  Additional Parameters
                </h3>
                <div className="space-y-3">
                  {formData.additionalParams.map((param, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-2 md:grid-cols-6 gap-3 items-center"
                    >
                      <input
                        type="text"
                        placeholder="Parameter"
                        value={param.key}
                        onChange={(e) =>
                          handleAdditionalChange(idx, "key", e.target.value)
                        }
                        className={inputClass}
                      />
                      <input
                        type="text"
                        placeholder="Value"
                        value={param.value}
                        onChange={(e) =>
                          handleAdditionalChange(idx, "value", e.target.value)
                        }
                        className={inputClass}
                      />
                      <button
                        type="button"
                        onClick={() => removeAdditionalParam(idx)}
                        className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 flex items-center justify-center"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addAdditionalParam}
                    className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors shadow-md"
                  >
                    <Plus className="h-4 w-4" /> Add Parameter
                  </button>
                </div>

                {/* Submit Button */}
                <div className="flex justify-center mt-6">
                  <button
                    type="submit"
                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg"
                  >
                    <Save className="h-5 w-5" /> Submit
                  </button>
                </div>
              </form>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
