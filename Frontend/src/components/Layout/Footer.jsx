import { Brain, Cpu, Shield } from "lucide-react"

export default function CompactFooter() {
  return (
    <footer className="w-full border-t border-slate-200 bg-white/90 backdrop-blur-sm">
      <div className="w-full">
         <div className=" bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 shadow-lg relative overflow-hidden">

        {/* <div className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg shadow-blue-500/20"> */}
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              
              {/* Left Section - Logo & Brand */}
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm border border-white/20">
                  <Brain className="h-4 w-4 text-white" />
                </div>
                <div className="text-white">
                  <div className="text-sm font-bold tracking-wide">Agentic AI</div>
                  <div className="text-blue-100 text-xs">DYPCET Kolhapur</div>
                </div>
              </div>

              

              {/* Right Section - Copyright */}
            <div className="text-blue-100 text-xs font-medium text-right max-w-md">
  Intelligent Admission & Counselling System for DYPCET Kolhapur <br/>
© 2025 DYPCET Kolhapur. All rights reserved.
</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}