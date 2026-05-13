import { Camera, BrainCircuit, Activity, MapPin, ShieldAlert, CheckCircle2, ArrowRight, Sparkles } from "lucide-react"

const pipelineSteps = [
  {
    icon: Camera,
    title: "Citizen Uploads Image",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20"
  },
  {
    icon: BrainCircuit,
    title: "Gemini AI Analyzes Hazard",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20"
  },
  {
    icon: Activity,
    title: "Risk Score Generated",
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    borderColor: "border-destructive/20"
  },
  {
    icon: MapPin,
    title: "Location Mapped",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20"
  },
  {
    icon: ShieldAlert,
    title: "Authorities Notified",
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20"
  },
  {
    icon: CheckCircle2,
    title: "Cleanup Tracked",
    color: "text-success",
    bgColor: "bg-success/10",
    borderColor: "border-success/20"
  }
]

export function HowItWorks() {
  return (
    <section className="py-16 lg:py-24 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Powered by Gemini AI</span>
          </div>
          <h2
            className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            How Swarm Intelligence Works
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            A seamless pipeline connecting citizens, advanced AI, and local authorities to eliminate public health hazards.
          </p>
        </div>

        {/* Pipeline Graphic */}
        <div className="relative mx-auto max-w-5xl">
          {/* Connecting Line (Desktop) */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-border/50 -translate-y-1/2 hidden md:block z-0" />
          
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 relative z-10">
            {pipelineSteps.map((step, index) => (
              <div key={index} className="flex flex-col items-center group">
                <div className={`w-16 h-16 rounded-2xl border ${step.borderColor} ${step.bgColor} flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-sm bg-background`}>
                  <step.icon className={`h-8 w-8 ${step.color}`} />
                </div>
                <h3 className="text-sm font-bold text-center text-foreground max-w-[120px] leading-tight">
                  {step.title}
                </h3>
                
                {/* Mobile connecting arrow */}
                {index % 2 === 0 && index < pipelineSteps.length - 1 && (
                  <ArrowRight className="h-5 w-5 text-muted-foreground/30 mt-4 md:hidden rotate-90" />
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

