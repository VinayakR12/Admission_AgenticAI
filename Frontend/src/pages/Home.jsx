import { ArrowRight, Brain, Users, BarChart3, MessageSquare, Shield, Zap } from "lucide-react"

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/70 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Agentic AI</span>
              <span className="text-sm text-gray-500">DYPCET Kolhapur</span>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="/login"
                className="px-4 py-2 text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors"
              >
                Login
              </a>
              
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Intelligent Admission &{" "}
            <span className="text-blue-600">Counselling System</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            AI-powered platform for DYPCET Kolhapur that automates admission processes,
            provides predictive analytics, and enables personalized student communication.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="/demo"
              className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              View Demo
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-100 rounded-2xl mx-6 my-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Powerful Features for Modern Admissions
            </h2>
            <div className="w-[300px] h-[4px] bg-gradient-to-r from-blue-500 to-blue-700 rounded mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our AI-driven platform transforms how educational institutions manage admissions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "AI Admission Prediction",
                description:
                  "Predict student admission likelihood using machine learning algorithms and historical data analysis.",
              },
              {
                icon: Users,
                title: "Student Management",
                description:
                  "Comprehensive student data management with CSV import, validation, and role-based access control.",
              },
              {
                icon: BarChart3,
                title: "Analytics Dashboard",
                description:
                  "Real-time insights with interactive charts, cutoff predictions, and admission funnel analysis.",
              },
              {
                icon: MessageSquare,
                title: "Smart Messaging",
                description:
                  "AI-generated personalized messages via SMS, Email, and WhatsApp with delivery tracking.",
              },
              {
                icon: Shield,
                title: "Secure & Compliant",
                description:
                  "Enterprise-grade security with JWT authentication, role-based permissions, and audit logs.",
              },
              {
                icon: Zap,
                title: "Automated Workflows",
                description:
                  "Intelligent recommendations for next steps, document verification, and follow-up actions.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-gray-200 bg-gradient-to-br from-white to-blue-50 hover:shadow-xl transition-shadow duration-300"
              >
                <feature.icon className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
    </div>
  )
}
