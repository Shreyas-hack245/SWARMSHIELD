"use client"

import { useState, useRef } from "react"
import { getReports, markAsCleaned, login, type Report } from "@/lib/data-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  Upload,
  MapPin,
  Ticket,
  Calendar,
  ImageIcon,
  AlertTriangle,
  LogOut,
  User,
} from "lucide-react"

const riskColors: Record<string, string> = {
  Low: "bg-success/10 text-success border-success/20",
  Medium: "bg-warning/10 text-warning border-warning/20",
  High: "bg-destructive/10 text-destructive border-destructive/20",
}

const statusColors: Record<string, string> = {
  Pending: "bg-warning/10 text-warning border-warning/20",
  Cleaned: "bg-success/10 text-success border-success/20",
}

export function OfficerDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [reports, setReports] = useState<Report[]>([])
  const [cleaningId, setCleaningId] = useState<string | null>(null)
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({})

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    const result = login(username, password)
    if (result.error) {
      alert(result.error)
      return
    }
    setIsLoggedIn(true)
    setReports(getReports())
  }

  function handleMarkCleaned(id: string) {
    setCleaningId(id)
    // Simulate processing
    setTimeout(() => {
      markAsCleaned(id)
      setReports(getReports())
      setCleaningId(null)
    }, 1000)
  }

  function handleUploadCleanup(id: string) {
    fileInputRefs.current[id]?.click()
  }

  function handleCleanupImageChange(id: string, e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      markAsCleaned(id, imageUrl)
      setReports(getReports())
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-background px-4 py-16">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <h1
              className="text-2xl font-bold text-foreground"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Officer Login
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Access the health officer dashboard to manage reports
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            className="rounded-2xl border border-border bg-card p-6 lg:p-8"
          >
            <div className="flex flex-col gap-5">
              <div>
                <Label htmlFor="username" className="mb-2 block text-sm font-medium text-foreground">
                  Email Address
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="username"
                    placeholder="Enter your email"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="rounded-xl pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="password" className="mb-2 block text-sm font-medium text-foreground">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="rounded-xl pl-10 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full gap-2 rounded-xl">
                <Lock className="h-4 w-4" />
                Sign In
              </Button>
            </div>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              Demo: officer@swarmshield.gov / admin
            </p>
          </form>
        </div>
      </div>
    )
  }

  const pendingCount = reports.filter((r) => r.status === "Pending").length
  const cleanedCount = reports.filter((r) => r.status === "Cleaned").length
  const highRiskCount = reports.filter((r) => r.riskLevel === "High").length
  
  // Mock analytics
  const mostAffected = "Bengaluru Urban"
  const avgResponseTime = "4.2 Hours"

  return (
    <div className="bg-background py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Government Command Center</span>
            </div>
            <h1
              className="text-3xl font-bold tracking-tight text-foreground"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Health Officer Dashboard
            </h1>
            <p className="mt-1 text-muted-foreground">
              Monitor active hazards, analyze risk trends, and dispatch cleanup crews.
            </p>
          </div>
          <Button
            variant="outline"
            className="gap-2 rounded-xl"
            onClick={() => setIsLoggedIn(false)}
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* Advanced Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 p-4 opacity-10"><AlertTriangle className="h-16 w-16 text-destructive" /></div>
            <p className="text-sm font-medium text-muted-foreground">Total Active Hazards</p>
            <p className="text-4xl font-extrabold text-foreground mt-2" style={{ fontFamily: "var(--font-heading)" }}>
              {pendingCount}
            </p>
            <p className="text-xs text-destructive mt-2 font-medium flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
              {highRiskCount} High Risk Areas
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 p-4 opacity-10"><CheckCircle className="h-16 w-16 text-success" /></div>
            <p className="text-sm font-medium text-muted-foreground">Cleaned Today</p>
            <p className="text-4xl font-extrabold text-success mt-2" style={{ fontFamily: "var(--font-heading)" }}>
              {cleanedCount}
            </p>
            <p className="text-xs text-muted-foreground mt-2 font-medium">
              +12% from yesterday
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-sm font-medium text-muted-foreground">Avg. Response Time</p>
            <p className="text-3xl font-bold text-foreground mt-2" style={{ fontFamily: "var(--font-heading)" }}>
              {avgResponseTime}
            </p>
            <div className="mt-3 h-1.5 w-full bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[75%]" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-2 text-right">Target: &lt; 2 Hrs</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-sm font-medium text-muted-foreground">Most Affected District</p>
            <p className="text-xl font-bold text-warning mt-2 leading-tight">
              {mostAffected}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              Dispatching additional crews
            </div>
          </div>
        </div>

        <div className="mb-4 border-b border-border pb-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-foreground">Recent Hazard Reports</h2>
          <Badge variant="outline" className="bg-muted">Live Feed</Badge>
        </div>

        {/* Reports list */}
        <div className="flex flex-col gap-4">
          {reports.map((report) => {
            const date = new Date(report.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit"
            })

            return (
              <div
                key={report.id}
                className="overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center">
                  {/* Image render */}
                  <div className="flex h-24 w-full shrink-0 items-center justify-center rounded-xl bg-muted/50 lg:w-32 overflow-hidden border border-border/50 relative">
                    {report.postCleanupImageUrl ? (
                      <div className="flex w-full h-full relative">
                        <img src={report.postCleanupImageUrl} alt="Cleaned" className="h-full w-full object-cover" />
                        <div className="absolute bottom-1 right-1 bg-success/80 text-success-foreground text-[10px] px-1.5 py-0.5 rounded shadow">After</div>
                      </div>
                    ) : report.imageUrl ? (
                      <img src={report.imageUrl} alt="Hazard" className="h-full w-full object-cover" />
                    ) : (
                      <ImageIcon className="h-8 w-8 text-muted-foreground/30" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <div className="flex items-center gap-1.5 text-sm font-bold text-foreground bg-muted/50 px-2 py-0.5 rounded">
                        <Ticket className="h-3.5 w-3.5 text-primary" />
                        <span className="font-mono">{report.ticketId}</span>
                      </div>
                      <Badge
                        variant="outline"
                        className={`${riskColors[report.riskLevel]} border text-[10px] uppercase tracking-wider font-bold shadow-sm`}
                      >
                        {report.riskLevel} Risk
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`${statusColors[report.status]} border text-[10px] uppercase tracking-wider font-bold shadow-sm`}
                      >
                        {report.status}
                      </Badge>
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground font-medium">
                      {report.description}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {report.district} - {report.pincode}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {date}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex shrink-0 flex-wrap gap-2 lg:flex-col">
                    {report.status === "Pending" ? (
                      <>
                        <Button
                          size="sm"
                          className="gap-2 rounded-lg"
                          onClick={() => handleMarkCleaned(report.id)}
                          disabled={cleaningId === report.id}
                        >
                          {cleaningId === report.id ? (
                            <span className="flex items-center gap-2">
                              <span className="h-3 w-3 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                              Processing
                            </span>
                          ) : (
                            <>
                              <CheckCircle className="h-3.5 w-3.5" />
                              Mark Cleaned
                            </>
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-2 rounded-lg"
                          onClick={() => handleUploadCleanup(report.id)}
                        >
                          <Upload className="h-3.5 w-3.5" />
                          Upload Photo
                        </Button>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          ref={(el) => {
                            fileInputRefs.current[report.id] = el
                          }}
                          onChange={(e) => handleCleanupImageChange(report.id, e)}
                        />
                      </>
                    ) : (
                      <div className="flex items-center gap-2 rounded-lg border border-success/20 bg-success/10 px-3 py-2 text-sm text-success">
                        <CheckCircle className="h-4 w-4" />
                        <span className="font-medium">Cleaned</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
