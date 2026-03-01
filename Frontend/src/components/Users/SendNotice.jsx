import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { 
  Send, 
  Users, 
  Bell, 
  Mail, 
  FileText, 
  Target,
  BarChart3,
  CheckCircle,
  AlertCircle,
  Clock,
  Shield,
  GraduationCap,
  BookOpen,
  Award,
  Calendar,
  DollarSign,
  UserCheck,
  ClipboardList
} from "lucide-react";
import SimpleHeader from "../Layout/SimpleHeader";

export default function AdminNoticeSender() {
  const [currentUser, setCurrentUser] = useState(null);
  const [students, setStudents] = useState([]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sendingProgress, setSendingProgress] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState("");

  const API_URL = "http://localhost:5000/api/students";
  const N8N_WEBHOOK_URL = "https://vinayakr.app.n8n.cloud/webhook-test/sendNotice";

  // Admission-focused notice templates
  const noticeTemplates = [
    {
      id: "admission_start",
      name: "Admission Process Start",
      subject: "🚀 Admission Process Commencing - Academic Year 2024-25",
      message: "Dear Aspiring Student,\n\nWe are pleased to announce that the admission process for Academic Year 2024-25 is now officially open! Applications for all engineering branches including Computer Science, AI & ML, and other specializations are being accepted.\n\nKey Dates:\n• Application Start: [Date]\n• Last Date to Apply: [Date]\n• Entrance Exam: [Date]\n\nVisit our admission portal to begin your application process.\n\nBest Regards,\nAdmission Cell\nDYPCE&T"
    },
    {
      id: "document_verification",
      name: "Document Verification",
      subject: "📋 Required Documents for Admission Verification",
      message: "Dear Candidate,\n\nYour admission application has been successfully processed. Please ensure you have the following documents ready for verification:\n\n• 10th & 12th Marksheets\n• MHT-CET/JEE Scorecard\n• Transfer Certificate\n• Migration Certificate\n• Caste Certificate (if applicable)\n• Income Certificate\n• Passport Size Photographs\n\nPlease visit the admission office between 10 AM - 4 PM for document submission.\n\nAdmission Office\nDYPCE&T"
    },
    {
      id: "fee_payment",
      name: "Fee Payment Deadline",
      subject: "💰 Important: Admission Fee Payment Deadline Approaching",
      message: "Dear Admitted Student,\n\nThis is a reminder that the admission fee payment deadline is fast approaching. Please complete your fee payment by [Date] to confirm your seat.\n\nPayment Methods:\n• Online Payment (Portal)\n• Bank Transfer\n• Cash Payment at College\n\nFailure to pay by the deadline may result in cancellation of your admission.\n\nAccounts Department\nDYPCE&T"
    },
    {
      id: "counseling_schedule",
      name: "Counseling Schedule",
      subject: "🎯 Admission Counseling Session Schedule",
      message: "Dear Applicant,\n\nWe are conducting admission counseling sessions for branch allocation and seat confirmation. Your scheduled counseling session is on:\n\nDate: [Date]\nTime: [Time]\nVenue: Admission Hall, Main Building\n\nPlease bring all original documents and a parent/guardian for the counseling session.\n\nCounseling Team\nDYPCE&T"
    },
    {
      id: "orientation_program",
      name: "Orientation Program",
      subject: "👋 Welcome! New Student Orientation Program",
      message: "Dear New Student,\n\nWelcome to DYPCE&T family! We are excited to announce our orientation program for incoming students:\n\nDate: [Date]\nTime: 9:30 AM onwards\nVenue: College Auditorium\n\nAgenda:\n• College Introduction\n• Department Overview\n• Faculty Introduction\n• Campus Tour\n• Important Guidelines\n\nYour presence is mandatory. Parents are welcome to join.\n\nStudent Welfare Committee"
    },
    {
      id: "scholarship_opportunity",
      name: "Scholarship Application",
      subject: "🎓 Scholarship Opportunities Available",
      message: "Dear Student,\n\nVarious scholarship schemes are available for eligible candidates:\n\n• Merit-based Scholarships\n• EWS Scholarships\n• SC/ST Scholarships\n• Minority Scholarships\n• Sports Quota Scholarships\n\nLast date to apply: [Date]\nRequired documents: Income certificate, caste certificate, marksheets\n\nApply through the student portal or visit scholarship cell.\n\nScholarship Cell\nDYPCE&T"
    }
  ];

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    setCurrentUser(user);
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!Array.isArray(data)) {
        toast.error("Invalid data format from server.");
        setStudents([]);
        return;
      }
      setStudents(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch students.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const applyTemplate = (template) => {
    setSubject(template.subject);
    setMessage(template.message);
    setSelectedTemplate(template.id);
    
    toast.success(`"${template.name}" template applied!`);
  };

  const simulateSendingProgress = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
      }
      setSendingProgress(progress);
    }, 200);
    return interval;
  };

  const showSuccessAlert = (studentCount) => {
    Swal.fire({
      title: '🎉 Notice Sent Successfully!',
      html: `
        <div class="text-center">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h3 class="text-lg font-semibold text-gray-800 mb-2">Notice Delivered</h3>
          <p class="text-gray-600">Your admission notice has been sent to <strong>${studentCount} students</strong> successfully.</p>
        </div>
      `,
      icon: 'success',
      confirmButtonColor: '#2563eb',
      confirmButtonText: 'Great! Send Another',
      background: '#ffffff',
      showClass: {
        popup: 'animate__animated animate__fadeInDown'
      },
      hideClass: {
        popup: 'animate__animated animate__fadeOutUp'
      }
    });
  };

  const showPreviewAlert = () => {
    Swal.fire({
      title: '📋 Notice Preview',
      html: `
        <div class="text-left max-h-96 overflow-y-auto">
          <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
            <h4 class="font-bold text-blue-800 text-lg">${subject}</h4>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <pre class="whitespace-pre-wrap text-sm text-gray-700 font-sans">${message}</pre>
          </div>
          <div class="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
            <p class="text-sm text-yellow-700">
              <Users class="w-4 h-4 mr-2" />
              This notice will be sent to <strong>${students.length} students</strong>
            </p>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Yes, Send Now',
      cancelButtonText: 'Edit Message',
      confirmButtonColor: '#2563eb',
      cancelButtonColor: '#6b7280',
      background: '#ffffff',
      icon: 'info'
    }).then((result) => {
      if (result.isConfirmed) {
        handleSendNotice();
      }
    });
  };

  const handleSendNotice = async () => {
    if (!subject.trim() || !message.trim()) {
      toast.error("Please enter both subject and message!");
      return;
    }

    if (students.length === 0) {
      toast.error("No students found to send the notice!");
      return;
    }

    setLoading(true);
    setSendingProgress(0);
    
    const progressInterval = simulateSendingProgress();

    try {
      const emails = students.map((s) => s.email).filter(Boolean);

      const payload = {
        subject,
        message,
        emails,
        sentBy: currentUser?.name || "Admin",
        timestamp: new Date().toISOString(),
        noticeType: "admission"
      };

      const res = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showSuccessAlert(students.length);
        setSubject("");
        setMessage("");
        setSelectedTemplate("");
      } else {
        throw new Error("Failed to send notice");
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to send notice. Please try again.',
        icon: 'error',
        confirmButtonColor: '#dc2626',
        background: '#ffffff'
      });
    } finally {
      clearInterval(progressInterval);
      setLoading(false);
      setSendingProgress(0);
    }
  };

  if (!currentUser || currentUser.role !== "Admin") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6">
        <SimpleHeader />
        <div className="text-center bg-white rounded-2xl p-8 shadow-xl border border-red-200 max-w-md">
          <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Restricted</h2>
          <p className="text-gray-600">Administrative access required for this section.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SimpleHeader />
      <div className="min-h-screen bg-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Header */}
          <div className="text-center mb-12">
            <div className="inline-flex flex-col items-center space-y-4 bg-white rounded-3xl px-8 py-6 shadow-lg border border-blue-100">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Bell className="w-8 h-8 text-white" />
              </div>
              <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Admission Notice Manager
                </h1>
                <p className="text-gray-600 mt-2">Send important admission updates to prospective students</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Left Sidebar - Stats & Templates */}
            <div className="xl:col-span-1 space-y-6">
              {/* Admin Info Card */}
              <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Admission Admin</h3>
                    <p className="text-sm text-gray-600">{currentUser?.name}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm p-2 bg-blue-50 rounded-lg">
                    <span className="text-gray-600 flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      Total Students
                    </span>
                    <span className="font-bold text-blue-600">{students.length}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm p-2 bg-green-50 rounded-lg">
                    <span className="text-gray-600 flex items-center">
                      <UserCheck className="w-4 h-4 mr-2" />
                      Active Status
                    </span>
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">Online</span>
                  </div>
                </div>
              </div>

              {/* Quick Templates */}
              <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center text-lg">
                  <ClipboardList className="w-5 h-5 mr-2 text-blue-500" />
                  Admission Templates
                </h3>
                <div className="space-y-3">
                  {noticeTemplates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => applyTemplate(template)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 group ${
                        selectedTemplate === template.id
                          ? "bg-blue-50 border-blue-300 shadow-md transform scale-105"
                          : "bg-white border-gray-200 hover:bg-blue-50 hover:border-blue-200 hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${
                          selectedTemplate === template.id 
                            ? "bg-blue-100 text-blue-600" 
                            : "bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600"
                        }`}>
                          {template.id === 'admission_start' && <Calendar className="w-4 h-4" />}
                          {template.id === 'document_verification' && <FileText className="w-4 h-4" />}
                          {template.id === 'fee_payment' && <DollarSign className="w-4 h-4" />}
                          {template.id === 'counseling_schedule' && <UserCheck className="w-4 h-4" />}
                          {template.id === 'orientation_program' && <GraduationCap className="w-4 h-4" />}
                          {template.id === 'scholarship_opportunity' && <Award className="w-4 h-4" />}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-sm text-gray-800">{template.name}</div>
                          <div className="text-xs text-gray-500 mt-1 line-clamp-2">{template.subject}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

             </div>

            {/* Main Content - Notice Form */}
            <div className="xl:col-span-3">
              <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-8">
                {/* Progress Bar */}
                {loading && (
                  <div className="mb-8">
                    <div className="flex justify-between text-sm font-medium text-gray-700 mb-3">
                      <span className="flex items-center">
                        <Send className="w-4 h-4 mr-2 text-blue-500" />
                        Sending admission notices...
                      </span>
                      <span className="text-blue-600 font-bold">{Math.round(sendingProgress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-300 shadow-sm"
                        style={{ width: `${sendingProgress}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-2 text-center">
                      Delivering to {students.length} students...
                    </div>
                  </div>
                )}

                <div className="space-y-8">
                  {/* Subject Input */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                      <Mail className="w-5 h-5 mr-2 text-blue-500" />
                      Notice Subject
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-lg font-medium"
                      placeholder="Enter admission notice subject..."
                    />
                  </div>

                  {/* Message Input */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                      <FileText className="w-5 h-5 mr-2 text-blue-500" />
                      Admission Notice Content
                    </label>
                    <textarea
                      rows="10"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 resize-none font-mono text-sm"
                      placeholder="Write your important admission notice here. Use clear, professional language for prospective students..."
                    />
                  </div>

                  {/* Stats Bar */}
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <div className="flex items-center space-x-6 text-sm text-gray-700">
                      <div className="flex items-center font-medium">
                        <Users className="w-4 h-4 mr-2 text-blue-500" />
                        {students.length} recipients
                      </div>
                      <div className="flex items-center font-medium">
                        <Clock className="w-4 h-4 mr-2 text-blue-500" />
                        Instant delivery
                      </div>
                      <div className="flex items-center font-medium">
                        <BarChart3 className="w-4 h-4 mr-2 text-blue-500" />
                        {message.length} characters
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-4">
                    <button
                      onClick={showPreviewAlert}
                      disabled={loading || !subject.trim() || !message.trim()}
                      className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 disabled:from-gray-300 disabled:to-gray-400 text-white py-4 rounded-xl font-semibold shadow-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      <FileText className="w-5 h-5" />
                      <span>Preview Notice</span>
                    </button>
                    <button
                      onClick={handleSendNotice}
                      disabled={loading || !subject.trim() || !message.trim()}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-300 disabled:to-gray-400 text-white py-4 rounded-xl font-semibold shadow-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Admission Notice</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Quick Tips */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-blue-700">
                        <strong>Best Practice:</strong> Use admission-specific templates for consistent messaging. Ensure all notices include clear deadlines, contact information, and next steps for students.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}