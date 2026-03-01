import React, { useState, useRef, useEffect } from "react";
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Clock,
  GraduationCap,
  Building,
  BookOpen,
  Briefcase,
  MapPin,
  Target,
  BarChart3,
  Users,
  Award,
  Zap,
  FileText
} from "lucide-react";
import SimpleHeader from "../Layout/SimpleHeader";

export default function ProfessionalChatbot() {
  const [messages, setMessages] = useState([
    { 
      sender: "bot", 
      text: "Welcome to <strong>DYPCET AI Admission Counsellor</strong>. I specialize in providing detailed admission insights, course information, placement statistics, and campus details. How may I assist with your educational journey today?",
      timestamp: new Date()
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const chatEndRef = useRef(null);

  // Professional quick actions aligned with admission theme
  const quickActions = [
    {
      icon: <Target className="w-4 h-4" />,
      label: "Admission Criteria",
      question: "What are the admission requirements and eligibility criteria?"
    },
    {
      icon: <BookOpen className="w-4 h-4" />,
      label: "Course Details",
      question: "Tell me about Computer Science and AI/ML programs"
    },
    {
      icon: <BarChart3 className="w-4 h-4" />,
      label: "Placement Records",
      question: "What are the placement statistics and top recruiters?"
    },
    {
      icon: <Award className="w-4 h-4" />,
      label: "Scholarships",
      question: "What scholarship opportunities are available?"
    },
    {
      icon: <MapPin className="w-4 h-4" />,
      label: "Campus Info",
      question: "Tell me about campus facilities and infrastructure"
    },
    {
      icon: <Users className="w-4 h-4" />,
      label: "Faculty",
      question: "What about faculty qualifications and experience?"
    }
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ 
      behavior: "smooth",
      block: "end"
    });
  }, [messages, isThinking, isGenerating]);

  // Advanced thinking and generating simulation
  const simulateAIProcess = async (response) => {
    // Thinking phase
    setIsThinking(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    setIsThinking(false);
    
    // Generating phase
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsGenerating(false);
    
    return response;
  };

  const formatMessage = (text) => {
    return text
      .replace(/\n/g, '<br>')
      .replace(/(\d+%)/g, '<span class="text-blue-600 font-semibold">$1</span>')
      .replace(/(₹\s?\d+[\d,]*)/g, '<span class="text-green-600 font-semibold">$1</span>')
      .replace(/(\b[A-Z][a-z]+:\s)/g, '<strong class="text-purple-600">$1</strong>');
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { 
      sender: "user", 
      text: input,
      timestamp: new Date()
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:3000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: input }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Network error");

      const formattedResponse = formatMessage(data.response);
      await simulateAIProcess(formattedResponse);
      
      const botMessage = { 
        sender: "bot", 
        text: formattedResponse,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      const errorMessage = { 
        sender: "bot", 
        text: "I apologize for the interruption. I'm currently experiencing technical difficulties. Please try your question again in a moment.",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
      setIsThinking(false);
      setIsGenerating(false);
    }
  };

  const handleQuickAction = (question) => {
    setInput(question);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  // Advanced Thinking Loader
  const ThinkingLoader = () => (
    <div className="flex items-center space-x-3">
      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center shadow-sm">
        <Bot className="w-5 h-5 text-white" />
      </div>
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl rounded-bl-md px-5 py-4 border border-blue-100 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="flex flex-col space-y-1">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-gray-700">Analyzing your query</span>
            <span className="text-xs text-gray-500">Processing admission data patterns...</span>
          </div>
        </div>
      </div>
    </div>
  );

  // Advanced Generating Loader
  const GeneratingLoader = () => (
    <div className="flex items-center space-x-3">
      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-sm">
        <FileText className="w-5 h-5 text-white" />
      </div>
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl rounded-bl-md px-5 py-4 border border-purple-100 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-6 h-6 border-2 border-purple-500 border-b-transparent rounded-full animate-spin" style={{ animationDirection: 'reverse' }}></div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-gray-700">Generating response</span>
            <span className="text-xs text-gray-500">Compiling admission insights...</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
    <SimpleHeader />
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="w-full max-w-4xl bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-blue-100/50 flex flex-col h-[90vh]">
        
        {/* Professional Header matching admission theme */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/30">
                  <Building className="w-6 h-6" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold flex items-center">
                  DYPCET AI Counsellor
                  <Sparkles className="w-5 h-5 ml-2 text-yellow-300" />
                </h1>
                <p className="text-blue-100 text-sm flex items-center mt-1">
                  <Zap className="w-4 h-4 mr-2" />
                  Intelligent Admission Assistant
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-yellow-300" />
                  <span>Premium AI</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-white to-blue-50/20">
          {messages.length === 1 && (
            <div className="text-center mb-8">
              <div className="inline-flex flex-col items-center space-y-4 bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-blue-100 shadow-lg max-w-2xl">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Admission Intelligence Assistant</h3>
                  <p className="text-gray-600">Get detailed insights about courses, placements, and admission procedures</p>
                </div>
                
                {/* Quick Actions Grid */}
                <div className="grid grid-cols-2 gap-3 w-full max-w-md">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickAction(action.question)}
                      className="flex items-center space-x-2 bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 text-gray-700 px-4 py-3 rounded-xl border border-blue-100 hover:border-blue-300 transition-all duration-200 hover:shadow-md group"
                    >
                      <div className="text-blue-500 group-hover:text-purple-500 transition-colors">
                        {action.icon}
                      </div>
                      <span className="text-sm font-medium text-left flex-1">{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`flex max-w-[85%] ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"} items-start space-x-3`}>
                
                {/* Avatar */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${
                  msg.sender === "user" 
                    ? "bg-gradient-to-br from-blue-500 to-blue-600" 
                    : "bg-gradient-to-br from-purple-500 to-blue-600"
                }`}>
                  {msg.sender === "user" ? (
                    <User className="w-5 h-5 text-white" />
                  ) : (
                    <Bot className="w-5 h-5 text-white" />
                  )}
                </div>

                {/* Message Bubble */}
                <div className="flex flex-col space-y-2">
                  <div
                    className={`px-5 py-4 rounded-2xl shadow-sm ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-md"
                        : "bg-white border border-blue-100 text-gray-800 rounded-bl-md"
                    }`}
                  >
                    <div 
                      className="text-sm leading-relaxed prose prose-blue max-w-none"
                      dangerouslySetInnerHTML={{ __html: msg.text }}
                    />
                  </div>
                  
                  {/* Timestamp */}
                  <div className={`text-xs text-gray-400 flex items-center px-1 ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}>
                    <Clock className="w-3 h-3 mr-1" />
                    {formatTime(msg.timestamp)}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* AI Process Loaders */}
          {isThinking && <ThinkingLoader />}
          {isGenerating && <GeneratingLoader />}

          <div ref={chatEndRef} className="h-4" />
        </div>

        {/* Enhanced Input Area */}
        <div className="p-6 border-t border-blue-100 bg-white/80 backdrop-blur-sm">
          <div className="flex space-x-4">
            <div className="flex-1 relative">
              <textarea
                placeholder="Ask about admissions, courses, placements, or campus life..."
                className="w-full bg-white border-2 border-blue-100 rounded-xl px-5 py-4 pr-16 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-300 resize-none min-h-[70px] max-h-[150px] text-sm transition-all duration-200 focus:shadow-sm"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows="2"
              />
              <div className="absolute right-4 bottom-4 flex items-center space-x-2">
                <div className="text-xs text-gray-400 bg-blue-50 px-2 py-1 rounded-full border border-blue-100">
                  ⏎ Enter
                </div>
              </div>
            </div>
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 text-white p-4 rounded-xl shadow-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center min-w-[60px] h-[70px] group"
            >
              {loading ? (
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <div className="text-xs text-white/80">Processing</div>
                </div>
              ) : (
                <Send className="w-5 h-5 transform group-hover:translate-x-0.5 transition-transform" />
              )}
            </button>
          </div>
          
          {/* Quick Stats */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-blue-100">
            <div className="flex items-center space-x-4 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <Users className="w-3 h-3 text-blue-500" />
                <span>Admission Intelligence</span>
              </div>
              <div className="flex items-center space-x-1">
                <BarChart3 className="w-3 h-3 text-purple-500" />
                <span>Real-time Data</span>
              </div>
            </div>
            <div className="text-xs text-gray-400">
              Secure & Confidential
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}