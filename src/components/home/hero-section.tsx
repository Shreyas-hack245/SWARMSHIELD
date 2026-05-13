import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Shield, ArrowRight, Activity, Users, MapPin, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background pt-20 pb-32 lg:pt-32 lg:pb-48">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1584984647265-c3f25c276331?q=80&w=2070&auto=format&fit=crop" 
          alt="City aerial view" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-primary/5 z-10 mix-blend-overlay" />
      </div>

      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <div className="max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 backdrop-blur-md animate-in slide-in-from-bottom-4 duration-700">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              <span className="text-sm font-semibold text-primary">Live: 24 Active Risk Zones Detected</span>
            </div>

            <h1
              className="text-balance text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl mb-6 animate-in slide-in-from-bottom-6 duration-700 delay-100"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Protecting Communities with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">Swarm Intelligence</span>
            </h1>
            
            <p className="text-pretty text-xl leading-relaxed text-muted-foreground mb-10 animate-in slide-in-from-bottom-8 duration-700 delay-200">
              Upload a photo. Let Gemini AI analyze the risk. Alert local authorities instantly. Join thousands of citizens eliminating mosquito-borne diseases.
            </p>

            <div className="flex flex-wrap items-center gap-4 animate-in slide-in-from-bottom-10 duration-700 delay-300">
              <Button asChild size="lg" className="h-14 gap-2 rounded-2xl px-8 text-lg font-bold shadow-xl shadow-primary/20 transition-all hover:scale-105">
                <Link to="/report">
                  Report Hazard
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 rounded-2xl px-8 text-lg font-semibold bg-background/50 backdrop-blur-md border-border/50 hover:bg-muted">
                <Link to="/reports">View Live Map</Link>
              </Button>
            </div>

            {/* Micro Stats */}
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-border/50 pt-8 animate-in fade-in duration-1000 delay-500">
              <div>
                <p className="text-3xl font-bold text-foreground">1.2k+</p>
                <p className="text-sm text-muted-foreground font-medium">Reports Filed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">850</p>
                <p className="text-sm text-muted-foreground font-medium">Areas Cleaned</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">24h</p>
                <p className="text-sm text-muted-foreground font-medium">Avg Response</p>
              </div>
            </div>
          </div>

          {/* Right Content - Floating Cards */}
          <div className="relative hidden lg:block h-[600px] w-full">
            {/* AI Analysis Floating Card */}
            <div className="absolute top-10 right-10 w-80 rounded-2xl border border-border/50 bg-background/80 p-5 shadow-2xl backdrop-blur-xl transition-transform hover:-translate-y-2 animate-in fade-in slide-in-from-right-10 duration-1000 delay-300 z-20">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-destructive/10 p-3">
                  <AlertTriangle className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">High Risk Detected</h3>
                  <p className="text-xs text-muted-foreground mt-1">Stagnant water with larvae. Dengue risk high.</p>
                  <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-primary">
                    <Sparkles className="h-3 w-3" />
                    Gemini AI Analysis
                  </div>
                </div>
              </div>
            </div>

            {/* Cleaned Status Floating Card */}
            <div className="absolute bottom-20 left-10 w-72 rounded-2xl border border-border/50 bg-background/80 p-5 shadow-2xl backdrop-blur-xl transition-transform hover:-translate-y-2 animate-in fade-in slide-in-from-left-10 duration-1000 delay-500 z-30">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-success/10 p-3">
                  <CheckCircle2 className="h-6 w-6 text-success" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Hazard Resolved</h3>
                  <p className="text-xs text-muted-foreground mt-1">Area treated by Officer Vikram at 10:30 AM.</p>
                </div>
              </div>
            </div>

            {/* Central Image Map abstract */}
            <div className="absolute inset-0 flex items-center justify-center z-10 animate-in zoom-in duration-1000 delay-200">
              <div className="relative w-96 h-96 rounded-full border-2 border-primary/20 bg-primary/5 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <MapPin className="h-16 w-16 text-primary absolute animate-bounce" />
                <div className="absolute w-32 h-32 rounded-full bg-primary/20 blur-2xl animate-pulse"></div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
