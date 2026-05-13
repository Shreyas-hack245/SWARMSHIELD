import { MapPin, FileText, Users, ShieldCheck } from "lucide-react"

const stats = [
  { label: "Reports Filed", value: "2,847", icon: FileText },
  { label: "Areas Cleaned", value: "1,523", icon: ShieldCheck },
  { label: "Districts Covered", value: "142", icon: MapPin },
  { label: "Active Officers", value: "389", icon: Users },
]

export function StatsSection() {
  return (
    <section className="relative border-y border-border/40 py-24 overflow-hidden bg-slate-50/50">
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `radial-gradient(#4F46E5 1px, transparent 1px)`, backgroundSize: '24px 24px' }} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div 
              key={stat.label} 
              className="group relative flex flex-col items-center p-8 rounded-3xl bg-white border border-border/60 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30"
            >
              {/* Subtle Card Glow on Hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/5 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <stat.icon className="h-7 w-7 transition-transform duration-500 group-hover:scale-110" />
              </div>

              <div className="relative z-10 mt-6 text-center">
                <p
                  className="text-4xl font-extrabold text-foreground tracking-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {stat.value}
                </p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/80 group-hover:text-primary transition-colors duration-300">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
