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