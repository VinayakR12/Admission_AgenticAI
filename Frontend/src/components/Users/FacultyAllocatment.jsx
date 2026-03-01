// import { useState, useEffect } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";

// export default function FacultyAllocation() {
//   const [students, setStudents] = useState([]);
//   const [faculties, setFaculties] = useState([]);
//   const [allocations, setAllocations] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [allocationDone, setAllocationDone] = useState(false);
//   const token = localStorage.getItem("token");
//   useEffect(() => {
//     async function fetchData() {
//       try {
         
//       const s = await axios.get('http://localhost:5000/api/students', {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//         const f = await axios.get("http://localhost:5000/api/auth");
// console.log("vins ",s,f)
//         setStudents(s.data);
//         setFaculties(f.data);
//       } catch (err) {
//         toast.error("Failed to fetch data");
//       }
//     }
//     fetchData();
//   }, []);

//   // Allocation Logic
//   const allocateFaculty = (student, facultiesList) => {
//     const available = facultiesList.filter(f => f.currentAllocated < f.totalCapacity);
//     if (!available.length) return { faculty: null, reason: "No faculty available" };

//     const ranked = available.map(faculty => {
//       let score = 0;
//       // Preference match
//       if (faculty.expertise.includes(student.preferredDepartment1)) score += 75;
//       if (faculty.expertise.includes(student.preferredDepartment2)) score += 25;
//       // Bonus for experienced faculty if student score is low
//       if (student.sscPercentage < 70) score += Math.min(faculty.experience, 20);
//       // Penalty for high current allocation
//       score -= faculty.currentAllocated * 5;
//       return { faculty, score };
//     });

//     ranked.sort((a, b) => b.score - a.score);
//     const selected = ranked[0].faculty;

//     // Reason explanation
//     const reasonParts = [];
//     if (selected.expertise.includes(student.preferredDepartment1)) reasonParts.push(`Expertise in first preference: ${student.preferredDepartment1}`);
//     if (selected.expertise.includes(student.preferredDepartment2)) reasonParts.push(`Covers second preference: ${student.preferredDepartment2}`);
//     if (student.sscPercentage < 70) reasonParts.push(`Student score low, faculty experience (${selected.experience} yrs) useful`);

//     return { faculty: selected, reason: reasonParts.join("; ") };
//   };

//   const startAllocation = () => {
//     setLoading(true);
//     setTimeout(() => {
//       const alloc = {};
//       students.forEach(student => {
//         const result = allocateFaculty(student, faculties);
//         alloc[student._id] = result;
//       });
//       setAllocations(alloc);
//       setAllocationDone(true);
//       setLoading(false);
//     }, 1000); // simulate processing
//   };

//   const confirmAllocation = async () => {
//     try {
//       for (let studentId in allocations) {
//         const { faculty, reason } = allocations[studentId];
//         if (!faculty) continue;

//         await axios.post(`http://localhost:5000/api/students/allocate/${studentId}`, {
//           facultyId: faculty._id,
//           reason,
//         });
//       }
//       toast.success("All allocations confirmed!");
//     } catch (err) {
//       toast.error("Allocation failed");
//       console.error(err);
//     }
//   };

//   return (
//     <div className="p-6 max-w-6xl mx-auto">
//       <h2 className="text-4xl font-bold text-blue-700 mb-6 text-center">
//         Student Faculty Allocation
//       </h2>

//       {!allocationDone && (
//         <div className="flex justify-center">
//           <button
//             onClick={startAllocation}
//             className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg"
//           >
//             {loading ? "Processing..." : "Start Allocation"}
//           </button>
//         </div>
//       )}

//       {loading && (
//         <div className="text-center mt-4 text-gray-600">Allocating faculties, please wait...</div>
//       )}

//       {allocationDone && (
//         <div className="mt-6 space-y-4">
//           {students.map(student => {
//             const allocation = allocations[student._id];
//             return (
//               <div
//                 key={student._id}
//                 className="p-4 border rounded-lg shadow-md bg-white grid grid-cols-3 gap-4"
//               >
//                 <div>
//                   <p className="font-semibold text-gray-700">{student.name}</p>
//                   <p className="text-gray-500 text-sm">Score: {student.sscPercentage}</p>
//                   <p className="text-gray-500 text-sm">
//                     Preferences: {student.preferredDepartment1}, {student.preferredDepartment2}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="font-semibold text-gray-700">
//                     Allocated Faculty: {allocation?.faculty?.name || "None"}
//                   </p>
//                   <p className="text-gray-500 text-sm">
//                     Department: {allocation?.faculty?.department || "-"}
//                   </p>
//                   <p className="text-gray-500 text-sm">
//                     Experience: {allocation?.faculty?.experience || "-"} yrs
//                   </p>
//                   <p className="text-gray-500 text-sm">
//                     Quota left: {allocation?.faculty ? allocation.faculty.totalCapacity - allocation.faculty.currentAllocated : "-"}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-gray-700 font-medium">Reason:</p>
//                   <p className="text-gray-500 text-sm">{allocation?.reason || "-"}</p>
//                 </div>
//               </div>
//             );
//           })}

//           <div className="flex justify-center mt-6">
//             <button
//               onClick={confirmAllocation}
//               className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition shadow-lg"
//             >
//               Confirm Allocation
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


// import { useState, useEffect } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { GoogleGenerativeAI } from "@google/generative-ai";
// import { ClipLoader } from "react-spinners"; // optional nice loader (npm i react-spinners)

// export default function FacultyAllocation() {
//   const [students, setStudents] = useState([]);
//   const [faculties, setFaculties] = useState([]);
//   const [allocations, setAllocations] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [allocationDone, setAllocationDone] = useState(false);
//   const token = localStorage.getItem("token");

//   // Gemini init
//   // const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
// const genAI = new GoogleGenerativeAI("AIzaSyBFUl2oQ5eaGo9jAy0jWM5qonW7KhzStlk");

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const s = await axios.get("http://localhost:5000/api/students", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         const f = await axios.get("http://localhost:5000/api/auth");
//         setStudents(s.data);
//         setFaculties(f.data);
//       } catch (err) {
//         Swal.fire("Error", "Failed to fetch data from server", "error");
//       }
//     }
//     fetchData();
//   }, [token]);

//   // 💬 Ask Gemini for a natural reason
//  const getGeminiReason = async (student, faculty) => {
//   try {
//     const API_KEY = "AIzaSyBFUl2oQ5eaGo9jAy0jWM5qonW7KhzStlk";
//     const modelId = "gemini-2.0-flash"; // Works with v1beta

//     const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${API_KEY}`;

//     const prompt = `
//       You are an AI Admission Assistant Agent.
//       Your task is to explain clearly and naturally why a specific faculty was assigned to a student.
      
//       Faculty Details:
//       - Name: ${faculty.name}
//       - ID: ${faculty.empID}
//       - Department: ${faculty.department}
//       - Designation: ${faculty.designation}
//       - Experience: ${faculty.experience} years
//       - Expertise: ${faculty.expertise.join(", ")}
//       - Languages: ${faculty.language.join(", ")}

//       Student Details:
//       - Name: ${student.name}
//       - Application ID: ${student.applicationId}
//       - CET Percentile: ${student.cetPercentile}
//       - SSC: ${student.sscPercentage}%
//       - HSC: ${student.hscPercentage}%
//       - Preferences: ${student.preferredDepartment1}, ${student.preferredDepartment2}
//       - Language Preference: ${student.languagePreference}
//       - Family Income: ${student.familyIncome}
//       - Interest: ${student.interest}

//       Generate a short, human-like explanation (2–3 sentences) describing why this faculty is best suited for this student, 
//       mentioning expertise match, experience relevance, and any logical connection (like same language, department interest, or mentoring potential). 
//       End it with a sentence like: "This allocation was intelligently determined by our Agentic AI Agent."
//     `;

//     const response = await fetch(url, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         contents: [
//           {
//             role: "user",
//             parts: [{ text: prompt }],
//           },
//         ],
//       }),
//     });

//     if (!response.ok) {
//       throw new Error(`Gemini API error: ${response.status}`);
//     }

//     const data = await response.json();
//     const reason = data?.candidates?.[0]?.content?.parts?.[0]?.text;

//     if (!reason) throw new Error("No text returned from Gemini");
//     return reason.trim();

//   } catch (err) {
//     console.error("Gemini error:", err);
//     return `AI Agent assigned ${faculty.name} because of expertise in ${student.preferredDepartment1} and valuable experience (${faculty.experience} years).`;
//   }
// };

//   // ⚙️ Allocation logic (matching faculty)
//   const allocateFaculty = (student, facultiesList) => {
//     const available = facultiesList.filter(f => f.currentAllocated < f.totalCapacity);
//     if (!available.length) return { faculty: null, reason: "No faculty available" };

//     const ranked = available.map(faculty => {
//       let score = 0;
//       if (faculty.expertise.includes(student.preferredDepartment1)) score += 75;
//       if (faculty.expertise.includes(student.preferredDepartment2)) score += 25;
//       if (student.cetPercentile < 60) score += faculty.experience; // support weaker students
//       if (faculty.language.includes(student.languagePreference)) score += 10;
//       score -= faculty.currentAllocated * 5;
//       return { faculty, score };
//     });

//     ranked.sort((a, b) => b.score - a.score);
//     return ranked[0].faculty;
//   };

//   // 🚀 Start allocation
//   const startAllocation = async () => {
//     Swal.fire({
//       title: "Agent Working...",
//       text: "Please wait while Agentic AI assigns faculties intelligently.",
//       allowOutsideClick: false,
//       didOpen: () => Swal.showLoading(),
//     });

//     setLoading(true);
//     const alloc = {};
//     for (const student of students.filter(s => !s.assignedFaculty)) {
//       const selectedFaculty = allocateFaculty(student, faculties);
//       if (!selectedFaculty) continue;
//       const reason = await getGeminiReason(student, selectedFaculty);
//       alloc[student._id] = { faculty: selectedFaculty, reason };
//     }

//     setAllocations(alloc);
//     setAllocationDone(true);
//     setLoading(false);
//     Swal.close();
//     Swal.fire("Success", "AI Agent has completed allocation!", "success");
//   };

//   // ✅ Confirm and update in DB
//   const confirmAllocation = async () => {
//     Swal.fire({
//       title: "Confirm Allocations?",
//       text: "Do you want to finalize and update these allocations in the database?",
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonText: "Yes, Confirm",
//     }).then(async result => {
//       if (!result.isConfirmed) return;
//       try {
//         for (let studentId in allocations) {
//           const { faculty } = allocations[studentId];
//           if (!faculty) continue;
//           // update student
//           await axios.put(
//             `http://localhost:5000/api/students/${studentId}`,
//             { assignedFaculty: faculty._id },
//             { headers: { Authorization: `Bearer ${token}` } }
//           );
//           // update faculty
//           await axios.put(
//             `http://localhost:5000/api/auth/${faculty._id}`,
//             { currentAllocated: faculty.currentAllocated + 1 },
//             { headers: { Authorization: `Bearer ${token}` } }
//           );
//         }
//         Swal.fire("Done!", "All allocations saved successfully!", "success");
//         setAllocationDone(false);
//       } catch (err) {
//         console.error(err);
//         Swal.fire("Error", "Failed to update allocations!", "error");
//       }
//     });
//   };

//   // 🧾 UI
//   return (
//     <div className="p-8 max-w-7xl mx-auto">
//       <h2 className="text-4xl font-bold text-blue-700 mb-6 text-center">
//         🤖 Agentic AI Faculty Allocation System
//       </h2>

//       {!allocationDone && (
//         <div className="flex justify-center">
//           <button
//             onClick={startAllocation}
//             className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:scale-105 transition shadow-lg"
//           >
//             {loading ? "Processing..." : "Start Allocation"}
//           </button>
//         </div>
//       )}

//       {loading && (
//         <div className="flex flex-col items-center mt-6 text-gray-600">
//           <ClipLoader size={50} color="#2563eb" />
//           <p className="mt-4 text-lg font-medium animate-pulse">Agent is analyzing student data...</p>
//         </div>
//       )}

//       {allocationDone && (
//         <div className="mt-8 space-y-5">
//           {students.filter(s => !s.assignedFaculty).map(student => {
//             const alloc = allocations[student._id];
//             return (
//               <div
//                 key={student._id}
//                 className="p-5 border border-gray-200 rounded-xl shadow-lg bg-white hover:shadow-2xl transition"
//               >
//                 <div className="grid grid-cols-3 gap-6">
//                   <div>
//                     <p className="text-lg font-semibold text-gray-800">
//                       🎓 {student.name} ({student.applicationId})
//                     </p>
//                     <p className="text-gray-600 text-sm">CET: {student.cetPercentile}</p>
//                     <p className="text-gray-600 text-sm">
//                       Pref 1: {student.preferredDepartment1} | Pref 2: {student.preferredDepartment2}
//                     </p>
//                   </div>

//                   <div>
//                     <p className="text-lg font-semibold text-gray-800">
//                       👨‍🏫 {alloc?.faculty?.name || "Not Assigned"}
//                     </p>
//                     <p className="text-gray-600 text-sm">ID: {alloc?.faculty?.empID}</p>
//                     <p className="text-gray-600 text-sm">Dept: {alloc?.faculty?.department}</p>
//                     <p className="text-gray-600 text-sm">Experience: {alloc?.faculty?.experience} yrs</p>
//                   </div>

//                   <div>
//                     <p className="text-gray-700 font-semibold mb-1">🧠 AI Agent’s Reasoning:</p>
//                     <p className="text-gray-500 text-sm italic">
//                       {alloc?.reason || "Analyzing..."}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}

//           <div className="flex justify-center mt-8">
//             <button
//               onClick={confirmAllocation}
//               className="px-8 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition shadow-md"
//             >
//               ✅ Confirm & Save Allocation
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { ClipLoader } from "react-spinners"; // npm i react-spinners

// export default function FacultyAllocation() {
//   const [students, setStudents] = useState([]);
//   const [faculties, setFaculties] = useState([]);
//   const [allocations, setAllocations] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [allocationDone, setAllocationDone] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const token = localStorage.getItem("token");

//   // 1️⃣ Fetch data
//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const s = await axios.get("http://localhost:5000/api/students", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         const f = await axios.get("http://localhost:5000/api/auth");
//         setStudents(s.data);
//         setFaculties(f.data);
//       } catch (err) {
//         Swal.fire("Error", "Failed to fetch data from server", "error");
//       }
//     }
//     fetchData();
//   }, [token]);

//   // 2️⃣ Temporary allocation counter per faculty
//   const getFacultyLoad = (faculty) => faculty.tempAllocated ?? faculty.currentAllocated;

//   // 3️⃣ Scoring logic
//   const scoreFacultyForStudent = (student, faculty) => {
//     if (getFacultyLoad(faculty) >= faculty.totalCapacity) return -Infinity;
//     let score = 0;
//     if (faculty.expertise.includes(student.preferredDepartment1)) score += 70;
//     if (faculty.expertise.includes(student.preferredDepartment2)) score += 30;
//     if (faculty.language.includes(student.languagePreference)) score += 10;
//     score += (faculty.totalCapacity - getFacultyLoad(faculty)) * 2;
//     score += (faculty.experience || 0) * 0.5;
//     return score;
//   };

//   // 4️⃣ Pick best faculty
//   const pickBestFaculty = (student) => {
//     const candidates = faculties.filter(f => getFacultyLoad(f) < f.totalCapacity);
//     if (!candidates.length) return null;
//     return candidates
//       .map(f => ({ f, score: scoreFacultyForStudent(student, f) }))
//       .sort((a, b) => b.score - a.score)[0]?.f ?? null;
//   };

//   // 5️⃣ Gemini NLP Reason
//   const getGeminiReason = async (student, faculty) => {
//     try {
//       const API_KEY = "AIzaSyBFUl2oQ5eaGo9jAy0jWM5qonW7KhzStlk";
//       const modelId = "gemini-2.0-flash";
//       const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${API_KEY}`;
//       const prompt = `
// You are an AI Admin Agent explaining why a faculty was allocated to a student.
// Faculty: ${faculty.name} (${faculty.empID}), Dept: ${faculty.department}, Expertise: ${faculty.expertise.join(", ")}, Exp: ${faculty.experience} yrs, Languages: ${faculty.language.join(", ")}
// Student: ${student.name} (${student.applicationId}), Preferences: ${student.preferredDepartment1}, ${student.preferredDepartment2}, Interest: ${student.interest}, Language: ${student.languagePreference}
// Generate a short professional explanation (50–70 words) and end with "This allocation was approved by Agentic AI Admin Agent."
//       `.trim();

//       const resp = await fetch(url, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }] }),
//       });
//       const data = await resp.json();
//       const reason = data?.candidates?.[0]?.content?.[0]?.text ?? "";
//       return reason.trim() || `Assigned ${faculty.name} for expertise in ${student.preferredDepartment1}.`;
//     } catch (err) {
//       console.error("Gemini fallback:", err);
//       return `Assigned ${faculty.name} due to expertise in ${student.preferredDepartment1}. This allocation was approved by Agentic AI Admin Agent.`;
//     }
//   };

//   // 6️⃣ Start allocation
//   const startAllocation = async () => {
//     Swal.fire({
//       title: "AI Agent is processing...",
//       text: "Allocating faculties intelligently. Please wait.",
//       allowOutsideClick: false,
//       didOpen: () => Swal.showLoading(),
//     });

//     setLoading(true);
//     let tempFaculties = faculties.map(f => ({ ...f, tempAllocated: f.currentAllocated }));
//     const unassigned = students.filter(s => !s.assignedFaculty);
//     const newAlloc = {};

//     for (let i = 0; i < unassigned.length; i++) {
//       const student = unassigned[i];
//       const faculty = pickBestFaculty(student);
//       if (faculty) {
//         faculty.tempAllocated += 1;
//         const reason = await getGeminiReason(student, faculty);
//         newAlloc[student._id] = { faculty, reason };
//       } else {
//         newAlloc[student._id] = { faculty: null, reason: "No faculty available" };
//       }
//       setProgress(Math.round(((i + 1) / unassigned.length) * 100));
//     }

//     setAllocations(newAlloc);
//     setAllocationDone(true);
//     setLoading(false);
//     Swal.close();
//     Swal.fire("Done!", "AI Agent has completed allocations!", "success");
//   };

//   // 7️⃣ Confirm allocation (update DB)
//   const confirmAllocation = async () => {
//     Swal.fire({
//       title: "Confirm Allocation?",
//       text: "This will update students & faculties in database.",
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonText: "Yes, Confirm",
//     }).then(async result => {
//       if (!result.isConfirmed) return;
//       try {
//         for (let studentId in allocations) {
//           const { faculty } = allocations[studentId];
//           if (!faculty) continue;

//           // update student
//           await axios.put(
//             `http://localhost:5000/api/students/${studentId}`,
//             { assignedFaculty: faculty._id, allocationReason: allocations[studentId].reason },
//             { headers: { Authorization: `Bearer ${token}` } }
//           );

//           // update faculty
//           await axios.put(
//             `http://localhost:5000/api/auth/${faculty._id}`,
//             { currentAllocated: faculty.currentAllocated + 1 },
//             { headers: { Authorization: `Bearer ${token}` } }
//           );
//         }
//         Swal.fire("Success!", "All allocations saved in database.", "success");
//         setAllocationDone(false);
//       } catch (err) {
//         console.error(err);
//         Swal.fire("Error", "Failed to update allocations!", "error");
//       }
//     });
//   };

//   // 8️⃣ Render
//   return (
//     <div className="p-8 max-w-7xl mx-auto">
//       <h2 className="text-4xl font-bold text-blue-700 mb-6 text-center">
//         🤖 Agentic AI Faculty Allocation
//       </h2>

//       {!allocationDone && (
//         <div className="flex justify-center gap-4">
//           <button
//             onClick={startAllocation}
//             className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:scale-105 transition shadow-lg"
//           >
//             {loading ? `Processing... ${progress}%` : "Start Allocation"}
//           </button>
//         </div>
//       )}

//       {loading && (
//         <div className="flex flex-col items-center mt-6 text-gray-600">
//           <ClipLoader size={50} color="#2563eb" />
//           <p className="mt-4 font-medium animate-pulse">AI Agent analyzing student data...</p>
//         </div>
//       )}

//       {allocationDone && (
//         <div className="mt-8 space-y-5">
//           {students.filter(s => !s.assignedFaculty).map(student => {
//             const alloc = allocations[student._id];
//             return (
//               <div key={student._id} className="p-5 border rounded-xl shadow-lg bg-white hover:shadow-2xl transition">
//                 <div className="grid grid-cols-3 gap-6">
//                   <div>
//                     <p className="text-lg font-semibold">{student.name} ({student.applicationId})</p>
//                     <p className="text-gray-600 text-sm">Pref 1: {student.preferredDepartment1}</p>
//                     <p className="text-gray-600 text-sm">Pref 2: {student.preferredDepartment2 || "-"}</p>
//                   </div>
//                   <div>
//                     <p className="font-semibold">{alloc?.faculty?.name || "Not Assigned"}</p>
//                     <p className="text-sm">ID: {alloc?.faculty?.empID}</p>
//                     <p className="text-sm">Dept: {alloc?.faculty?.department}</p>
//                     <p className="text-sm">Exp: {alloc?.faculty?.experience} yrs</p>
//                     <p className="text-sm">Load: {alloc?.faculty ? getFacultyLoad(alloc.faculty) : "-"}/{alloc?.faculty?.totalCapacity}</p>
//                   </div>
//                   <div>
//                     <p className="font-semibold mb-1">🧠 AI Reasoning:</p>
//                     <p className="text-sm italic">{alloc?.reason || "Analyzing..."}</p>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}

//           <div className="flex justify-center mt-8">
//             <button
//               onClick={confirmAllocation}
//               className="px-8 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition shadow-md"
//             >
//               ✅ Confirm & Save Allocation
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



// import { useState, useEffect } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { motion, AnimatePresence } from "framer-motion";
// import { ClipLoader, ScaleLoader, BarLoader } from "react-spinners";

// export default function FacultyAllocation() {
//   const [students, setStudents] = useState([]);
//   const [faculties, setFaculties] = useState([]);
//   const [allocations, setAllocations] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [allocationDone, setAllocationDone] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const [currentStep, setCurrentStep] = useState("");
//   const [stats, setStats] = useState({});
//   const token = localStorage.getItem("token");

//   // 1️⃣ Fetch data with enhanced loading
//   useEffect(() => {
//     async function fetchData() {
//       setCurrentStep("Loading data...");
//       try {
//         const [studentsRes, facultiesRes] = await Promise.all([
//           axios.get("http://localhost:5000/api/students", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//           axios.get("http://localhost:5000/api/auth"),
//         ]);
//         setStudents(studentsRes.data);
//         setFaculties(facultiesRes.data);
        
//         // Calculate initial stats
//         calculateStats(studentsRes.data, facultiesRes.data);
//       } catch (err) {
//         showErrorAlert("Failed to fetch data from server", "Data Loading Error");
//       }
//     }
//     fetchData();
//   }, [token]);

//   const calculateStats = (studentsData, facultiesData) => {
//     const unassignedStudents = studentsData.filter(s => !s.assignedFaculty);
//     const availableCapacity = facultiesData.reduce((sum, f) => sum + (f.totalCapacity - f.currentAllocated), 0);
    
//     setStats({
//       totalStudents: studentsData.length,
//       unassignedStudents: unassignedStudents.length,
//       totalFaculties: facultiesData.length,
//       availableCapacity,
//       avgExperience: (facultiesData.reduce((sum, f) => sum + (f.experience || 0), 0) / facultiesData.length).toFixed(1)
//     });
//   };

//   const showSuccessAlert = (message, title = "Success") => {
//     Swal.fire({
//       title: `<div class="flex items-center justify-center"><i class="fas fa-check-circle text-green-500 text-4xl mr-3"></i><span class="text-xl font-bold">${title}</span></div>`,
//       html: `<div class="text-center py-4"><p class="text-gray-700">${message}</p></div>`,
//       background: '#fff',
//       showConfirmButton: true,
//       confirmButtonColor: '#10B981',
//       confirmButtonText: '<i class="fas fa-thumbs-up mr-2"></i>Continue',
//       customClass: {
//         popup: 'rounded-2xl shadow-2xl border border-green-100',
//         confirmButton: 'px-6 py-3 rounded-lg font-semibold'
//       }
//     });
//   };

//   const showErrorAlert = (message, title = "Error") => {
//     Swal.fire({
//       title: `<div class="flex items-center justify-center"><i class="fas fa-exclamation-circle text-red-500 text-4xl mr-3"></i><span class="text-xl font-bold">${title}</span></div>`,
//       html: `<div class="text-center py-4"><p class="text-gray-700">${message}</p></div>`,
//       background: '#fff',
//       showConfirmButton: true,
//       confirmButtonColor: '#EF4444',
//       confirmButtonText: '<i class="fas fa-redo mr-2"></i>Try Again',
//       customClass: {
//         popup: 'rounded-2xl shadow-2xl border border-red-100',
//         confirmButton: 'px-6 py-3 rounded-lg font-semibold'
//       }
//     });
//   };

//   // 2️⃣ Enhanced scoring logic with more factors
//   const scoreFacultyForStudent = (student, faculty) => {
//     if (getFacultyLoad(faculty) >= faculty.totalCapacity) return -Infinity;
    
//     let score = 0;
    
//     // Primary expertise matching (highest weight)
//     if (faculty.expertise.includes(student.preferredDepartment1)) score += 80;
//     if (faculty.expertise.includes(student.preferredDepartment2)) score += 35;
    
//     // Secondary factors
//     if (faculty.language.includes(student.languagePreference)) score += 15;
    
//     // Capacity optimization (prefer faculties with more available capacity)
//     const availableCapacity = faculty.totalCapacity - getFacultyLoad(faculty);
//     score += availableCapacity * 3;
    
//     // Experience bonus (but not too heavy)
//     score += (faculty.experience || 0) * 0.8;
    
//     // Regional preference if applicable
//     if (faculty.region === student.region) score += 10;
    
//     // Department alignment bonus
//     if (faculty.department === student.preferredDepartment1) score += 20;
    
//     return score;
//   };

//   const getFacultyLoad = (faculty) => faculty.tempAllocated ?? faculty.currentAllocated;

//   // 3️⃣ Enhanced faculty selection with fallback logic
//   const pickBestFaculty = (student) => {
//     const candidates = faculties.filter(f => getFacultyLoad(f) < f.totalCapacity);
//     if (!candidates.length) return null;

//     const scoredCandidates = candidates
//       .map(f => ({ 
//         faculty: f, 
//         score: scoreFacultyForStudent(student, f),
//         matchLevel: calculateMatchLevel(student, f)
//       }))
//       .sort((a, b) => b.score - a.score);

//     return scoredCandidates[0]?.faculty ?? null;
//   };

//   const calculateMatchLevel = (student, faculty) => {
//     if (faculty.expertise.includes(student.preferredDepartment1)) return "Perfect";
//     if (faculty.expertise.includes(student.preferredDepartment2)) return "Good";
//     if (faculty.department === student.preferredDepartment1) return "Department";
//     return "General";
//   };

//   // 4️⃣ Enhanced Gemini NLP with better prompts
//   const getGeminiReason = async (student, faculty, matchLevel) => {
//     try {
//       const API_KEY = "AIzaSyBFUl2oQ5eaGo9jAy0jWM5qonW7KhzStlk";
//       const modelId = "gemini-2.0-flash";
//       const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${API_KEY}`;
      
//       const prompt = `
// As an AI Academic Advisor, provide a professional explanation for this faculty-student allocation.

// FACULTY PROFILE:
// - Name: ${faculty.name} (${faculty.empID})
// - Department: ${faculty.department}
// - Expertise: ${faculty.expertise.join(", ")}
// - Experience: ${faculty.experience} years
// - Languages: ${faculty.language.join(", ")}
// - Current Load: ${getFacultyLoad(faculty)}/${faculty.totalCapacity} students

// STUDENT PROFILE:
// - Name: ${student.name} (${student.applicationId})
// - Primary Preference: ${student.preferredDepartment1}
// - Secondary Preference: ${student.preferredDepartment2 || "Not specified"}
// - Interest Area: ${student.interest || "General"}
// - Language: ${student.languagePreference}

// MATCH ANALYSIS:
// - Match Level: ${matchLevel}
// - Key Factors: ${getMatchFactors(student, faculty)}

// Please provide a concise, professional explanation (60-80 words) highlighting the strategic fit and educational benefits. Conclude with: "This optimized allocation was approved by Agentic AI Academic Agent."

// Focus on educational synergy and growth opportunities.
//       `.trim();

//       const resp = await fetch(url, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ 
//           contents: [{ 
//             role: "user", 
//             parts: [{ text: prompt }],
//             generationConfig: {
//               temperature: 0.7,
//               topK: 40,
//               topP: 0.95,
//               maxOutputTokens: 250,
//             }
//           }] 
//         }),
//       });
      
//       const data = await resp.json();
//       const reason = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
//       return reason.trim() || generateFallbackReason(student, faculty, matchLevel);
//     } catch (err) {
//       console.error("Gemini API error:", err);
//       return generateFallbackReason(student, faculty, matchLevel);
//     }
//   };

//   const getMatchFactors = (student, faculty) => {
//     const factors = [];
//     if (faculty.expertise.includes(student.preferredDepartment1)) factors.push("Primary expertise match");
//     if (faculty.expertise.includes(student.preferredDepartment2)) factors.push("Secondary expertise match");
//     if (faculty.language.includes(student.languagePreference)) factors.push("Language compatibility");
//     if (faculty.department === student.preferredDepartment1) factors.push("Department alignment");
//     return factors.join(", ") || "General academic fit";
//   };

//   const generateFallbackReason = (student, faculty, matchLevel) => {
//     const reasons = {
//       Perfect: `Perfect match! ${faculty.name}'s expertise in ${student.preferredDepartment1} directly aligns with ${student.name}'s primary interest. The faculty's ${faculty.experience} years of experience ensures quality mentorship.`,
//       Good: `Strong alignment between ${faculty.name}'s expertise and ${student.name}'s academic interests in ${student.preferredDepartment2}. Optimal capacity utilization with balanced workload.`,
//       Department: `Departmental alignment with ${faculty.department} provides institutional synergy. ${faculty.name}'s broad expertise offers comprehensive guidance.`,
//       General: `Strategic allocation based on available capacity and faculty expertise. ${faculty.name} provides solid foundational guidance for ${student.name}'s academic journey.`
//     };
    
//     return `${reasons[matchLevel]} This optimized allocation was approved by Agentic AI Academic Agent.`;
//   };

//   // 5️⃣ Enhanced allocation process with better progress tracking
//   const startAllocation = async () => {
//     setLoading(true);
//     setProgress(0);
//     setCurrentStep("Initializing AI Agent...");

//     // Show enhanced loading modal
//     Swal.fire({
//       title: '<div class="text-center"><i class="fas fa-robot text-blue-500 text-4xl mb-4"></i><h3 class="text-xl font-bold text-gray-800">Agentic AI Agent Working</h3></div>',
//       html: `
//         <div class="text-center space-y-4">
//           <div class="flex justify-center mb-2">
//             <ScaleLoader color="#3B82F6" height={30} width={4} />
//           </div>
//           <p class="text-gray-600 font-medium" id="current-step">Initializing AI Agent...</p>
//           <div class="w-full bg-gray-200 rounded-full h-3">
//             <div id="progress-bar" class="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500" style="width: 0%"></div>
//           </div>
//           <p class="text-sm text-gray-500" id="progress-text">0% Complete</p>
//         </div>
//       `,
//       background: '#fff',
//       showConfirmButton: false,
//       allowOutsideClick: false,
//       customClass: {
//         popup: 'rounded-2xl shadow-2xl border border-blue-100'
//       }
//     });

//     // Update progress in modal
//     const updateProgressDisplay = (step, progressValue) => {
//       const stepElement = document.getElementById('current-step');
//       const progressBar = document.getElementById('progress-bar');
//       const progressText = document.getElementById('progress-text');
      
//       if (stepElement) stepElement.textContent = step;
//       if (progressBar) progressBar.style.width = `${progressValue}%`;
//       if (progressText) progressText.textContent = `${progressValue}% Complete`;
//     };

//     try {
//       let tempFaculties = faculties.map(f => ({ ...f, tempAllocated: f.currentAllocated }));
//       const unassigned = students.filter(s => !s.assignedFaculty);
//       const newAlloc = {};

//       setCurrentStep("Analyzing student profiles...");
//       updateProgressDisplay("Analyzing student profiles...", 10);
//       await new Promise(resolve => setTimeout(resolve, 800));

//       setCurrentStep("Evaluating faculty expertise...");
//       updateProgressDisplay("Evaluating faculty expertise...", 25);
//       await new Promise(resolve => setTimeout(resolve, 600));

//       setCurrentStep("Optimizing allocation matches...");
//       updateProgressDisplay("Optimizing allocation matches...", 40);

//       for (let i = 0; i < unassigned.length; i++) {
//         const student = unassigned[i];
//         setCurrentStep(`Processing ${student.name}...`);
        
//         const faculty = pickBestFaculty(student);
//         if (faculty) {
//           faculty.tempAllocated += 1;
//           const matchLevel = calculateMatchLevel(student, faculty);
          
//           setCurrentStep(`Generating AI reasoning for ${student.name}...`);
//           const reason = await getGeminiReason(student, faculty, matchLevel);
//           newAlloc[student._id] = { faculty, reason, matchLevel };
//         } else {
//           newAlloc[student._id] = { faculty: null, reason: "No suitable faculty available with current capacity", matchLevel: "Unavailable" };
//         }

//         const currentProgress = Math.round(((i + 1) / unassigned.length) * 50) + 40;
//         setProgress(currentProgress);
//         updateProgressDisplay(`Processed ${i + 1}/${unassigned.length} students`, currentProgress);
        
//         // Small delay for smooth animation
//         await new Promise(resolve => setTimeout(resolve, 100));
//       }

//       setCurrentStep("Finalizing allocations...");
//       updateProgressDisplay("Finalizing allocations...", 95);
//       await new Promise(resolve => setTimeout(resolve, 500));

//       setAllocations(newAlloc);
//       setAllocationDone(true);
      
//       // Calculate final stats
//       const assignedCount = Object.values(newAlloc).filter(a => a.faculty).length;
//       setStats(prev => ({
//         ...prev,
//         allocatedNow: assignedCount,
//         remaining: unassigned.length - assignedCount
//       }));

//       Swal.close();
//       showSuccessAlert(`AI Agent successfully allocated ${assignedCount} students! Review the allocations below.`, "Allocation Complete");

//     } catch (error) {
//       console.error("Allocation error:", error);
//       Swal.close();
//       showErrorAlert("Allocation process failed. Please try again.", "Allocation Error");
//     } finally {
//       setLoading(false);
//       setProgress(100);
//     }
//   };

//   // 6️⃣ Enhanced confirmation with summary
//   const confirmAllocation = async () => {
//     const assignedCount = Object.values(allocations).filter(a => a.faculty).length;
    
//     Swal.fire({
//       title: '<div class="flex items-center justify-center"><i class="fas fa-clipboard-check text-green-500 text-3xl mr-3"></i><span class="text-xl font-bold">Confirm Allocation</span></div>',
//       html: `
//         <div class="text-left space-y-3">
//           <p class="text-gray-700"><strong>${assignedCount}</strong> students will be assigned to faculties.</p>
//           <div class="bg-blue-50 p-3 rounded-lg">
//             <p class="text-sm text-blue-700"><i class="fas fa-info-circle mr-2"></i>This will update student records and faculty allocation counts in the database.</p>
//           </div>
//         </div>
//       `,
//       icon: 'question',
//       showCancelButton: true,
//       confirmButtonColor: '#10B981',
//       cancelButtonColor: '#6B7280',
//       confirmButtonText: '<i class="fas fa-check mr-2"></i>Confirm & Save',
//       cancelButtonText: '<i class="fas fa-times mr-2"></i>Review Again',
//       customClass: {
//         popup: 'rounded-2xl shadow-2xl border border-green-100'
//       }
//     }).then(async result => {
//       if (!result.isConfirmed) return;
      
//       try {
//         setLoading(true);
//         let successCount = 0;
        
//         for (let studentId in allocations) {
//           const { faculty } = allocations[studentId];
//           if (!faculty) continue;

//           try {
//             await Promise.all([
//               axios.put(
//                 `http://localhost:5000/api/students/${studentId}`,
//                 { 
//                   assignedFaculty: faculty._id, 
//                   allocationReason: allocations[studentId].reason,
//                   allocationDate: new Date().toISOString()
//                 },
//                 { headers: { Authorization: `Bearer ${token}` } }
//               ),
//               axios.put(
//                 `http://localhost:5000/api/auth/${faculty._id}`,
//                 { currentAllocated: faculty.currentAllocated + 1 },
//                 { headers: { Authorization: `Bearer ${token}` } }
//               )
//             ]);
//             successCount++;
//           } catch (err) {
//             console.error(`Failed to update ${studentId}:`, err);
//           }
//         }
        
//         setLoading(false);
//         showSuccessAlert(`Successfully saved ${successCount} allocations to database!`, "Database Updated");
//         setAllocationDone(false);
        
//         // Refresh data
//         const [studentsRes, facultiesRes] = await Promise.all([
//           axios.get("http://localhost:5000/api/students", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//           axios.get("http://localhost:5000/api/auth"),
//         ]);
//         setStudents(studentsRes.data);
//         setFaculties(facultiesRes.data);
        
//       } catch (err) {
//         setLoading(false);
//         showErrorAlert("Failed to save some allocations. Please check the console.", "Save Error");
//       }
//     });
//   };

//   // 7️⃣ Enhanced render with professional UI
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-8"
//         >
//           <div className="inline-block bg-white p-6 rounded-2xl shadow-lg border border-blue-200 mb-6">
//             <i className="fas fa-robot text-5xl text-blue-600"></i>
//           </div>
//           <h1 className="text-4xl font-bold text-gray-800 mb-3">
//             Agentic AI Faculty Allocation
//           </h1>
//           <p className="text-gray-600 text-lg max-w-2xl mx-auto">
//             Intelligent faculty-student matching powered by advanced AI algorithms and NLP analysis
//           </p>
//         </motion.div>

//         {/* Stats Overview */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8"
//         >
//           <div className="bg-white rounded-xl p-4 shadow-lg border border-blue-100">
//             <div className="flex items-center">
//               <div className="bg-blue-100 p-3 rounded-lg mr-4">
//                 <i className="fas fa-users text-blue-600"></i>
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-gray-800">{stats.totalStudents || 0}</p>
//                 <p className="text-sm text-gray-600">Total Students</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-4 shadow-lg border border-purple-100">
//             <div className="flex items-center">
//               <div className="bg-purple-100 p-3 rounded-lg mr-4">
//                 <i className="fas fa-user-clock text-purple-600"></i>
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-gray-800">{stats.unassignedStudents || 0}</p>
//                 <p className="text-sm text-gray-600">Unassigned</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-4 shadow-lg border border-green-100">
//             <div className="flex items-center">
//               <div className="bg-green-100 p-3 rounded-lg mr-4">
//                 <i className="fas fa-chalkboard-teacher text-green-600"></i>
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-gray-800">{stats.totalFaculties || 0}</p>
//                 <p className="text-sm text-gray-600">Faculties</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-4 shadow-lg border border-orange-100">
//             <div className="flex items-center">
//               <div className="bg-orange-100 p-3 rounded-lg mr-4">
//                 <i className="fas fa-bullseye text-orange-600"></i>
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-gray-800">{stats.availableCapacity || 0}</p>
//                 <p className="text-sm text-gray-600">Available Capacity</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-4 shadow-lg border border-teal-100">
//             <div className="flex items-center">
//               <div className="bg-teal-100 p-3 rounded-lg mr-4">
//                 <i className="fas fa-star text-teal-600"></i>
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-gray-800">{stats.avgExperience || 0}</p>
//                 <p className="text-sm text-gray-600">Avg Experience</p>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Control Section */}
//         {!allocationDone && (
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2 }}
//             className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center mb-8"
//           >
//             <div className="max-w-2xl mx-auto">
//               <h3 className="text-2xl font-bold text-gray-800 mb-4">
//                 Start Intelligent Allocation
//               </h3>
//               <p className="text-gray-600 mb-6">
//                 Our AI agent will analyze student preferences, faculty expertise, and multiple factors to create optimal matches with detailed reasoning.
//               </p>
//               <motion.button
//                 onClick={startAllocation}
//                 disabled={loading}
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 className={`px-12 py-4 rounded-2xl font-bold text-white shadow-lg transition-all duration-300 ${
//                   loading 
//                     ? "bg-gray-400 cursor-not-allowed" 
//                     : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
//                 }`}
//               >
//                 {loading ? (
//                   <div className="flex items-center justify-center">
//                     <ClipLoader size={20} color="#ffffff" className="mr-3" />
//                     <span>AI Processing... {progress}%</span>
//                   </div>
//                 ) : (
//                   <div className="flex items-center justify-center">
//                     <i className="fas fa-play mr-3"></i>
//                     <span>Start AI Allocation</span>
//                   </div>
//                 )}
//               </motion.button>
//             </div>
//           </motion.div>
//         )}

//         {/* Loading State */}
//         {loading && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center"
//           >
//             <div className="max-w-md mx-auto">
//               <ScaleLoader color="#3B82F6" height={40} width={6} />
//               <p className="text-lg font-semibold text-gray-800 mt-4">{currentStep}</p>
//               <p className="text-gray-600 mt-2">Agentic AI is analyzing and optimizing allocations...</p>
//               <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
//                 <motion.div
//                   className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full"
//                   initial={{ width: "0%" }}
//                   animate={{ width: `${progress}%` }}
//                   transition={{ duration: 0.5 }}
//                 />
//               </div>
//               <p className="text-sm text-gray-500 mt-2">{progress}% Complete</p>
//             </div>
//           </motion.div>
//         )}

//         {/* Results Section */}
//         <AnimatePresence>
//           {allocationDone && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className="space-y-6"
//             >
//               {/* Results Header */}
//               <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-200">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-800 flex items-center">
//                       <i className="fas fa-check-circle text-green-500 mr-3"></i>
//                       Allocation Results
//                     </h2>
//                     <p className="text-gray-600">
//                       AI Agent has completed the allocation process. Review the matches below.
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-lg font-semibold text-gray-800">
//                       {stats.allocatedNow || 0} Students Allocated
//                     </p>
//                     <p className="text-sm text-gray-600">
//                       {stats.remaining || 0} could not be assigned
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Allocation Cards */}
//               {students.filter(s => !s.assignedFaculty).map((student, index) => {
//                 const alloc = allocations[student._id];
//                 const matchLevel = alloc?.matchLevel || "Unavailable";
                
//                 const matchLevelColors = {
//                   Perfect: "from-green-500 to-emerald-600",
//                   Good: "from-blue-500 to-cyan-600",
//                   Department: "from-purple-500 to-indigo-600",
//                   General: "from-orange-500 to-red-600",
//                   Unavailable: "from-gray-400 to-gray-600"
//                 };

//                 return (
//                   <motion.div
//                     key={student._id}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: index * 0.1 }}
//                     className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
//                   >
//                     {/* Card Header */}
//                     <div className={`bg-gradient-to-r ${matchLevelColors[matchLevel]} p-6`}>
//                       <div className="flex items-center justify-between">
//                         <div className="flex items-center space-x-4">
//                           <div className="bg-white/20 p-3 rounded-xl">
//                             <i className="fas fa-user-graduate text-white text-xl"></i>
//                           </div>
//                           <div>
//                             <h3 className="text-xl font-bold text-white">{student.name}</h3>
//                             <p className="text-white/80">ID: {student.applicationId}</p>
//                           </div>
//                         </div>
//                         <div className="bg-white/20 px-4 py-2 rounded-full">
//                           <span className="text-white font-semibold capitalize">{matchLevel} Match</span>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Card Body */}
//                     <div className="p-6">
//                       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                         {/* Student Info */}
//                         <div className="space-y-3">
//                           <h4 className="font-semibold text-gray-800 flex items-center">
//                             <i className="fas fa-user mr-2 text-blue-500"></i>
//                             Student Profile
//                           </h4>
//                           <DetailItem icon="fas fa-star" label="Primary Preference" value={student.preferredDepartment1} />
//                           <DetailItem icon="fas fa-star-half-alt" label="Secondary Preference" value={student.preferredDepartment2 || "Not specified"} />
//                           <DetailItem icon="fas fa-lightbulb" label="Interest" value={student.interest || "General"} />
//                           <DetailItem icon="fas fa-language" label="Language" value={student.languagePreference} />
//                         </div>

//                         {/* Faculty Assignment */}
//                         <div className="space-y-3">
//                           <h4 className="font-semibold text-gray-800 flex items-center">
//                             <i className="fas fa-chalkboard-teacher mr-2 text-green-500"></i>
//                             Faculty Assignment
//                           </h4>
//                           {alloc?.faculty ? (
//                             <>
//                               <DetailItem icon="fas fa-user-tie" label="Faculty" value={alloc.faculty.name} />
//                               <DetailItem icon="fas fa-id-card" label="Employee ID" value={alloc.faculty.empID} />
//                               <DetailItem icon="fas fa-building" label="Department" value={alloc.faculty.department} />
//                               <DetailItem icon="fas fa-clock" label="Experience" value={`${alloc.faculty.experience} years`} />
//                               <DetailItem icon="fas fa-users" label="New Load" value={`${getFacultyLoad(alloc.faculty)}/${alloc.faculty.totalCapacity}`} />
//                             </>
//                           ) : (
//                             <div className="text-center py-4">
//                               <i className="fas fa-exclamation-triangle text-yellow-500 text-2xl mb-2"></i>
//                               <p className="text-gray-600">No suitable faculty available</p>
//                             </div>
//                           )}
//                         </div>

//                         {/* AI Reasoning */}
//                         <div className="space-y-3">
//                           <h4 className="font-semibold text-gray-800 flex items-center">
//                             <i className="fas fa-robot mr-2 text-purple-500"></i>
//                             AI Analysis
//                           </h4>
//                           <div className="bg-gray-50 rounded-lg p-4">
//                             <p className="text-sm text-gray-700 leading-relaxed">
//                               {alloc?.reason || "Generating analysis..."}
//                             </p>
//                             <div className="flex items-center mt-3 pt-3 border-t border-gray-200">
//                               <i className="fas fa-shield-alt text-blue-500 mr-2"></i>
//                               <span className="text-xs text-gray-500">Verified by Agentic AI Academic Agent</span>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </motion.div>
//                 );
//               })}

//               {/* Action Button */}
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.5 }}
//                 className="flex justify-center pt-6"
//               >
//                 <button
//                   onClick={confirmAllocation}
//                   className="px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center"
//                 >
//                   <i className="fas fa-check-circle mr-3"></i>
//                   Confirm & Save Allocations
//                 </button>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Font Awesome CDN */}
//       <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
//     </div>
//   );
// }

// // Helper Components
// const DetailItem = ({ icon, label, value }) => (
//   <div className="flex items-center justify-between py-2">
//     <div className="flex items-center">
//       <i className={`${icon} text-gray-400 mr-3 text-sm`}></i>
//       <span className="text-sm text-gray-600">{label}</span>
//     </div>
//     <span className="text-sm font-medium text-gray-800">{value}</span>
//   </div>
// );




// import { useState, useEffect } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { motion, AnimatePresence } from "framer-motion";
// import { ClipLoader, ScaleLoader, PulseLoader } from "react-spinners";

// export default function FacultyAllocation() {
//   const [students, setStudents] = useState([]);
//   const [faculties, setFaculties] = useState([]);
//   const [allocations, setAllocations] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [allocationDone, setAllocationDone] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const [currentPhase, setCurrentPhase] = useState("");
//   const [expandedStudent, setExpandedStudent] = useState(null);
//   const [stats, setStats] = useState({});
//   const token = localStorage.getItem("token");

//   // Phases for AI Agent workflow
//   const phases = [
//     { name: "collecting", label: "Collecting Data", icon: "fas fa-database", duration: 1500 },
//     { name: "analyzing", label: "Analyzing Profiles", icon: "fas fa-chart-line", duration: 2000 },
//     { name: "matching", label: "Generating Matches", icon: "fas fa-brain", duration: 1500 },
//     { name: "reasoning", label: "Finalizing Insights", icon: "fas fa-robot", duration: 2100 }
//   ];

//   // 1️⃣ Fetch data
//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const [studentsRes, facultiesRes] = await Promise.all([
//           axios.get("http://localhost:5000/api/students", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//           axios.get("http://localhost:5000/api/auth"),
//         ]);
//         setStudents(studentsRes.data);
//         setFaculties(facultiesRes.data);
//         calculateStats(studentsRes.data, facultiesRes.data);
//       } catch (err) {
//         showErrorAlert("Failed to fetch data from server", "Connection Error");
//       }
//     }
//     fetchData();
//   }, [token]);

//   const calculateStats = (studentsData, facultiesData) => {
//     const unassignedStudents = studentsData.filter(s => !s.assignedFaculty);
    
//     // const totalCapacity = facultiesData.reduce((sum, f) => sum + f.totalCapacity,0);
//     const totalCapacity = facultiesData.reduce((sum, f) => sum + (f.totalCapacity || 0), 0);
//     const usedCapacity = facultiesData.reduce((sum, f) => sum +( f.currentAllocated||0),0);
//     const availableCapacity = totalCapacity - usedCapacity;
//     console.log("me  ",totalCapacity)
//     setStats({
//       totalStudents: studentsData.length,
//       unassignedStudents: unassignedStudents.length,
//       totalFaculties: facultiesData.length,
//       totalCapacity,
//       usedCapacity,
//       availableCapacity,
//       utilizationRate: totalCapacity > 0 ? ((usedCapacity / totalCapacity) * 100).toFixed(1) : 0
//     });
//   };

//   const showSuccessAlert = (message, title = "Success") => {
//     Swal.fire({
//       title: `<div class="flex items-center justify-center"><i class="fas fa-check-circle text-green-500 text-4xl mr-3"></i><span class="text-xl font-bold">${title}</span></div>`,
//       html: `<div class="text-center py-4"><p class="text-gray-700">${message}</p></div>`,
//       background: '#fff',
//       showConfirmButton: true,
//       confirmButtonColor: '#10B981',
//       confirmButtonText: '<i class="fas fa-thumbs-up mr-2"></i>Continue',
//       customClass: {
//         popup: 'rounded-2xl shadow-2xl border border-green-100'
//       }
//     });
//   };

//   const showErrorAlert = (message, title = "Error") => {
//     Swal.fire({
//       title: `<div class="flex items-center justify-center"><i class="fas fa-exclamation-circle text-red-500 text-4xl mr-3"></i><span class="text-xl font-bold">${title}</span></div>`,
//       html: `<div class="text-center py-4"><p class="text-gray-700">${message}</p></div>`,
//       background: '#fff',
//       showConfirmButton: true,
//       confirmButtonColor: '#EF4444',
//       confirmButtonText: '<i class="fas fa-redo mr-2"></i>Try Again',
//       customClass: {
//         popup: 'rounded-2xl shadow-2xl border border-red-100'
//       }
//     });
//   };

//   // 2️⃣ Enhanced scoring logic
//   const scoreFacultyForStudent = (student, faculty) => {
//     if (getFacultyLoad(faculty) >= faculty.totalCapacity) return -Infinity;
    
//     let score = 0;
    
//     // Primary expertise matching
//     if (faculty.expertise.includes(student.preferredDepartment1)) score += 85;
//     if (faculty.expertise.includes(student.preferredDepartment2)) score += 40;
    
//     // Language compatibility
//     if (faculty.language.includes(student.languagePreference)) score += 20;
    
//     // Capacity optimization
//     const availableCapacity = faculty.totalCapacity - getFacultyLoad(faculty);
//     score += availableCapacity * 4;
    
//     // Experience with diminishing returns
//     score += Math.min(faculty.experience || 0, 20) * 1.2;
    
//     // Department alignment
//     if (faculty.department === student.preferredDepartment1) score += 25;
    
//     return score;
//   };

//   const getFacultyLoad = (faculty) => faculty.tempAllocated ?? faculty.currentAllocated;

//   // 3️⃣ Faculty selection with match quality
//   const pickBestFaculty = (student) => {
//     const candidates = faculties.filter(f => getFacultyLoad(f) < f.totalCapacity);
//     if (!candidates.length) return null;

//     const scoredCandidates = candidates
//       .map(f => ({ 
//         faculty: f, 
//         score: scoreFacultyForStudent(student, f),
//         matchQuality: calculateMatchQuality(student, f)
//       }))
//       .sort((a, b) => b.score - a.score);

//     return scoredCandidates[0]?.faculty ?? null;
//   };

//   const calculateMatchQuality = (student, faculty) => {
//     const factors = [];
//     let quality = "Good";

//     if (faculty.expertise.includes(student.preferredDepartment1)) {
//       factors.push("primary expertise");
//       quality = "Excellent";
//     }
//     if (faculty.expertise.includes(student.preferredDepartment2)) {
//       factors.push("secondary expertise");
//       if (quality !== "Excellent") quality = "Very Good";
//     }
//     if (faculty.language.includes(student.languagePreference)) {
//       factors.push("language");
//     }
//     if (faculty.department === student.preferredDepartment1) {
//       factors.push("department alignment");
//     }

//     return { quality, factors };
//   };

//   // 4️⃣ Enhanced Gemini NLP with natural responses
//   const getGeminiReason = async (student, faculty, matchQuality) => {
//     try {
//       const API_KEY = "AIzaSyBFUl2oQ5eaGo9jAy0jWM5qonW7KhzStlk";
//       const modelId = "gemini-2.0-flash";
//       const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${API_KEY}`;
      
//       const prompt = `
// As an AI Academic Advisor, provide a natural, conversational explanation for why this faculty is well-suited to guide this student.

// CONTEXT:
// Faculty ${faculty.name} (${faculty.department}) has expertise in ${faculty.expertise.slice(0, 3).join(", ")} and ${faculty.experience} years of experience. They speak ${faculty.language.join(", ")}.

// Student ${student.name} wants to focus on ${student.preferredDepartment1}${student.preferredDepartment2 ? ` with interest in ${student.preferredDepartment2}` : ""} and prefers ${student.languagePreference}.

// MATCH QUALITY: ${matchQuality.quality}
// KEY FACTORS: ${matchQuality.factors.join(", ")}

// Please write a brief (50-70 words), natural-sounding explanation that sounds like an academic advisor speaking to the student. Be specific about why this pairing works well. give unique and natural and real sutable to that 
// Write in a warm, professional tone.
//       `.trim();

//       const resp = await fetch(url, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ 
//           contents: [{ 
//             role: "user", 
//             parts: [{ text: prompt }],
//             generationConfig: {
//               temperature: 0.8,
//               topK: 40,
//               topP: 0.95,
//               maxOutputTokens: 200,
//             }
//           }] 
//         }),
//       });
      
//       const data = await resp.json();
//       return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || generateNaturalFallback(student, faculty, matchQuality);
//     } catch (err) {
//       return generateNaturalFallback(student, faculty, matchQuality);
//     }
//   };

//   const generateNaturalFallback = (student, faculty, matchQuality) => {
//     const templates = {
//       Excellent: `I'm pairing you with ${faculty.name} because their deep expertise in ${student.preferredDepartment1} aligns perfectly with your primary interest. With ${faculty.experience} years of experience and shared language proficiency, this match provides an ideal foundation for your academic growth. This pairing was recommended by the Agentic AI Academic System.`,
//       "Very Good": `${faculty.name} offers strong alignment with your academic interests in ${student.preferredDepartment2}, complemented by relevant expertise in ${faculty.expertise[0]}. Their ${faculty.experience} years of experience will provide valuable guidance for your learning journey. This pairing was recommended by the Agentic AI Academic System.`,
//       Good: `Based on available capacity and academic compatibility, ${faculty.name} from ${faculty.department} is well-positioned to support your studies in ${student.preferredDepartment1}. Their broad experience and available mentorship capacity make this a solid academic pairing. This pairing was recommended by the Agentic AI Academic System.`
//     };

//     return templates[matchQuality.quality] || templates.Good;
//   };

//   // 5️⃣ Autonomous AI Agent workflow
//   const startAllocation = async () => {
//     setLoading(true);
//     setProgress(0);
//     setCurrentPhase("Initializing AI Agent...");

//     // Show enhanced loading modal with phase tracking
//     Swal.fire({
//       title: '<div class="text-center"><i class="fas fa-robot text-blue-500 text-4xl mb-4 animate-pulse"></i><h3 class="text-xl font-bold text-gray-800">Agentic AI Agent Working</h3></div>',
//       html: `
//         <div class="text-center space-y-6">
//           <div class="flex justify-center mb-4">
//             <ScaleLoader color="#3B82F6" height={35} width={5} />
//           </div>
//           <div id="phase-display" class="space-y-4">
//             <div class="text-left">
//               <p class="text-gray-700 font-semibold mb-2" id="current-phase">Initializing AI Agent...</p>
//               <div class="w-full bg-gray-200 rounded-full h-2.5">
//                 <div id="phase-progress" class="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full transition-all duration-700" style="width: 0%"></div>
//               </div>
//             </div>
//           </div>
//           <div class="grid grid-cols-4 gap-2 mt-4" id="phase-indicators"></div>
//         </div>
//       `,
//       background: '#fff',
//       showConfirmButton: false,
//       allowOutsideClick: false,
//       width: '600px',
//       customClass: {
//         popup: 'rounded-2xl shadow-2xl border border-blue-100'
//       }
//     });

//     // Initialize phase indicators
//     const phaseIndicators = document.getElementById('phase-indicators');
//     if (phaseIndicators) {
//       phaseIndicators.innerHTML = phases.map(phase => `
//         <div class="text-center" id="phase-${phase.name}">
//           <div class="w-3 h-3 bg-gray-300 rounded-full mx-auto mb-1"></div>
//           <p class="text-xs text-gray-500">${phase.label.split(' ')[0]}</p>
//         </div>
//       `).join('');
//     }

//     const updatePhaseDisplay = (phaseName, progressValue, description = "") => {
//       const phaseElement = document.getElementById('current-phase');
//       const progressBar = document.getElementById('phase-progress');
//       const phaseIndicator = document.getElementById(`phase-${phaseName}`);
      
//       if (phaseElement) {
//         phaseElement.innerHTML = description || `${phaseName}...`;
//       }
//       if (progressBar) {
//         progressBar.style.width = `${progressValue}%`;
//       }
//       if (phaseIndicator) {
//         const dot = phaseIndicator.querySelector('div');
//         dot.className = 'w-3 h-3 bg-blue-500 rounded-full mx-auto mb-1 animate-pulse';
//       }
//     };

//     try {
//       let tempFaculties = faculties.map(f => ({ ...f, tempAllocated: f.currentAllocated }));
//       const unassigned = students.filter(s => !s.assignedFaculty);
//       const newAlloc = {};

//       // Phase 1: Collecting Data
//       setCurrentPhase("collecting");
//       updatePhaseDisplay("collecting", 10, "📊 Collecting student and faculty profiles...");
//       await simulatePhase(phases[0].duration);
//       updatePhaseDisplay("collecting", 25, "✅ Data collection complete");

//       // Phase 2: Analyzing Profiles
//       setCurrentPhase("analyzing");
//       updatePhaseDisplay("analyzing", 30, "🔍 Analyzing student preferences and faculty expertise...");
//       await simulatePhase(phases[1].duration / 3);
//       updatePhaseDisplay("analyzing", 45, "📈 Evaluating compatibility factors...");
//       await simulatePhase(phases[1].duration / 3);
//       updatePhaseDisplay("analyzing", 60, "✅ Profile analysis complete");

//       // Phase 3: Generating Matches
//       setCurrentPhase("matching");
//       updatePhaseDisplay("matching", 65, "🎯 Generating optimal faculty-student matches...");
      
//       for (let i = 0; i < unassigned.length; i++) {
//         const student = unassigned[i];
//         const faculty = pickBestFaculty(student);
        
//         if (faculty) {
//           faculty.tempAllocated += 1;
//           const matchQuality = calculateMatchQuality(student, faculty);
//           newAlloc[student._id] = { faculty, matchQuality };
//         } else {
//           newAlloc[student._id] = { faculty: null, matchQuality: { quality: "Unavailable", factors: [] } };
//         }

//         const matchProgress = 65 + Math.round(((i + 1) / unassigned.length) * 20);
//         setProgress(matchProgress);
//         updatePhaseDisplay("matching", matchProgress, `🤝 Matching students... (${i + 1}/${unassigned.length})`);
        
//         await simulatePhase(50);
//       }

//       updatePhaseDisplay("matching", 85, "✅ Matching complete");

//       // Phase 4: Creating Insights
//       setCurrentPhase("reasoning");
//       updatePhaseDisplay("reasoning", 87, "💡 Generating personalized insights...");
      
//       for (let i = 0; i < unassigned.length; i++) {
//         const student = unassigned[i];
//         const alloc = newAlloc[student._id];
        
//         if (alloc.faculty) {
//           const reason = await getGeminiReason(student, alloc.faculty, alloc.matchQuality);
//           alloc.reason = reason;
//         } else {
//           alloc.reason = "Currently, all suitable faculty members have reached their capacity. We recommend checking back later or expanding your preference criteria.";
//         }

//         const reasoningProgress = 87 + Math.round(((i + 1) / unassigned.length) * 13);
//         setProgress(reasoningProgress);
//         updatePhaseDisplay("reasoning", reasoningProgress, `🧠 Creating insights... (${i + 1}/${unassigned.length})`);
        
//         await simulatePhase(100);
//       }

//       updatePhaseDisplay("reasoning", 100, "✅ All insights generated");
//       await simulatePhase(500);

//       setAllocations(newAlloc);
//       setAllocationDone(true);
      
//       // Calculate final stats
//       const assignedCount = Object.values(newAlloc).filter(a => a.faculty).length;
//       setStats(prev => ({
//         ...prev,
//         allocatedNow: assignedCount,
//         remaining: unassigned.length - assignedCount,
//         successRate: unassigned.length > 0 ? ((assignedCount / unassigned.length) * 100).toFixed(1) : 0
//       }));

//       Swal.close();
//       showSuccessAlert(`AI Agent successfully processed ${unassigned.length} students and created ${assignedCount} optimal matches!`, "Allocation Complete");

//     } catch (error) {
//       console.error("Allocation error:", error);
//       Swal.close();
//       showErrorAlert("The allocation process encountered an issue. Please try again.", "Processing Error");
//     } finally {
//       setLoading(false);
//       setProgress(100);
//     }
//   };

//   const simulatePhase = (duration) => new Promise(resolve => setTimeout(resolve, duration));

//   // 6️⃣ Confirmation with enhanced summary
//   const confirmAllocation = async () => {
//     const assignedCount = Object.values(allocations).filter(a => a.faculty).length;
    
//     Swal.fire({
//       title: '<div class="flex items-center justify-center"><i class="fas fa-clipboard-check text-green-500 text-3xl mr-3"></i><span class="text-xl font-bold">Confirm Allocation</span></div>',
//       html: `
//         <div class="text-left space-y-4">
//           <div class="bg-green-50 p-4 rounded-lg border border-green-200">
//             <p class="text-green-800 font-semibold"><i class="fas fa-check-circle mr-2"></i>Ready to save ${assignedCount} allocations</p>
//           </div>
//           <div class="grid grid-cols-2 gap-4 text-sm">
//             <div class="text-center p-3 bg-blue-50 rounded-lg">
//               <p class="text-2xl font-bold text-blue-600">${assignedCount}</p>
//               <p class="text-blue-700">Students Assigned</p>
//             </div>
//             <div class="text-center p-3 bg-purple-50 rounded-lg">
//               <p class="text-2xl font-bold text-purple-600">${stats.successRate}%</p>
//               <p class="text-purple-700">Success Rate</p>
//             </div>
//           </div>
//           <p class="text-gray-600 text-sm"><i class="fas fa-info-circle mr-2"></i>This will update student records and faculty allocation counts.</p>
//         </div>
//       `,
//       icon: 'question',
//       showCancelButton: true,
//       confirmButtonColor: '#10B981',
//       cancelButtonColor: '#6B7280',
//       confirmButtonText: '<i class="fas fa-save mr-2"></i>Save Allocations',
//       cancelButtonText: '<i class="fas fa-edit mr-2"></i>Review Again',
//       customClass: {
//         popup: 'rounded-2xl shadow-2xl border border-green-100'
//       }
//     }).then(async result => {
//       if (!result.isConfirmed) return;
      
//       try {
//         setLoading(true);
//         let successCount = 0;
        
//         for (let studentId in allocations) {
//           const { faculty } = allocations[studentId];
//           if (!faculty) continue;

//           try {
//             await Promise.all([
//               axios.put(
//                 `http://localhost:5000/api/students/${studentId}`,
//                 { 
//                   assignedFaculty: faculty._id, 
//                   allocationReason: allocations[studentId].reason,
//                   allocationDate: new Date().toISOString(),
//                   allocationStatus: "confirmed"
//                 },
//                 { headers: { Authorization: `Bearer ${token}` } }
//               ),
//               axios.put(
//                 `http://localhost:5000/api/auth/${faculty._id}`,
//                 { currentAllocated: faculty.currentAllocated + 1 },
//                 { headers: { Authorization: `Bearer ${token}` } }
//               )
//             ]);
//             successCount++;
//           } catch (err) {
//             console.error(`Failed to update ${studentId}:`, err);
//           }
//         }
        
//         setLoading(false);
//         showSuccessAlert(`Successfully saved ${successCount} allocations to the database! The system has been updated.`, "Database Updated");
//         setAllocationDone(false);
        
//         // Refresh data
//         const [studentsRes, facultiesRes] = await Promise.all([
//           axios.get("http://localhost:5000/api/students", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//           axios.get("http://localhost:5000/api/auth"),
//         ]);
//         setStudents(studentsRes.data);
//         setFaculties(facultiesRes.data);
        
//       } catch (err) {
//         setLoading(false);
//         showErrorAlert("Some allocations couldn't be saved. Please check the console for details.", "Save Error");
//       }
//     });
//   };

//   // 7️⃣ Toggle student details
//   const toggleStudentDetails = (studentId) => {
//     setExpandedStudent(expandedStudent === studentId ? null : studentId);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-8"
//         >
//           <div className="inline-block bg-white p-6 rounded-2xl shadow-lg border border-blue-200 mb-6">
//             <i className="fas fa-robot text-5xl text-blue-600"></i>
//           </div>
//           <h1 className="text-4xl font-bold text-gray-800 mb-3">
//             Agentic AI Faculty Allocation
//           </h1>
//           <p className="text-gray-600 text-lg max-w-2xl mx-auto">
//             Autonomous AI agent intelligently matching students with optimal faculty mentors
//           </p>
//         </motion.div>

//         {/* Stats Overview */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
//         >
//           <div className="bg-white rounded-xl p-4 shadow-lg border border-blue-100">
//             <div className="flex items-center">
//               <div className="bg-blue-100 p-3 rounded-lg mr-4">
//                 <i className="fas fa-users text-blue-600"></i>
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-gray-800">{stats.unassignedStudents || 0}</p>
//                 <p className="text-sm text-gray-600">Unassigned Students</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-4 shadow-lg border border-green-100">
//             <div className="flex items-center">
//               <div className="bg-green-100 p-3 rounded-lg mr-4">
//                 <i className="fas fa-chalkboard-teacher text-green-600"></i>
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-gray-800">{stats.totalFaculties || 0}</p>
//                 <p className="text-sm text-gray-600">Available Faculty</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-4 shadow-lg border border-purple-100">
//             <div className="flex items-center">
//               <div className="bg-purple-100 p-3 rounded-lg mr-4">
//                 <i className="fas fa-bullseye text-purple-600"></i>
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-gray-800">{stats.availableCapacity || 0}</p>
//                 <p className="text-sm text-gray-600">Available Capacity</p>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Control Section */}
//         {!allocationDone && !loading && (
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2 }}
//             className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center mb-8"
//           >
//             <div className="max-w-2xl mx-auto">
//               <h3 className="text-2xl font-bold text-gray-800 mb-4">
//                 Start Autonomous Allocation
//               </h3>
//               <p className="text-gray-600 mb-6">
//                 Our AI agent will autonomously analyze, match, and provide natural-language explanations for optimal faculty-student pairings.
//               </p>
//               <motion.button
//                 onClick={startAllocation}
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center mx-auto"
//               >
//                 <i className="fas fa-play mr-3"></i>
//                 Start AI Agent
//               </motion.button>
//             </div>
//           </motion.div>
//         )}

//         {/* Loading State */}
//         {loading && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center mb-8"
//           >
//             <div className="max-w-2xl mx-auto">
//               <ScaleLoader color="#3B82F6" height={40} width={6} />
//               <p className="text-lg font-semibold text-gray-800 mt-4 capitalize">{currentPhase}</p>
//               <p className="text-gray-600 mt-2">Agentic AI Agent is working...</p>
//               <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
//                 <motion.div
//                   className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full"
//                   initial={{ width: "0%" }}
//                   animate={{ width: `${progress}%` }}
//                   transition={{ duration: 0.5 }}
//                 />
//               </div>
//               <p className="text-sm text-gray-500 mt-2">{progress}% Complete</p>
//             </div>
//           </motion.div>
//         )}

//         {/* Results Section */}
//         <AnimatePresence>
//           {allocationDone && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className="space-y-6"
//             >
//               {/* Results Header */}
//               <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-200">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-800 flex items-center">
//                       <i className="fas fa-check-circle text-green-500 mr-3"></i>
//                       Allocation Results
//                     </h2>
//                     <p className="text-gray-600">
//                       AI Agent has completed processing. Click on any student to view detailed matching information.
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-lg font-semibold text-gray-800">
//                       {stats.allocatedNow || 0} / {stats.unassignedStudents || 0} Assigned
//                     </p>
//                     <p className="text-sm text-gray-600">
//                       Success Rate: {stats.successRate || 0}%
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Allocation Cards */}
//               {students.filter(s => !s.assignedFaculty).map((student, index) => {
//                 const alloc = allocations[student._id];
//                 const isExpanded = expandedStudent === student._id;
                
//                 const qualityColors = {
//                   Excellent: "from-green-500 to-emerald-600",
//                   "Very Good": "from-blue-500 to-cyan-600",
//                   Good: "from-purple-500 to-indigo-600",
//                   Unavailable: "from-gray-400 to-gray-600"
//                 };

//                 return (
//                   <motion.div
//                     key={student._id}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: index * 0.05 }}
//                     className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
//                     onClick={() => toggleStudentDetails(student._id)}
//                   >
//                     {/* Compact Header */}
//                     <div className={`bg-gradient-to-r ${qualityColors[alloc?.matchQuality?.quality] || qualityColors.Good} p-4`}>
//                       <div className="flex items-center justify-between">
//                         <div className="flex items-center space-x-4">
//                           <div className="bg-white/20 p-2 rounded-lg">
//                             <i className="fas fa-user-graduate text-white text-2xl"></i>
//                           </div>
//                           <div>
//                             <h3 className="text-lg font-bold text-white">{student.name}</h3>
//                             <p className="text-white/80 text-sm">ID: {student.applicationId} • {student.preferredDepartment1}</p>
//                           </div>
                          
//                         </div>
//                                                 <div className="flex items-center space-x-4">
//                           <div className="bg-white/20 p-2 rounded-lg">
//                             <i className="fas fa-chalkboard-teacher  text-white text-2xl"></i>
                           
//                           </div>
//                           <div>
//                             <h3 className="text-lg font-bold text-white">{student.name}</h3>
//                             <p className="text-white/80 text-sm">ID: {student.applicationId} • {student.preferredDepartment1}</p>
//                           </div>
                          
//                         </div>
//                         <div className="flex items-center space-x-3">
//                           <div className="bg-white/20 px-3 py-1 rounded-full">
//                             <span className="text-white font-semibold text-sm capitalize">
//                               {alloc?.matchQuality?.quality || "Processing"} Match
//                             </span>
//                           </div>
//                           <i className={`fas fa-chevron-${isExpanded ? 'up' : 'down'} text-white transition-transform duration-300`}></i>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Expandable Details */}
//                     <AnimatePresence>
//                       {isExpanded && (
//                         <motion.div
//                           initial={{ opacity: 0, height: 0 }}
//                           animate={{ opacity: 1, height: "auto" }}
//                           exit={{ opacity: 0, height: 0 }}
//                           transition={{ duration: 0.3 }}
//                           className="overflow-hidden"
//                         >
//                           <div className="p-6 border-t border-gray-200">
//                             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                               {/* Student Profile */}
//                               <div className="space-y-4">
//                                 <h4 className="font-semibold text-gray-800 flex items-center text-lg">
//                                   <i className="fas fa-user-graduate mr-3 text-blue-500"></i>
//                                   Student Profile
//                                 </h4>
//                                 <div className="space-y-3">
//                                   <DetailItem icon="fas fa-star" label="Primary Interest" value={student.preferredDepartment1} />
//                                   <DetailItem icon="fas fa-star-half-alt" label="Secondary Interest" value={student.preferredDepartment2 || "Not specified"} />
//                                   <DetailItem icon="fas fa-lightbulb" label="Academic Focus" value={student.interest || "General studies"} />
//                                   <DetailItem icon="fas fa-language" label="Language Preference" value={student.languagePreference} />
//                                 </div>
//                               </div>

//                               {/* Faculty Assignment */}
//                               <div className="space-y-4">
//                                 <h4 className="font-semibold text-gray-800 flex items-center text-lg">
//                                   <i className="fas fa-chalkboard-teacher mr-3 text-green-500"></i>
//                                   Faculty Assignment
//                                 </h4>
//                                 {alloc?.faculty ? (
//                                   <div className="space-y-3">
//                                     <DetailItem icon="fas fa-user-tie" label="Faculty Mentor" value={alloc.faculty.name} />
//                                     <DetailItem icon="fas fa-id-card" label="Employee ID" value={alloc.faculty.empID} />
//                                     <DetailItem icon="fas fa-building" label="Department" value={alloc.faculty.department} />
//                                     <DetailItem icon="fas fa-clock" label="Experience" value={`${alloc.faculty.experience} years`} />
//                                     {/* <DetailItem icon="fas fa-users" label="New Mentorship Load" value={`${getFacultyLoad(alloc.faculty)}/${alloc.faculty.totalCapacity} students`} /> */}
//                                     <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
//                                       <p className="text-sm text-blue-700">
//                                         <i className="fas fa-info-circle mr-2"></i>
//                                         <strong>Match Factors:</strong> {alloc.matchQuality.factors.join(", ")}
//                                       </p>
//                                     </div>
//                                   </div>
//                                 ) : (
//                                   <div className="text-center py-6">
//                                     <i className="fas fa-exclamation-triangle text-yellow-500 text-3xl mb-3"></i>
//                                     <p className="text-gray-600 font-semibold">No Available Faculty</p>
//                                     <p className="text-sm text-gray-500 mt-1">All suitable faculty are at full capacity</p>
//                                   </div>
//                                 )}
//                               </div>

//                               {/* AI Analysis */}
//                               <div className="space-y-4">
//                                 <h4 className="font-semibold text-gray-800 flex items-center text-lg">
//                                   <i className="fas fa-robot mr-3 text-purple-500"></i>
//                                   AI Analysis
//                                 </h4>
//                                 <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
//                                   <p className="text-gray-700 leading-relaxed">
//                                     {alloc?.reason || "Generating personalized analysis..."}
//                                   </p>
//                                   <div className="flex items-center mt-4 pt-3 border-t border-gray-300">
//                                     <i className="fas fa-shield-alt text-blue-500 mr-2"></i>
//                                     <span className="text-xs text-gray-500">Analysis provided by Agentic AI Academic System</span>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </motion.div>
//                 );
//               })}

//               {/* Action Button */}
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.5 }}
//                 className="flex justify-center pt-6"
//               >
//                 <button
//                   onClick={confirmAllocation}
//                   className="px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center"
//                 >
//                   <i className="fas fa-check-circle mr-3"></i>
//                   Confirm & Save Allocations
//                 </button>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Font Awesome CDN */}
//       <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
//     </div>
//   );
// }

// // Helper Component
// const DetailItem = ({ icon, label, value }) => (
//   <div className="flex items-center justify-between py-2">
//     <div className="flex items-center">
//       <i className={`${icon} text-gray-400 mr-3 text-sm`}></i>
//       <span className="text-sm text-gray-600">{label}</span>
//     </div>
//     <span className="text-sm font-medium text-gray-800 text-right">{value}</span>
//   </div>
// );




// import { useState, useEffect } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { motion, AnimatePresence } from "framer-motion";
// import { ClipLoader, ScaleLoader, PulseLoader } from "react-spinners";
// import  SimpleHeader from "../Layout/SimpleHeader";
// export default function FacultyAllocation() {
//   const [students, setStudents] = useState([]);
//   const [faculties, setFaculties] = useState([]);
//   const [allocations, setAllocations] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [allocationDone, setAllocationDone] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const [currentPhase, setCurrentPhase] = useState("");
//   const [expandedStudent, setExpandedStudent] = useState(null);
//   const [stats, setStats] = useState({});
//   const token = localStorage.getItem("token");

//   // Phases for AI Agent workflow
//   const phases = [
//     { name: "collecting", label: "Collecting Data", icon: "fas fa-database", duration: 1500 },
//     { name: "analyzing", label: "Analyzing Profiles", icon: "fas fa-chart-line", duration: 2000 },
//     { name: "matching", label: "Generating Matches", icon: "fas fa-brain", duration: 1500 },
//     { name: "reasoning", label: "Finalizing Insights", icon: "fas fa-robot", duration: 2100 }
//   ];

//   // 1️⃣ Fetch data
//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const [studentsRes, facultiesRes] = await Promise.all([
//           axios.get("http://localhost:5000/api/students", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//           axios.get("http://localhost:5000/api/auth"),
//         ]);
//         setStudents(studentsRes.data);
//         setFaculties(facultiesRes.data);
//         calculateStats(studentsRes.data, facultiesRes.data);
//       } catch (err) {
//         showErrorAlert("Failed to fetch data from server", "Connection Error");
//       }
//     }
//     fetchData();
//   }, [token]);

//   const calculateStats = (studentsData, facultiesData) => {
//     const unassignedStudents = studentsData.filter(s => !s.assignedFaculty);
//     const totalCapacity = facultiesData.reduce((sum, f) => sum + (f.totalCapacity || 0), 0);
//     const usedCapacity = facultiesData.reduce((sum, f) => sum + (f.currentAllocated || 0), 0);
//     const availableCapacity = totalCapacity - usedCapacity;
    
//     setStats({
//       totalStudents: studentsData.length,
//       unassignedStudents: unassignedStudents.length,
//       totalFaculties: facultiesData.length,
//       totalCapacity,
//       usedCapacity,
//       availableCapacity,
//       utilizationRate: totalCapacity > 0 ? ((usedCapacity / totalCapacity) * 100).toFixed(1) : 0
//     });
//   };

//   const showSuccessAlert = (message, title = "Success") => {
//     Swal.fire({
//       title: `<div class="flex items-center justify-center"><i class="fas fa-check-circle text-green-500 text-4xl mr-3"></i><span class="text-xl font-bold">${title}</span></div>`,
//       html: `<div class="text-center py-4"><p class="text-gray-700">${message}</p></div>`,
//       background: '#fff',
//       showConfirmButton: true,
//       confirmButtonColor: '#10B981',
//       confirmButtonText: '<i class="fas fa-thumbs-up mr-2"></i>Continue',
//       customClass: {
//         popup: 'rounded-2xl shadow-2xl border border-green-100'
//       }
//     });
//   };

//   const showErrorAlert = (message, title = "Error") => {
//     Swal.fire({
//       title: `<div class="flex items-center justify-center"><i class="fas fa-exclamation-circle text-red-500 text-4xl mr-3"></i><span class="text-xl font-bold">${title}</span></div>`,
//       html: `<div class="text-center py-4"><p class="text-gray-700">${message}</p></div>`,
//       background: '#fff',
//       showConfirmButton: true,
//       confirmButtonColor: '#EF4444',
//       confirmButtonText: '<i class="fas fa-redo mr-2"></i>Try Again',
//       customClass: {
//         popup: 'rounded-2xl shadow-2xl border border-red-100'
//       }
//     });
//   };

//   // 2️⃣ Enhanced scoring logic with capacity priority
//   const scoreFacultyForStudent = (student, faculty) => {
//     if (getFacultyLoad(faculty) >= faculty.totalCapacity) return -Infinity;
    
//     let score = 0;
    
//     // Primary expertise matching (highest priority)
//     if (faculty.expertise.includes(student.preferredDepartment1)) score += 90;
//     if (faculty.expertise.includes(student.preferredDepartment2)) score += 45;
    
//     // Language compatibility
//     if (faculty.language.includes(student.languagePreference)) score += 25;
    
//     // Capacity optimization - prioritize faculties with more available capacity
//     const availableCapacity = faculty.totalCapacity - getFacultyLoad(faculty);
//     score += availableCapacity * 5; // Increased weight for capacity
    
//     // Experience with diminishing returns
//     score += Math.min(faculty.experience || 0, 20) * 1.5;
    
//     // Department alignment
//     if (faculty.department === student.preferredDepartment1) score += 30;
    
//     return score;
//   };

//   const getFacultyLoad = (faculty) => faculty.tempAllocated ?? faculty.currentAllocated;

//   // 3️⃣ Enhanced faculty selection with capacity-based allocation
//   const pickBestFaculty = (student) => {
//     // Get all faculties with available capacity, sorted by score
//     const availableFaculties = faculties
//       .filter(f => getFacultyLoad(f) < f.totalCapacity)
//       .map(f => ({ 
//         faculty: f, 
//         score: scoreFacultyForStudent(student, f),
//         availableCapacity: f.totalCapacity - getFacultyLoad(f),
//         matchQuality: calculateMatchQuality(student, f)
//       }))
//       .sort((a, b) => {
//         // First sort by score, then by available capacity
//         if (b.score !== a.score) return b.score - a.score;
//         return b.availableCapacity - a.availableCapacity;
//       });

//     if (!availableFaculties.length) return null;

//     // Return the best matching faculty
//     return availableFaculties[0]?.faculty ?? null;
//   };

//   const calculateMatchQuality = (student, faculty) => {
//     const factors = [];
//     let quality = "Good";
//     let score = 0;

//     if (faculty.expertise.includes(student.preferredDepartment1)) {
//       factors.push("primary expertise");
//       quality = "Excellent";
//       score += 3;
//     }
//     if (faculty.expertise.includes(student.preferredDepartment2)) {
//       factors.push("secondary expertise");
//       if (quality !== "Excellent") quality = "Very Good";
//       score += 2;
//     }
//     if (faculty.language.includes(student.languagePreference)) {
//       factors.push("language compatibility");
//       score += 1;
//     }
//     if (faculty.department === student.preferredDepartment1) {
//       factors.push("department alignment");
//       score += 1;
//     }

//     // Adjust quality based on total score
//     if (score >= 4) quality = "Excellent";
//     else if (score >= 3) quality = "Very Good";
//     else if (score >= 2) quality = "Good";

//     return { quality, factors, score };
//   };

//   // 4️⃣ Enhanced Gemini NLP with more natural, unique responses
//   const getGeminiReason = async (student, faculty, matchQuality) => {
//     try {
//       const API_KEY = "AIzaSyBFUl2oQ5eaGo9jAy0jWM5qonW7KhzStlk";
//       const modelId = "gemini-2.0-flash";
//       const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${API_KEY}`;
      
//       const prompt = `
// As an experienced academic advisor, provide a genuine, personalized explanation for this faculty-student pairing. Avoid generic phrases and make it sound like real advice.

// STUDENT BACKGROUND:
// - ${student.name} is interested in ${student.preferredDepartment1}${student.preferredDepartment2 ? ` with secondary interest in ${student.preferredDepartment2}` : ''}
// - Language preference: ${student.languagePreference}
// - Academic focus: ${student.interest || 'Broad academic interests'}

// FACULTY STRENGTHS:
// - ${faculty.name} specializes in ${faculty.expertise.slice(0, 3).join(", ")}
// - ${faculty.experience} years of teaching/industry experience in ${faculty.department}
// - Languages: ${faculty.language.join(", ")}

// WHY THIS PAIRING WORKS:
// ${matchQuality.factors.map(factor => `- ${factor}`).join('\n')}

// Write a conversational, warm explanation (60-80 words) that sounds like you're personally recommending this mentor. Mention specific synergies and why this particular faculty member's background aligns with the student's goals. Be authentic and avoid AI-sounding language.

// End naturally without mentioning "AI system" - just sound like a helpful advisor.
//       `.trim();

//       const resp = await fetch(url, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ 
//           contents: [{ 
//             role: "user", 
//             parts: [{ text: prompt }],
//             generationConfig: {
//               temperature: 0.9, // Higher temperature for more creative responses
//               topK: 40,
//               topP: 0.95,
//               maxOutputTokens: 250,
//             }
//           }] 
//         }),
//       });
      
//       const data = await resp.json();
//       const response = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
//       return response || generateNaturalFallback(student, faculty, matchQuality);
//     } catch (err) {
//       console.log("Gemini API error, using fallback:", err);
//       return generateNaturalFallback(student, faculty, matchQuality);
//     }
//   };

//   const generateNaturalFallback = (student, faculty, matchQuality) => {
//     const expertiseAreas = faculty.expertise.slice(0, 2).join(" and ");
    
//     const templates = {
//       Excellent: `I'm really excited about pairing you with Prof. ${faculty.name}. Their deep expertise in ${expertiseAreas} aligns perfectly with your focus on ${student.preferredDepartment1}. With ${faculty.experience} years of experience and shared language skills, they can provide the specialized guidance you need to excel in your chosen field. This is exactly the kind of mentorship that helps students thrive.`,
//       "Very Good": `Prof. ${faculty.name} from ${faculty.department} is an excellent match for your interests. Their work in ${expertiseAreas} complements your academic goals beautifully, and their ${faculty.experience} years of experience means they bring valuable practical insights. The language compatibility will also make your communication smooth and effective.`,
//       Good: `Based on your interest in ${student.preferredDepartment1}, I recommend Prof. ${faculty.name}. They have solid expertise in relevant areas and good availability to provide the attention you deserve. Their background in ${faculty.department} and ${faculty.experience} years of experience will give you a strong foundation for your academic journey.`
//     };

//     return templates[matchQuality.quality] || `Prof. ${faculty.name} has the capacity and relevant background to support your studies in ${student.preferredDepartment1}. Their experience in ${faculty.department} and available mentorship time make this a practical and beneficial pairing for your academic development.`;
//   };

//   // 5️⃣ Enhanced allocation process with better capacity management
//   const startAllocation = async () => {
//     setLoading(true);
//     setProgress(0);
//     setCurrentPhase("Initializing AI Agent...");

//     // Show enhanced loading modal with phase tracking
//     Swal.fire({
//       title: '<div class="text-center"><i class="fas fa-robot text-blue-500 text-4xl mb-4 animate-pulse"></i><h3 class="text-xl font-bold text-gray-800">Agentic AI Allocation Agent</h3></div>',
//       html: `
//         <div class="text-center space-y-6">
//           <div class="flex justify-center mb-4">
//             <ScaleLoader color="#3B82F6" height={35} width={5} />
//           </div>
//           <div id="phase-display" class="space-y-4">
//             <div class="text-left">
//               <p class="text-gray-700 font-semibold mb-2" id="current-phase">Initializing AI Agent...</p>
//               <div class="w-full bg-gray-200 rounded-full h-2.5">
//                 <div id="phase-progress" class="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full transition-all duration-700" style="width: 0%"></div>
//               </div>
//             </div>
//           </div>
//           <div class="grid grid-cols-4 gap-2 mt-4" id="phase-indicators"></div>
//         </div>
//       `,
//       background: '#fff',
//       showConfirmButton: false,
//       allowOutsideClick: false,
//       width: '600px',
//       customClass: {
//         popup: 'rounded-2xl shadow-2xl border border-blue-100'
//       }
//     });

//     // Initialize phase indicators
//     const phaseIndicators = document.getElementById('phase-indicators');
//     if (phaseIndicators) {
//       phaseIndicators.innerHTML = phases.map(phase => `
//         <div class="text-center" id="phase-${phase.name}">
//           <div class="w-3 h-3 bg-gray-300 rounded-full mx-auto mb-1"></div>
//           <p class="text-xs text-gray-500">${phase.label.split(' ')[0]}</p>
//         </div>
//       `).join('');
//     }

//     const updatePhaseDisplay = (phaseName, progressValue, description = "") => {
//       const phaseElement = document.getElementById('current-phase');
//       const progressBar = document.getElementById('phase-progress');
//       const phaseIndicator = document.getElementById(`phase-${phaseName}`);
      
//       if (phaseElement) {
//         phaseElement.innerHTML = description || `${phaseName}...`;
//       }
//       if (progressBar) {
//         progressBar.style.width = `${progressValue}%`;
//       }
//       if (phaseIndicator) {
//         const dot = phaseIndicator.querySelector('div');
//         dot.className = 'w-3 h-3 bg-blue-500 rounded-full mx-auto mb-1 animate-pulse';
//       }
//     };

//     try {
//       // Create temporary allocation tracking
//       let tempFaculties = faculties.map(f => ({ 
//         ...f, 
//         tempAllocated: f.currentAllocated || 0,
//         originalCapacity: f.totalCapacity || 0
//       }));
      
//       const unassigned = students.filter(s => !s.assignedFaculty);
//       const newAlloc = {};

//       // Phase 1: Collecting Data
//       setCurrentPhase("collecting");
//       updatePhaseDisplay("collecting", 10, "📊 Gathering student profiles and faculty availability...");
//       await simulatePhase(phases[0].duration);
//       updatePhaseDisplay("collecting", 25, "✅ Loaded data for analysis");

//       // Phase 2: Analyzing Profiles
//       setCurrentPhase("analyzing");
//       updatePhaseDisplay("analyzing", 30, "🔍 Evaluating student interests and faculty expertise...");
//       await simulatePhase(phases[1].duration / 3);
//       updatePhaseDisplay("analyzing", 45, "📈 Assessing capacity utilization and compatibility...");
//       await simulatePhase(phases[1].duration / 3);
//       updatePhaseDisplay("analyzing", 60, "✅ Comprehensive analysis complete");

//       // Phase 3: Generating Matches with capacity optimization
//       setCurrentPhase("matching");
//       updatePhaseDisplay("matching", 65, "🎯 Optimizing faculty-student matches based on capacity...");
      
//       let allocatedCount = 0;
//       for (let i = 0; i < unassigned.length; i++) {
//         const student = unassigned[i];
        
//         // Find the best available faculty considering current temporary allocations
//         const faculty = pickBestFaculty(student);
        
//         if (faculty) {
//           // Update temporary allocation count
//           faculty.tempAllocated += 1;
//           allocatedCount++;
//           const matchQuality = calculateMatchQuality(student, faculty);
//           newAlloc[student._id] = { faculty, matchQuality, allocated: true };
//         } else {
//           // No faculty available with capacity
//           newAlloc[student._id] = { 
//             faculty: null, 
//             matchQuality: { quality: "Unavailable", factors: [], score: 0 },
//             allocated: false 
//           };
//         }

//         const matchProgress = 65 + Math.round(((i + 1) / unassigned.length) * 20);
//         setProgress(matchProgress);
//         updatePhaseDisplay("matching", matchProgress, `🤝 Matching students (${allocatedCount} allocated)...`);
        
//         await simulatePhase(30); // Reduced delay for better performance
//       }

//       updatePhaseDisplay("matching", 85, `✅ Matching complete - ${allocatedCount}/${unassigned.length} students assigned`);

//       // Phase 4: Creating Insights
//       setCurrentPhase("reasoning");
//       updatePhaseDisplay("reasoning", 87, "💡 Generating personalized mentorship insights...");
      
//       let insightsGenerated = 0;
//       for (let i = 0; i < unassigned.length; i++) {
//         const student = unassigned[i];
//         const alloc = newAlloc[student._id];
        
//         if (alloc.faculty) {
//           const reason = await getGeminiReason(student, alloc.faculty, alloc.matchQuality);
//           alloc.reason = reason;
//           insightsGenerated++;
//         } else {
//           alloc.reason = "Currently, all faculty members with relevant expertise have reached their mentorship capacity. We're working to expand our faculty resources. In the meantime, you might consider broadening your preference criteria or checking back during the next allocation cycle.";
//         }

//         const reasoningProgress = 87 + Math.round(((i + 1) / unassigned.length) * 13);
//         setProgress(reasoningProgress);
//         updatePhaseDisplay("reasoning", reasoningProgress, `🧠 Creating insights (${insightsGenerated} generated)...`);
        
//         await simulatePhase(80);
//       }

//       updatePhaseDisplay("reasoning", 100, "✅ All insights generated successfully");
//       await simulatePhase(500);

//       setAllocations(newAlloc);
//       setAllocationDone(true);
      
//       // Calculate final stats
//       const assignedCount = Object.values(newAlloc).filter(a => a.allocated).length;
//       setStats(prev => ({
//         ...prev,
//         allocatedNow: assignedCount,
//         remaining: unassigned.length - assignedCount,
//         successRate: unassigned.length > 0 ? ((assignedCount / unassigned.length) * 100).toFixed(1) : 0,
//         capacityUtilized: assignedCount
//       }));

//       Swal.close();
//       showSuccessAlert(
//         `Allocation complete! ${assignedCount} out of ${unassigned.length} students were successfully matched with faculty mentors based on available capacity and expertise alignment.`,
//         "Capacity-Based Allocation Complete"
//       );

//     } catch (error) {
//       console.error("Allocation error:", error);
//       Swal.close();
//       showErrorAlert("The allocation process encountered an issue. Please try again.", "Processing Error");
//     } finally {
//       setLoading(false);
//       setProgress(100);
//     }
//   };

//   const simulatePhase = (duration) => new Promise(resolve => setTimeout(resolve, duration));

//   // 6️⃣ Confirmation with enhanced summary
//   const confirmAllocation = async () => {
//     const assignedCount = Object.values(allocations).filter(a => a.allocated).length;
    
//     Swal.fire({
//       title: '<div class="flex items-center justify-center"><i class="fas fa-clipboard-check text-green-500 text-3xl mr-3"></i><span class="text-xl font-bold">Confirm Allocation</span></div>',
//       html: `
//         <div class="text-left space-y-4">
//           <div class="bg-green-50 p-4 rounded-lg border border-green-200">
//             <p class="text-green-800 font-semibold"><i class="fas fa-check-circle mr-2"></i>Ready to save ${assignedCount} faculty-student allocations</p>
//           </div>
//           <div class="grid grid-cols-1 gap-4 text-sm">
//             <div class="text-center p-3 bg-blue-50 rounded-lg">
//               <p class="text-2xl font-bold text-blue-600">${assignedCount}</p>
//               <p class="text-blue-700">Students Assigned</p>
//             </div>
            
//           </div>
//           <div class="bg-blue-50 p-3 rounded-lg border border-blue-200">
//             <p class="text-sm text-blue-700"><i class="fas fa-info-circle mr-2"></i>This will update student records with assigned faculty and increment faculty allocation counts.</p>
//           </div>
//         </div>
//       `,
//       icon: 'question',
//       showCancelButton: true,
//       confirmButtonColor: '#10B981',
//       cancelButtonColor: '#6B7280',
//       confirmButtonText: '<i class="fas fa-save mr-2"></i>Confirm Allocations',
//       cancelButtonText: '<i class="fas fa-edit mr-2"></i>Review Again',
//       customClass: {
//         popup: 'rounded-2xl shadow-2xl border border-green-100'
//       }
//     }).then(async result => {
//       if (!result.isConfirmed) return;
      
//       try {
//         setLoading(true);
//         let successCount = 0;
        
//         // Update allocations in database
//         for (let studentId in allocations) {
//           const { faculty, allocated } = allocations[studentId];
          
//           if (!allocated || !faculty) continue;

//           try {
//             await Promise.all([
//               // Update student with faculty assignment
//               axios.put(
//                 `http://localhost:5000/api/students/${studentId}`,
//                 { 
//                   assignedFaculty: faculty._id, 
//                   assignedFacultyName:faculty.name,
//                   allocationReason: allocations[studentId].reason,
//                   allocationDate: new Date().toISOString(),
//                   allocationStatus: "confirmed"
//                 },
//                 { headers: { Authorization: `Bearer ${token}` } }
//               ),
//               // Update faculty allocation count
//               axios.put(
//                 `http://localhost:5000/api/auth/${faculty._id}`,
//                 { currentAllocated: (faculty.currentAllocated || 0) + 1 },
//                 { headers: { Authorization: `Bearer ${token}` } }
//               )
//             ]);
//             successCount++;
//           } catch (err) {
//             console.error(`Failed to update allocation for student ${studentId}:`, err);
//           }
//         }
        
//         setLoading(false);
//         showSuccessAlert(
//           `Successfully saved ${successCount} faculty-student allocations! The system has been updated with the new mentorship assignments.`,
//           "Allocations Confirmed"
//         );
//         setAllocationDone(false);
        
//         // Refresh data to reflect changes
//         const [studentsRes, facultiesRes] = await Promise.all([
//           axios.get("http://localhost:5000/api/students", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//           axios.get("http://localhost:5000/api/auth"),
//         ]);
//         setStudents(studentsRes.data);
//         setFaculties(facultiesRes.data);
        
//       } catch (err) {
//         setLoading(false);
//         showErrorAlert(
//           "Some allocations couldn't be saved to the database. Please check the console for details and try again.",
//           "Save Error"
//         );
//       }
//     });
//   };

//   // 7️⃣ Toggle student details
//   const toggleStudentDetails = (studentId) => {
//     setExpandedStudent(expandedStudent === studentId ? null : studentId);
//   };

//   return (
//     <>
//     <SimpleHeader/>
   
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-8"
//         >
//           <div className="inline-block bg-white p-6 rounded-2xl shadow-lg border border-blue-200 mb-6">
//             <i className="fas fa-robot text-5xl text-blue-600"></i>
//           </div>
//           <h1 className="text-4xl font-bold text-gray-800 mb-3">
//             AI Faculty Allocation System
//           </h1>
//           <p className="text-gray-600 text-lg max-w-2xl mx-auto">
//             Intelligent capacity-based matching that ensures optimal faculty-student mentorship pairings
//           </p>
//         </motion.div>

//         {/* Stats Overview */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="grid grid-cols-2 lg:grid-cols-3 gap-10 mb-9"
//         >
//           <div className="bg-white rounded-xl p-4 shadow-lg border border-blue-100">
//             <div className="flex items-center">
//               <div className="bg-blue-100 p-3 rounded-lg mr-4">
//                 <i className="fas fa-users text-blue-600"></i>
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-gray-800">{stats.unassignedStudents || 0}</p>
//                 <p className="text-sm text-gray-600">Unassigned Students</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-4 shadow-lg border border-green-100">
//             <div className="flex items-center">
//               <div className="bg-green-100 p-3 rounded-lg mr-4">
//                 <i className="fas fa-chalkboard-teacher text-green-600"></i>
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-gray-800">{stats.totalFaculties || 0}</p>
//                 <p className="text-sm text-gray-600">Available Faculty</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-4 shadow-lg border border-purple-100">
//             <div className="flex items-center">
//               <div className="bg-purple-100 p-3 rounded-lg mr-4">
//                 <i className="fas fa-bullseye text-purple-600"></i>
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-gray-800">{stats.availableCapacity || 0}</p>
//                 <p className="text-sm text-gray-600">Available Capacity</p>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Control Section */}
//         {!allocationDone && !loading && (
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2 }}
//             className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center mb-8"
//           >
//             <div className="max-w-2xl mx-auto">
//               <h3 className="text-2xl font-bold text-gray-800 mb-4">
//                 Start Capacity-Based Allocation
//               </h3>
//               <p className="text-gray-600 mb-6">
//                 Our AI system will intelligently match students with faculty based on expertise alignment and available mentorship capacity, ensuring optimal resource utilization.
//               </p>
//               <motion.button
//                 onClick={startAllocation}
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center mx-auto"
//               >
//                 <i className="fas fa-play mr-3"></i>
//                 Start AI Allocation
//               </motion.button>
//             </div>
//           </motion.div>
//         )}

//         {/* Loading State */}
//         {loading && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center mb-8"
//           >
//             <div className="max-w-2xl mx-auto">
//               <ScaleLoader color="#3B82F6" height={40} width={6} />
//               <p className="text-lg font-semibold text-gray-800 mt-4 capitalize">{currentPhase}</p>
//               <p className="text-gray-600 mt-2">AI Allocation Agent processing...</p>
//               <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
//                 <motion.div
//                   className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full"
//                   initial={{ width: "0%" }}
//                   animate={{ width: `${progress}%` }}
//                   transition={{ duration: 0.5 }}
//                 />
//               </div>
//               <p className="text-sm text-gray-500 mt-2">{progress}% Complete</p>
//             </div>
//           </motion.div>
//         )}

//         {/* Results Section */}
//         <AnimatePresence>
//           {allocationDone && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className="space-y-6"
//             >
//               {/* Results Header */}
//               <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-200">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-800 flex items-center">
//                       <i className="fas fa-check-circle text-green-500 mr-3"></i>
//                       Allocation Results
//                     </h2>
//                     <p className="text-gray-600">
//                       Capacity-based allocation complete. Click on any student to view detailed matching rationale.
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-lg font-semibold text-gray-800">
//                       {stats.allocatedNow || 0} / {stats.unassignedStudents || 0} Assigned
//                     </p>
//                     <p className="text-sm text-gray-600">
//                       Success Rate: {stats.successRate || 0}% • Capacity Used: {stats.capacityUtilized || 0}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Allocation Cards */}
//               {students.filter(s => !s.assignedFaculty).map((student, index) => {
//                 const alloc = allocations[student._id];
//                 const isExpanded = expandedStudent === student._id;
//                 const isAllocated = alloc?.allocated;
                
//                 const qualityColors = {
//                   Excellent: "from-green-500 to-emerald-600",
//                   "Very Good": "from-blue-500 to-cyan-600",
//                   Good: "from-purple-500 to-indigo-600",
//                   Unavailable: "from-gray-400 to-gray-600"
//                 };

//                 const currentColor = qualityColors[alloc?.matchQuality?.quality] || 
//                                    (isAllocated ? qualityColors.Good : qualityColors.Unavailable);

//                 return (
//                   <motion.div
//                     key={student._id}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: index * 0.05 }}
//                     className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
//                     onClick={() => toggleStudentDetails(student._id)}
//                   >
//                     {/* Enhanced Compact Header */}
//                     <div className={`bg-gradient-to-r ${currentColor} p-4`}>
//                       <div className="flex items-center justify-between">
//                         {/* Student Info */}
//                         <div className="flex items-center space-x-4 flex-1">
//                           <div className="bg-white/20 p-2 rounded-lg">
//                             <i className="fas fa-user-graduate text-white text-xl"></i>
//                           </div>
//                           <div className="min-w-0 flex-1">
//                             <h3 className="text-lg font-bold text-white truncate">{student.name}</h3>
//                             <p className="text-white/80 text-sm truncate">
//                               ID: {student.applicationId} • {student.preferredDepartment1}
//                             </p>
//                           </div>
//                         </div>

//                         {/* Faculty Assignment Info */}
//                         <div className="flex items-center space-x-4 flex-1 justify-center">
//                           <div className="bg-white/20 p-2 rounded-lg">
//                             <i className={`fas ${isAllocated ? 'fa-chalkboard-teacher' : 'fa-times-circle'} text-white text-xl`}></i>
//                           </div>
//                           <div className="min-w-0 flex-1">
//                             <h3 className="text-lg font-bold text-white truncate">
//                               {isAllocated ? alloc.faculty.name : "Not Assigned"}
//                             </h3>
//                             <p className="text-white/80 text-sm truncate">
//                               {isAllocated ? 
//                                 `${alloc.faculty.department} • ID: ${alloc.faculty.empID}` : 
//                                 "No available capacity"
//                               }
//                             </p>
//                           </div>
//                         </div>

//                         {/* Match Quality & Expand Indicator */}
//                         <div className="flex items-center space-x-3">
//                           <div className="bg-white/20 px-3 py-1 rounded-full">
//                             <span className="text-white font-semibold text-sm capitalize">
//                               {isAllocated ? 
//                                 `${alloc.matchQuality.quality} Match` : 
//                                 "Unavailable"
//                               }
//                             </span>
//                           </div>
//                           <i className={`fas fa-chevron-${isExpanded ? 'up' : 'down'} text-white transition-transform duration-300`}></i>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Expandable Details */}
//                     <AnimatePresence>
//                       {isExpanded && (
//                         <motion.div
//                           initial={{ opacity: 0, height: 0 }}
//                           animate={{ opacity: 1, height: "auto" }}
//                           exit={{ opacity: 0, height: 0 }}
//                           transition={{ duration: 0.3 }}
//                           className="overflow-hidden"
//                         >
//                           <div className="p-6 border-t border-gray-200">
//                             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                               {/* Student Profile */}
//                               <div className="space-y-4">
//                                 <h4 className="font-semibold text-gray-800 flex items-center text-lg">
//                                   <i className="fas fa-user-graduate mr-3 text-blue-500"></i>
//                                   Student Profile
//                                 </h4>
//                                 <div className="space-y-3">
//                                   <DetailItem icon="fas fa-star" label="Primary Interest" value={student.preferredDepartment1} />
//                                   <DetailItem icon="fas fa-star-half-alt" label="Secondary Interest" value={student.preferredDepartment2 || "Not specified"} />
//                                   <DetailItem icon="fas fa-lightbulb" label="Academic Focus" value={student.interest || "General studies"} />
//                                   <DetailItem icon="fas fa-language" label="Language Preference" value={student.languagePreference} />
//                                 </div>
//                               </div>

//                               {/* Faculty Assignment */}
//                               <div className="space-y-4">
//                                 <h4 className="font-semibold text-gray-800 flex items-center text-lg">
//                                   <i className="fas fa-chalkboard-teacher mr-3 text-green-500"></i>
//                                   Faculty Assignment
//                                 </h4>
//                                 {isAllocated ? (
//                                   <div className="space-y-3">
//                                     <DetailItem icon="fas fa-user-tie" label="Faculty Mentor" value={alloc.faculty.name} />
//                                     <DetailItem icon="fas fa-id-card" label="Employee ID" value={alloc.faculty.empID} />
//                                     <DetailItem icon="fas fa-building" label="Department" value={alloc.faculty.department} />
//                                     <DetailItem icon="fas fa-clock" label="Experience" value={`${alloc.faculty.experience} years`} />
                                  
//                                   </div>
//                                 ) : (
//                                   <div className="text-center py-6">
//                                     <i className="fas fa-exclamation-triangle text-yellow-500 text-3xl mb-3"></i>
//                                     <p className="text-gray-600 font-semibold">No Available Faculty</p>
//                                     <p className="text-sm text-gray-500 mt-1">All suitable faculty have reached capacity limits</p>
//                                   </div>
//                                 )}
//                               </div>

//                               {/* AI Analysis */}
//                               <div className="space-y-4">
//                                 <h4 className="font-semibold text-gray-800 flex items-center text-lg">
//                                   <i className="fas fa-robot mr-3 text-purple-500"></i>
//                                   Allocation Rationale
//                                 </h4>
//                                 <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
//                                   <p className="text-gray-700 leading-relaxed">
//                                     {alloc?.reason || "Generating allocation rationale..."}
//                                   </p>
//                                   <div className="flex items-center mt-4 pt-3 border-t border-gray-300">
//                                     <i className="fas fa-shield-alt text-blue-500 mr-2"></i>
//                                     <span className="text-xs text-gray-500">Professional academic advising</span>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </motion.div>
//                 );
//               })}

//               {/* Action Button */}
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.5 }}
//                 className="flex justify-center pt-6"
//               >
//                 <button
//                   onClick={confirmAllocation}
//                   className="px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center"
//                 >
//                   <i className="fas fa-check-circle mr-3"></i>
//                   Confirm & Save Allocations
//                 </button>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Font Awesome CDN */}
//       <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
//     </div>
//     </>
//   );
// }

// // Helper Component
// const DetailItem = ({ icon, label, value }) => (
//   <div className="flex items-center justify-between py-2">
//     <div className="flex items-center">
//       <i className={`${icon} text-gray-400 mr-3 text-sm`}></i>
//       <span className="text-sm text-gray-600">{label}</span>
//     </div>
//     <span className="text-sm font-medium text-gray-800 text-right">{value}</span>
//   </div>
  
// );















import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";
import { ClipLoader, ScaleLoader, PulseLoader } from "react-spinners";
import SimpleHeader from "../Layout/SimpleHeader";

export default function FacultyAllocation() {
  const [students, setStudents] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [allocations, setAllocations] = useState({});
  const [loading, setLoading] = useState(false);
  const [allocationDone, setAllocationDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentPhase, setCurrentPhase] = useState("");
  const [expandedStudent, setExpandedStudent] = useState(null);
  const [stats, setStats] = useState({});
  const token = localStorage.getItem("token");

  // Phases for AI Agent workflow
  const phases = [
    { name: "collecting", label: "Collecting Data", icon: "fas fa-database", duration: 1500 },
    { name: "analyzing", label: "Analyzing Profiles", icon: "fas fa-chart-line", duration: 2000 },
    { name: "matching", label: "Generating Matches", icon: "fas fa-brain", duration: 1500 },
    { name: "reasoning", label: "Finalizing Insights", icon: "fas fa-robot", duration: 2100 }
  ];

  // 1️⃣ Fetch data
  useEffect(() => {
    async function fetchData() {
      try {
        const [studentsRes, facultiesRes] = await Promise.all([
          axios.get("http://localhost:5000/api/students", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:5000/api/auth"),
        ]);
        setStudents(studentsRes.data);
        setFaculties(facultiesRes.data);
        calculateStats(studentsRes.data, facultiesRes.data);
      } catch (err) {
        showErrorAlert("Failed to fetch data from server", "Connection Error");
      }
    }
    fetchData();
  }, [token]);

  const calculateStats = (studentsData, facultiesData) => {
    const unassignedStudents = studentsData.filter(s => !s.assignedFaculty);
    const totalCapacity = facultiesData.reduce((sum, f) => sum + (f.totalCapacity || 0), 0);
    const usedCapacity = facultiesData.reduce((sum, f) => sum + (f.currentAllocated || 0), 0);
    const availableCapacity = totalCapacity - usedCapacity;
    
    setStats({
      totalStudents: studentsData.length,
      unassignedStudents: unassignedStudents.length,
      totalFaculties: facultiesData.length,
      totalCapacity,
      usedCapacity,
      availableCapacity,
      utilizationRate: totalCapacity > 0 ? ((usedCapacity / totalCapacity) * 100).toFixed(1) : 0
    });
  };

  const showSuccessAlert = (message, title = "Success") => {
    Swal.fire({
      title: `<div class="flex items-center justify-center"><i class="fas fa-check-circle text-green-500 text-4xl mr-3"></i><span class="text-xl font-bold">${title}</span></div>`,
      html: `<div class="text-center py-4"><p class="text-gray-700">${message}</p></div>`,
      background: '#fff',
      showConfirmButton: true,
      confirmButtonColor: '#10B981',
      confirmButtonText: '<i class="fas fa-thumbs-up mr-2"></i>Continue',
      customClass: {
        popup: 'rounded-2xl shadow-2xl border border-green-100'
      }
    });
  };

  const showErrorAlert = (message, title = "Error") => {
    Swal.fire({
      title: `<div class="flex items-center justify-center"><i class="fas fa-exclamation-circle text-red-500 text-4xl mr-3"></i><span class="text-xl font-bold">${title}</span></div>`,
      html: `<div class="text-center py-4"><p class="text-gray-700">${message}</p></div>`,
      background: '#fff',
      showConfirmButton: true,
      confirmButtonColor: '#EF4444',
      confirmButtonText: '<i class="fas fa-redo mr-2"></i>Try Again',
      customClass: {
        popup: 'rounded-2xl shadow-2xl border border-red-100'
      }
    });
  };

  // 2️⃣ IMPROVED: Enhanced scoring logic with strict department matching
  const scoreFacultyForStudent = (student, faculty) => {
    // Check if faculty has capacity
    if (getFacultyLoad(faculty) >= faculty.totalCapacity) return -Infinity;
    
    let score = 0;
    const primaryDept = student.preferredDepartment1;
    const secondaryDept = student.preferredDepartment2;

    // STRICT DEPARTMENT MATCHING - Highest priority
    if (faculty.department === primaryDept) {
      score += 100; // Maximum score for exact department match
    } else if (faculty.department === secondaryDept) {
      score += 75; // High score for secondary department match
    } else {
      // If department doesn't match, check expertise
      if (faculty.expertise && faculty.expertise.includes(primaryDept)) {
        score += 60; // Good score for expertise match
      } else if (faculty.expertise && faculty.expertise.includes(secondaryDept)) {
        score += 40; // Moderate score for secondary expertise
      } else {
        // No relevant expertise - very low score
        score += 10;
      }
    }

    // Language compatibility
    if (faculty.language && faculty.language.includes(student.languagePreference)) {
      score += 20;
    }

    // Capacity optimization - prioritize faculties with more available capacity
    const availableCapacity = faculty.totalCapacity - getFacultyLoad(faculty);
    score += availableCapacity * 3;

    // Experience bonus
    score += Math.min(faculty.experience || 0, 15) * 1;

    return score;
  };

  const getFacultyLoad = (faculty) => faculty.tempAllocated ?? faculty.currentAllocated;

  // 3️⃣ IMPROVED: Enhanced faculty selection with multi-pass allocation
  const pickBestFaculty = (student, availableFaculties) => {
    if (!availableFaculties.length) return null;

    // Score all available faculties
    const scoredFaculties = availableFaculties
      .map(f => ({ 
        faculty: f, 
        score: scoreFacultyForStudent(student, f),
        availableCapacity: f.totalCapacity - getFacultyLoad(f),
        matchQuality: calculateMatchQuality(student, f)
      }))
      .filter(f => f.score > 0) // Only consider faculties with positive scores
      .sort((a, b) => {
        // Sort by score (descending), then by available capacity
        if (b.score !== a.score) return b.score - a.score;
        return b.availableCapacity - a.availableCapacity;
      });

    return scoredFaculties[0] || null;
  };

  const calculateMatchQuality = (student, faculty) => {
    const factors = [];
    let quality = "Fair";
    let score = 0;

    // Department matching
    if (faculty.department === student.preferredDepartment1) {
      factors.push("exact department match");
      quality = "Excellent";
      score += 4;
    } else if (faculty.department === student.preferredDepartment2) {
      factors.push("secondary department match");
      quality = "Very Good";
      score += 3;
    } else if (faculty.expertise && faculty.expertise.includes(student.preferredDepartment1)) {
      factors.push("primary expertise match");
      quality = "Good";
      score += 2;
    } else if (faculty.expertise && faculty.expertise.includes(student.preferredDepartment2)) {
      factors.push("secondary expertise match");
      quality = "Good";
      score += 1;
    }

    // Language compatibility
    if (faculty.language && faculty.language.includes(student.languagePreference)) {
      factors.push("language compatibility");
      score += 1;
    }

    // Adjust quality based on total score
    if (score >= 4) quality = "Excellent";
    else if (score >= 3) quality = "Very Good";
    else if (score >= 2) quality = "Good";

    return { quality, factors, score };
  };

  // 4️⃣ IMPROVED: Multi-pass allocation algorithm
  const performMultiPassAllocation = (unassignedStudents, tempFaculties) => {
    const newAlloc = {};
    let allocatedCount = 0;

    // Pass 1: Strict department matching (primary department)
    for (let i = 0; i < unassignedStudents.length; i++) {
      const student = unassignedStudents[i];
      if (newAlloc[student._id]?.allocated) continue;

      const availableFaculties = tempFaculties.filter(f => 
        getFacultyLoad(f) < f.totalCapacity && 
        f.department === student.preferredDepartment1
      );

      const bestMatch = pickBestFaculty(student, availableFaculties);
      if (bestMatch) {
        bestMatch.faculty.tempAllocated += 1;
        allocatedCount++;
        newAlloc[student._id] = { 
          faculty: bestMatch.faculty, 
          matchQuality: bestMatch.matchQuality, 
          allocated: true,
          pass: 1 
        };
      }
    }

    // Pass 2: Secondary department matching
    for (let i = 0; i < unassignedStudents.length; i++) {
      const student = unassignedStudents[i];
      if (newAlloc[student._id]?.allocated) continue;

      const availableFaculties = tempFaculties.filter(f => 
        getFacultyLoad(f) < f.totalCapacity && 
        f.department === student.preferredDepartment2
      );

      const bestMatch = pickBestFaculty(student, availableFaculties);
      if (bestMatch) {
        bestMatch.faculty.tempAllocated += 1;
        allocatedCount++;
        newAlloc[student._id] = { 
          faculty: bestMatch.faculty, 
          matchQuality: bestMatch.matchQuality, 
          allocated: true,
          pass: 2 
        };
      }
    }

    // Pass 3: Expertise matching (same department expertise)
    for (let i = 0; i < unassignedStudents.length; i++) {
      const student = unassignedStudents[i];
      if (newAlloc[student._id]?.allocated) continue;

      const availableFaculties = tempFaculties.filter(f => 
        getFacultyLoad(f) < f.totalCapacity && 
        f.expertise && 
        f.expertise.includes(student.preferredDepartment1)
      );

      const bestMatch = pickBestFaculty(student, availableFaculties);
      if (bestMatch) {
        bestMatch.faculty.tempAllocated += 1;
        allocatedCount++;
        newAlloc[student._id] = { 
          faculty: bestMatch.faculty, 
          matchQuality: bestMatch.matchQuality, 
          allocated: true,
          pass: 3 
        };
      }
    }

    // Pass 4: Fallback - any available faculty with capacity
    for (let i = 0; i < unassignedStudents.length; i++) {
      const student = unassignedStudents[i];
      if (newAlloc[student._id]?.allocated) continue;

      const availableFaculties = tempFaculties.filter(f => 
        getFacultyLoad(f) < f.totalCapacity
      );

      const bestMatch = pickBestFaculty(student, availableFaculties);
      if (bestMatch && bestMatch.score > 20) { // Minimum threshold
        bestMatch.faculty.tempAllocated += 1;
        allocatedCount++;
        newAlloc[student._id] = { 
          faculty: bestMatch.faculty, 
          matchQuality: bestMatch.matchQuality, 
          allocated: true,
          pass: 4 
        };
      } else {
        // No suitable faculty found
        newAlloc[student._id] = { 
          faculty: null, 
          matchQuality: { quality: "Unavailable", factors: [], score: 0 },
          allocated: false,
          pass: 0 
        };
      }
    }

    return { newAlloc, allocatedCount };
  };

  // 5️⃣ Enhanced Gemini NLP
  const getGeminiReason = async (student, faculty, matchQuality) => {
    try {
      const API_KEY = "AIzaSyBFUl2oQ5eaGo9jAy0jWM5qonW7KhzStlk";
      const modelId = "gemini-2.0-flash";
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${API_KEY}`;
      
      const prompt = `
As an experienced academic advisor, provide a genuine, personalized explanation for this faculty-student pairing.

STUDENT BACKGROUND:
- ${student.name} is interested in ${student.preferredDepartment1}${student.preferredDepartment2 ? ` with secondary interest in ${student.preferredDepartment2}` : ''}
- Language preference: ${student.languagePreference}
- Academic focus: ${student.interest || 'Broad academic interests'}

FACULTY STRENGTHS:
- ${faculty.name} from ${faculty.department} department
- Specializes in ${faculty.expertise?.slice(0, 3).join(", ") || 'relevant fields'}
- ${faculty.experience} years of teaching/industry experience
- Languages: ${faculty.language?.join(", ") || 'English'}

MATCHING FACTORS:
${matchQuality.factors.map(factor => `- ${factor}`).join('\n')}

Write a conversational, warm explanation (60-80 words) that sounds like you're personally recommending this mentor.
      `.trim();

      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          contents: [{ 
            role: "user", 
            parts: [{ text: prompt }],
            generationConfig: {
              temperature: 0.9,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 250,
            }
          }] 
        }),
      });
      
      const data = await resp.json();
      const response = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      return response || generateNaturalFallback(student, faculty, matchQuality);
    } catch (err) {
      console.log("Gemini API error, using fallback:", err);
      return generateNaturalFallback(student, faculty, matchQuality);
    }
  };

  const generateNaturalFallback = (student, faculty, matchQuality) => {
    const expertiseAreas = faculty.expertise?.slice(0, 2).join(" and ") || faculty.department;
    
    const templates = {
      Excellent: `Perfect match! ${student.name} is paired with Prof. ${faculty.name} from the ${faculty.department} department - exactly matching their primary interest in ${student.preferredDepartment1}. With ${faculty.experience} years of specialized experience, this pairing provides ideal mentorship alignment.`,
      "Very Good": `Strong alignment! Prof. ${faculty.name} from ${faculty.department} closely matches ${student.name}'s interest in ${student.preferredDepartment1}. Their expertise in ${expertiseAreas} and ${faculty.experience} years of experience create an excellent mentoring foundation.`,
      Good: `Good fit! ${student.name} is assigned to Prof. ${faculty.name} who has relevant expertise in areas complementary to ${student.preferredDepartment1}. This pairing ensures quality guidance with available mentorship capacity.`,
      Fair: `Practical pairing! ${student.name} is matched with Prof. ${faculty.name} who can provide solid academic guidance in related fields while ensuring mentorship availability.`
    };

    return templates[matchQuality.quality] || `Prof. ${faculty.name} from ${faculty.department} has the capacity and background to support ${student.name}'s studies in ${student.preferredDepartment1}.`;
  };

  // 6️⃣ IMPROVED: Enhanced allocation process with multi-pass
  const startAllocation = async () => {
    setLoading(true);
    setProgress(0);
    setCurrentPhase("Initializing AI Agent...");

    // Show enhanced loading modal with phase tracking
    Swal.fire({
      title: '<div class="text-center"><i class="fas fa-robot text-blue-500 text-4xl mb-4 animate-pulse"></i><h3 class="text-xl font-bold text-gray-800">Agentic AI Allocation Agent</h3></div>',
      html: `
        <div class="text-center space-y-6">
          <div class="flex justify-center mb-4">
            <ScaleLoader color="#3B82F6" height={35} width={5} />
          </div>
          <div id="phase-display" class="space-y-4">
            <div class="text-left">
              <p class="text-gray-700 font-semibold mb-2" id="current-phase">Initializing AI Agent...</p>
              <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div id="phase-progress" class="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full transition-all duration-700" style="width: 0%"></div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-4 gap-2 mt-4" id="phase-indicators"></div>
        </div>
      `,
      background: '#fff',
      showConfirmButton: false,
      allowOutsideClick: false,
      width: '600px',
      customClass: {
        popup: 'rounded-2xl shadow-2xl border border-blue-100'
      }
    });

    // Initialize phase indicators
    const phaseIndicators = document.getElementById('phase-indicators');
    if (phaseIndicators) {
      phaseIndicators.innerHTML = phases.map(phase => `
        <div class="text-center" id="phase-${phase.name}">
          <div class="w-3 h-3 bg-gray-300 rounded-full mx-auto mb-1"></div>
          <p class="text-xs text-gray-500">${phase.label.split(' ')[0]}</p>
        </div>
      `).join('');
    }

    const updatePhaseDisplay = (phaseName, progressValue, description = "") => {
      const phaseElement = document.getElementById('current-phase');
      const progressBar = document.getElementById('phase-progress');
      const phaseIndicator = document.getElementById(`phase-${phaseName}`);
      
      if (phaseElement) {
        phaseElement.innerHTML = description || `${phaseName}...`;
      }
      if (progressBar) {
        progressBar.style.width = `${progressValue}%`;
      }
      if (phaseIndicator) {
        const dot = phaseIndicator.querySelector('div');
        dot.className = 'w-3 h-3 bg-blue-500 rounded-full mx-auto mb-1 animate-pulse';
      }
    };

    try {
      // Create temporary allocation tracking
      let tempFaculties = faculties.map(f => ({ 
        ...f, 
        tempAllocated: f.currentAllocated || 0,
        originalCapacity: f.totalCapacity || 0
      }));
      
      const unassigned = students.filter(s => !s.assignedFaculty);
      let newAlloc = {};

      // Phase 1: Collecting Data
      setCurrentPhase("collecting");
      updatePhaseDisplay("collecting", 10, "📊 Gathering student profiles and faculty availability...");
      await simulatePhase(phases[0].duration);
      updatePhaseDisplay("collecting", 25, "✅ Loaded data for analysis");

      // Phase 2: Analyzing Profiles
      setCurrentPhase("analyzing");
      updatePhaseDisplay("analyzing", 30, "🔍 Evaluating department alignment and expertise...");
      await simulatePhase(phases[1].duration / 3);
      updatePhaseDisplay("analyzing", 45, "📈 Assessing capacity utilization across departments...");
      await simulatePhase(phases[1].duration / 3);
      updatePhaseDisplay("analyzing", 60, "✅ Comprehensive analysis complete");

      // Phase 3: Multi-pass Matching
      setCurrentPhase("matching");
      updatePhaseDisplay("matching", 65, "🎯 Starting multi-pass allocation strategy...");
      
      // Perform multi-pass allocation
      const { newAlloc: allocResults, allocatedCount } = performMultiPassAllocation(unassigned, tempFaculties);
      newAlloc = allocResults;

      updatePhaseDisplay("matching", 85, `✅ Multi-pass complete - ${allocatedCount}/${unassigned.length} students assigned`);

      // Phase 4: Creating Insights
      setCurrentPhase("reasoning");
      updatePhaseDisplay("reasoning", 87, "💡 Generating personalized mentorship insights...");
      
      let insightsGenerated = 0;
      for (let i = 0; i < unassigned.length; i++) {
        const student = unassigned[i];
        const alloc = newAlloc[student._id];
        
        if (alloc.faculty) {
          const reason = await getGeminiReason(student, alloc.faculty, alloc.matchQuality);
          alloc.reason = reason;
          insightsGenerated++;
        } else {
          alloc.reason = "Currently, all faculty members with relevant expertise have reached their mentorship capacity. We recommend expanding faculty resources or considering alternative department alignments.";
        }

        const reasoningProgress = 87 + Math.round(((i + 1) / unassigned.length) * 13);
        setProgress(reasoningProgress);
        updatePhaseDisplay("reasoning", reasoningProgress, `🧠 Creating insights (${insightsGenerated} generated)...`);
        
        await simulatePhase(50); // Reduced delay for better performance
      }

      updatePhaseDisplay("reasoning", 100, "✅ All insights generated successfully");
      await simulatePhase(500);

      setAllocations(newAlloc);
      setAllocationDone(true);
      
      // Calculate final stats
      const assignedCount = Object.values(newAlloc).filter(a => a.allocated).length;
      const allocationRate = unassigned.length > 0 ? ((assignedCount / unassigned.length) * 100).toFixed(1) : 0;
      
      setStats(prev => ({
        ...prev,
        allocatedNow: assignedCount,
        remaining: unassigned.length - assignedCount,
        successRate: allocationRate,
        capacityUtilized: assignedCount
      }));

      Swal.close();
      
      if (assignedCount === unassigned.length) {
        showSuccessAlert(
          `Perfect! All ${assignedCount} students were successfully matched with relevant faculty mentors using optimal department alignment.`,
          "100% Allocation Success"
        );
      } else {
        showSuccessAlert(
          `Allocation complete! ${assignedCount} out of ${unassigned.length} students were successfully matched. ${unassigned.length - assignedCount} students couldn't be matched due to capacity constraints.`,
          "High-Capacity Allocation Complete"
        );
      }

    } catch (error) {
      console.error("Allocation error:", error);
      Swal.close();
      showErrorAlert("The allocation process encountered an issue. Please try again.", "Processing Error");
    } finally {
      setLoading(false);
      setProgress(100);
    }
  };

  const simulatePhase = (duration) => new Promise(resolve => setTimeout(resolve, duration));

  // 7️⃣ Confirmation with enhanced summary
  const confirmAllocation = async () => {
    const assignedCount = Object.values(allocations).filter(a => a.allocated).length;
    const excellentMatches = Object.values(allocations).filter(a => 
      a.allocated && a.matchQuality.quality === "Excellent"
    ).length;
    
    Swal.fire({
      title: '<div class="flex items-center justify-center"><i class="fas fa-clipboard-check text-green-500 text-3xl mr-3"></i><span class="text-xl font-bold">Confirm Allocation</span></div>',
      html: `
        <div class="text-left space-y-4">
          <div class="bg-green-50 p-4 rounded-lg border border-green-200">
            <p class="text-green-800 font-semibold"><i class="fas fa-check-circle mr-2"></i>Ready to save ${assignedCount} faculty-student allocations</p>
          </div>
          <div class="grid grid-cols-2 gap-4 text-sm">
            <div class="text-center p-3 bg-blue-50 rounded-lg">
              <p class="text-2xl font-bold text-blue-600">${assignedCount}</p>
              <p class="text-blue-700">Total Assigned</p>
            </div>
            <div class="text-center p-3 bg-green-50 rounded-lg">
              <p class="text-2xl font-bold text-green-600">${excellentMatches}</p>
              <p class="text-green-700">Excellent Matches</p>
            </div>
          </div>
          <div class="bg-blue-50 p-3 rounded-lg border border-blue-200">
            <p class="text-sm text-blue-700"><i class="fas fa-info-circle mr-2"></i>Multi-pass allocation ensures optimal department alignment and maximum utilization.</p>
          </div>
        </div>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#10B981',
      cancelButtonColor: '#6B7280',
      confirmButtonText: '<i class="fas fa-save mr-2"></i>Confirm Allocations',
      cancelButtonText: '<i class="fas fa-edit mr-2"></i>Review Again',
      customClass: {
        popup: 'rounded-2xl shadow-2xl border border-green-100'
      }
    }).then(async result => {
      if (!result.isConfirmed) return;
      
      try {
        setLoading(true);
        let successCount = 0;
        
        // Update allocations in database
        for (let studentId in allocations) {
          const { faculty, allocated } = allocations[studentId];
          
          if (!allocated || !faculty) continue;

          try {
            await Promise.all([
              // Update student with faculty assignment
              axios.put(
                `http://localhost:5000/api/students/${studentId}`,
                { 
                  assignedFaculty: faculty._id, 
                  assignedFacultyName: faculty.name,
                  allocationReason: allocations[studentId].reason,
                  allocationDate: new Date().toISOString(),
                  allocationStatus: "confirmed"
                },
                { headers: { Authorization: `Bearer ${token}` } }
              ),
              // Update faculty allocation count
              axios.put(
                `http://localhost:5000/api/auth/${faculty._id}`,
                { currentAllocated: (faculty.currentAllocated || 0) + 1 },
                { headers: { Authorization: `Bearer ${token}` } }
              )
            ]);
            successCount++;
          } catch (err) {
            console.error(`Failed to update allocation for student ${studentId}:`, err);
          }
        }
        
        setLoading(false);
        showSuccessAlert(
          `Successfully saved ${successCount} faculty-student allocations with optimal department matching!`,
          "Allocations Confirmed"
        );
        setAllocationDone(false);
        
        // Refresh data to reflect changes
        const [studentsRes, facultiesRes] = await Promise.all([
          axios.get("http://localhost:5000/api/students", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:5000/api/auth"),
        ]);
        setStudents(studentsRes.data);
        setFaculties(facultiesRes.data);
        
      } catch (err) {
        setLoading(false);
        showErrorAlert(
          "Some allocations couldn't be saved to the database. Please check the console for details and try again.",
          "Save Error"
        );
      }
    });
  };

  // 8️⃣ Toggle student details
  const toggleStudentDetails = (studentId) => {
    setExpandedStudent(expandedStudent === studentId ? null : studentId);
  };

  return (
    <>
      <SimpleHeader/>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-block bg-white p-6 rounded-2xl shadow-lg border border-blue-200 mb-6">
              <i className="fas fa-robot text-5xl text-blue-600"></i>
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-3">
              AI Faculty Allocation System
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Intelligent multi-pass matching that ensures optimal department alignment and maximum allocation
            </p>
          </motion.div>

          {/* Stats Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
            <div className="bg-white rounded-xl p-4 shadow-lg border border-blue-100">
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <i className="fas fa-users text-blue-600"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stats.unassignedStudents || 0}</p>
                  <p className="text-sm text-gray-600">Unassigned Students</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-lg border border-green-100">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-lg mr-4">
                  <i className="fas fa-chalkboard-teacher text-green-600"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stats.totalFaculties || 0}</p>
                  <p className="text-sm text-gray-600">Available Faculty</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-lg border border-purple-100">
              <div className="flex items-center">
                <div className="bg-purple-100 p-3 rounded-lg mr-4">
                  <i className="fas fa-bullseye text-purple-600"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stats.availableCapacity || 0}</p>
                  <p className="text-sm text-gray-600">Available Capacity</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-lg border border-orange-100">
              <div className="flex items-center">
                <div className="bg-orange-100 p-3 rounded-lg mr-4">
                  <i className="fas fa-percentage text-orange-600"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stats.utilizationRate || 0}%</p>
                  <p className="text-sm text-gray-600">Current Utilization</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Control Section */}
          {!allocationDone && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center mb-8"
            >
              <div className="max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Start Multi-Pass Allocation
                </h3>
                <p className="text-gray-600 mb-6">
                  Our enhanced AI system uses multi-pass matching to ensure maximum students get relevant faculty assignments with optimal department alignment.
                </p>
                <motion.button
                  onClick={startAllocation}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center mx-auto"
                >
                  <i className="fas fa-play mr-3"></i>
                  Start AI Allocation
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Loading State */}
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center mb-8"
            >
              <div className="max-w-2xl mx-auto">
                <ScaleLoader color="#3B82F6" height={40} width={6} />
                <p className="text-lg font-semibold text-gray-800 mt-4 capitalize">{currentPhase}</p>
                <p className="text-gray-600 mt-2">AI Allocation Agent processing...</p>
                <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
                  <motion.div
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2">{progress}% Complete</p>
              </div>
            </motion.div>
          )}

          {/* Results Section */}
          <AnimatePresence>
            {allocationDone && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Results Header */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                        <i className="fas fa-check-circle text-green-500 mr-3"></i>
                        Multi-Pass Allocation Results
                      </h2>
                      <p className="text-gray-600">
                        Enhanced allocation complete with optimal department matching. Click on any student to view detailed rationale.
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-gray-800">
                        {stats.allocatedNow || 0} / {stats.unassignedStudents || 0} Assigned
                      </p>
                      <p className="text-sm text-gray-600">
                        Success Rate: {stats.successRate || 0}% • Capacity Used: {stats.capacityUtilized || 0}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Allocation Cards */}
                {students.filter(s => !s.assignedFaculty).map((student, index) => {
                  const alloc = allocations[student._id];
                  const isExpanded = expandedStudent === student._id;
                  const isAllocated = alloc?.allocated;
                  
                  const qualityColors = {
                    Excellent: "from-green-500 to-emerald-600",
                    "Very Good": "from-blue-500 to-cyan-600",
                    Good: "from-purple-500 to-indigo-600",
                    Fair: "from-yellow-500 to-orange-600",
                    Unavailable: "from-gray-400 to-gray-600"
                  };

                  const currentColor = qualityColors[alloc?.matchQuality?.quality] || 
                                     (isAllocated ? qualityColors.Good : qualityColors.Unavailable);

                  return (
                    <motion.div
                      key={student._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
                      onClick={() => toggleStudentDetails(student._id)}
                    >
                      {/* Enhanced Compact Header */}
                      <div className={`bg-gradient-to-r ${currentColor} p-4`}>
                        <div className="flex items-center justify-between">
                          {/* Student Info */}
                          <div className="flex items-center space-x-4 flex-1">
                            <div className="bg-white/20 p-2 rounded-lg">
                              <i className="fas fa-user-graduate text-white text-xl"></i>
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="text-lg font-bold text-white truncate">{student.name}</h3>
                              <p className="text-white/80 text-sm truncate">
                                ID: {student.applicationId} • {student.preferredDepartment1}
                                {student.preferredDepartment2 && ` / ${student.preferredDepartment2}`}
                              </p>
                            </div>
                          </div>

                          {/* Faculty Assignment Info */}
                          <div className="flex items-center space-x-4 flex-1 justify-center">
                            <div className="bg-white/20 p-2 rounded-lg">
                              <i className={`fas ${isAllocated ? 'fa-chalkboard-teacher' : 'fa-times-circle'} text-white text-xl`}></i>
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="text-lg font-bold text-white truncate">
                                {isAllocated ? alloc.faculty.name : "Not Assigned"}
                              </h3>
                              <p className="text-white/80 text-sm truncate">
                                {isAllocated ? 
                                  `${alloc.faculty.department} • Pass ${alloc.pass}` : 
                                  "No suitable faculty available"
                                }
                              </p>
                            </div>
                          </div>

                          {/* Match Quality & Expand Indicator */}
                          <div className="flex items-center space-x-3">
                            <div className="bg-white/20 px-3 py-1 rounded-full">
                              <span className="text-white font-semibold text-sm capitalize">
                                {isAllocated ? 
                                  `${alloc.matchQuality.quality} Match` : 
                                  "Unavailable"
                                }
                              </span>
                            </div>
                            <i className={`fas fa-chevron-${isExpanded ? 'up' : 'down'} text-white transition-transform duration-300`}></i>
                          </div>
                        </div>
                      </div>

                      {/* Expandable Details */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="p-6 border-t border-gray-200">
                              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Student Profile */}
                                <div className="space-y-4">
                                  <h4 className="font-semibold text-gray-800 flex items-center text-lg">
                                    <i className="fas fa-user-graduate mr-3 text-blue-500"></i>
                                    Student Profile
                                  </h4>
                                  <div className="space-y-3">
                                    <DetailItem icon="fas fa-star" label="Primary Interest" value={student.preferredDepartment1} />
                                    <DetailItem icon="fas fa-star-half-alt" label="Secondary Interest" value={student.preferredDepartment2 || "Not specified"} />
                                    <DetailItem icon="fas fa-lightbulb" label="Academic Focus" value={student.interest || "General studies"} />
                                    <DetailItem icon="fas fa-language" label="Language Preference" value={student.languagePreference} />
                                  </div>
                                </div>

                                {/* Faculty Assignment */}
                                <div className="space-y-4">
                                  <h4 className="font-semibold text-gray-800 flex items-center text-lg">
                                    <i className="fas fa-chalkboard-teacher mr-3 text-green-500"></i>
                                    Faculty Assignment
                                  </h4>
                                  {isAllocated ? (
                                    <div className="space-y-3">
                                      <DetailItem icon="fas fa-user-tie" label="Faculty Mentor" value={alloc.faculty.name} />
                                      <DetailItem icon="fas fa-id-card" label="Employee ID" value={alloc.faculty.empID} />
                                      <DetailItem icon="fas fa-building" label="Department" value={alloc.faculty.department} />
                                      <DetailItem icon="fas fa-clock" label="Experience" value={`${alloc.faculty.experience} years`} />
                                      <DetailItem icon="fas fa-layer-group" label="Allocation Pass" value={`Pass ${alloc.pass}`} />
                                    </div>
                                  ) : (
                                    <div className="text-center py-6">
                                      <i className="fas fa-exclamation-triangle text-yellow-500 text-3xl mb-3"></i>
                                      <p className="text-gray-600 font-semibold">No Suitable Faculty Available</p>
                                      <p className="text-sm text-gray-500 mt-1">All relevant faculty have reached capacity limits</p>
                                    </div>
                                  )}
                                </div>

                                {/* AI Analysis */}
                                <div className="space-y-4">
                                  <h4 className="font-semibold text-gray-800 flex items-center text-lg">
                                    <i className="fas fa-robot mr-3 text-purple-500"></i>
                                    Allocation Rationale
                                  </h4>
                                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                    <p className="text-gray-700 leading-relaxed">
                                      {alloc?.reason || "Generating allocation rationale..."}
                                    </p>
                                    <div className="flex items-center mt-4 pt-3 border-t border-gray-300">
                                      <i className="fas fa-shield-alt text-blue-500 mr-2"></i>
                                      <span className="text-xs text-gray-500">Multi-pass AI allocation system</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}

                {/* Action Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex justify-center pt-6"
                >
                  <button
                    onClick={confirmAllocation}
                    className="px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center"
                  >
                    <i className="fas fa-check-circle mr-3"></i>
                    Confirm & Save Allocations
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Font Awesome CDN */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
      </div>
    </>
  );
}

// Helper Component
const DetailItem = ({ icon, label, value }) => (
  <div className="flex items-center justify-between py-2">
    <div className="flex items-center">
      <i className={`${icon} text-gray-400 mr-3 text-sm`}></i>
      <span className="text-sm text-gray-600">{label}</span>
    </div>
    <span className="text-sm font-medium text-gray-800 text-right">{value}</span>
  </div>
);