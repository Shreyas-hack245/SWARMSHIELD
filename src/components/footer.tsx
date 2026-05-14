import { Shield, MapPin, Radio, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

export function Footer() {
  return (
    <footer className="relative bg-[#0B1220] overflow-hidden border-t border-white/5">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#4F46E5]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        
        {/* SIMPLIFIED FOOTER GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* SECTION 1: Branding */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3 group inline-flex">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F46E5] to-primary shadow-lg shadow-primary/20">
                <Shield className="relative h-5 w-5 text-white" />
              </div>
              <span className="text-2xl font-extrabold tracking-widest text-white" style={{ fontFamily: "var(--font-heading)" }}>
                SWARMSHIELD
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              AI-powered civic surveillance platform. Protecting communities through technology and citizen engagement.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/5 px-3 py-1.5 mt-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-success">Live Monitoring Active</span>
            </div>
          </div>

          {/* SECTION 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#4F46E5] mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              {[
                { to: "/", label: "Home" },
                { to: "/report", label: "Report Area" },
                { to: "/reports", label: "View Reports" },
                { to: "/map", label: "Vulnerability Map" },
                { to: "/officer", label: "Officer Dashboard" },
              ].map((link) => (
                <li key={link.to}>
                  <Link 
                    to={link.to} 
                    className="group flex items-center gap-2 transition-all duration-300 hover:text-white"
                  >
                    <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 text-[#4F46E5]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SECTION 3: Contact */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Emergency Contact</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li className="font-medium text-white">Public Health Department</li>
              <li>support@swarmshield.gov</li>
              <li>Helpline: 1800-XXX-XXXX</li>
              <li className="text-success text-xs font-bold mt-2 flex items-center gap-1.5"><Radio className="h-3 w-3 animate-pulse"/> 24/7 Support</li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; 2026 SWARMSHIELD — Built for a healthier community.
          </p>
          <div className="flex gap-4">
            <span className="text-xs text-gray-500 hover:text-gray-300 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-xs text-gray-500 hover:text-gray-300 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
