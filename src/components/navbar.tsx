"use client"

import { Link, useLocation } from "react-router-dom"
import { useState, useEffect } from "react"
import { Shield, Menu, X, LogOut, User as UserIcon, Activity, Bell, Sparkles, AlertTriangle, Radio } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { getCurrentUser, logout, type User } from "@/lib/data-store"
import { LoginDialog } from "@/components/auth/login-dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/report", label: "Report Area" },
  { href: "/reports", label: "View Reports" },
  { href: "/map", label: "Vulnerability Map" },
]

export function Navbar() {
  const pathname = useLocation().pathname
  const [mobileOpen, setMobileOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setUser(getCurrentUser())
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleAuthChange = () => {
    setUser(getCurrentUser())
  }

  const handleLogout = () => {
    logout()
    setUser(null)
  }

  return (
    <div className="sticky top-0 z-50 flex flex-col w-full">
      {/* Main Glass Navbar */}
      <header 
        className={cn(
          "relative z-20 w-full border-b transition-all duration-300 ease-in-out",
          scrolled 
            ? "bg-background/70 backdrop-blur-2xl border-border shadow-[0_8px_30px_rgb(0,0,0,0.12)] supports-[backdrop-filter]:bg-background/60" 
            : "bg-background border-border/50"
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 opacity-50 pointer-events-none" />
        
        <nav className="relative mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Left: Logo & Status */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F46E5] to-primary shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-105">
                <div className="absolute inset-0 rounded-xl bg-[#4F46E5] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-50" />
                <Shield className="relative h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-widest text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                  SWARMSHIELD
                </span>
                <div className="flex items-center gap-1.5 opacity-80">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-success">AI Monitoring Active</span>
                </div>
              </div>
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <div className="hidden md:flex items-center gap-1 p-1 bg-muted/20 rounded-2xl border border-border/40 backdrop-blur-sm">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-semibold transition-all duration-300 rounded-xl overflow-hidden group",
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-primary/10 rounded-xl border border-primary/20 shadow-[inset_0_0_12px_rgba(79,70,229,0.1)]" />
                  )}
                  <span className="relative z-10">{link.label}</span>
                  {!isActive && (
                    <div className="absolute inset-0 rounded-xl bg-foreground/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  )}
                </Link>
              )
            })}
            {user?.role === "Officer" && (
              <Link
                to="/officer"
                className={cn(
                  "relative px-4 py-2 text-sm font-semibold transition-all duration-300 rounded-xl group",
                  pathname === "/officer" ? "text-destructive" : "text-muted-foreground hover:text-destructive"
                )}
              >
                {pathname === "/officer" && (
                  <div className="absolute inset-0 bg-destructive/10 rounded-xl border border-destructive/20 shadow-[inset_0_0_12px_rgba(239,68,68,0.1)]" />
                )}
                <span className="relative z-10 flex items-center gap-1.5"><Activity className="h-3.5 w-3.5"/> Officer Portal</span>
              </Link>
            )}
          </div>

          {/* Right: Controls & Profile */}
          <div className="hidden md:flex items-center gap-4">
            {/* Live Alerts Indicator */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-destructive/5 border border-destructive/20">
              <Radio className="h-3.5 w-3.5 text-destructive animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-destructive">24 Active Alerts</span>
            </div>

            <div className="h-6 w-px bg-border/50 mx-1" />

            <Button variant="ghost" size="icon" className="relative rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/50">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#4F46E5] border-2 border-background animate-pulse" />
            </Button>

            {user ? (
              <div className="flex items-center gap-3 ml-2">
                <div className="flex items-center gap-3 rounded-full border border-border/50 bg-card/50 p-1 pr-4 shadow-sm backdrop-blur-md transition-all hover:border-primary/30 hover:shadow-primary/5">
                  <Avatar className="h-8 w-8 border border-border">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback><UserIcon className="h-4 w-4" /></AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-foreground leading-none">{user.name}</span>
                    <span className="text-[9px] text-muted-foreground font-medium mt-0.5">{user.role}</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={handleLogout} className="rounded-full hover:bg-destructive/10 hover:text-destructive transition-colors">
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <LoginDialog onLogin={handleAuthChange} />
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-3 md:hidden">
            {user && (
              <Avatar className="h-8 w-8 border border-border">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback><UserIcon className="h-4 w-4" /></AvatarFallback>
              </Avatar>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-full bg-muted/20"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Status Strip (Ticker) */}
      <div className="relative z-10 w-full overflow-hidden bg-[#4F46E5]/10 border-b border-[#4F46E5]/20 backdrop-blur-md flex items-center h-8">
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background to-transparent z-10" />
        
        <div className="flex items-center whitespace-nowrap animate-[scroll_30s_linear_infinite] px-4 gap-8">
          <div className="flex items-center gap-2 text-xs font-medium text-foreground/80">
            <Sparkles className="h-3.5 w-3.5 text-[#4F46E5]" />
            <span><strong className="text-foreground">AI Intelligence:</strong> Scanned 124 new reports today</span>
          </div>
          <div className="h-3 w-px bg-border" />
          <div className="flex items-center gap-2 text-xs font-medium text-foreground/80">
            <AlertTriangle className="h-3.5 w-3.5 text-destructive" />
            <span><strong className="text-foreground">Critical Alert:</strong> 3 high-risk zones detected in Bengaluru Urban</span>
          </div>
          <div className="h-3 w-px bg-border" />
          <div className="flex items-center gap-2 text-xs font-medium text-foreground/80">
            <Shield className="h-3.5 w-3.5 text-success" />
            <span><strong className="text-foreground">Operations:</strong> 89 hazards resolved this week across 4 districts</span>
          </div>
          <div className="h-3 w-px bg-border" />
          {/* Duplicate for infinite scroll effect */}
          <div className="flex items-center gap-2 text-xs font-medium text-foreground/80">
            <Sparkles className="h-3.5 w-3.5 text-[#4F46E5]" />
            <span><strong className="text-foreground">AI Intelligence:</strong> Scanned 124 new reports today</span>
          </div>
          <div className="h-3 w-px bg-border" />
          <div className="flex items-center gap-2 text-xs font-medium text-foreground/80">
            <AlertTriangle className="h-3.5 w-3.5 text-destructive" />
            <span><strong className="text-foreground">Critical Alert:</strong> 3 high-risk zones detected in Bengaluru Urban</span>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {mobileOpen && (
        <div className="absolute top-[96px] left-0 right-0 z-50 border-b border-border bg-card/95 backdrop-blur-xl shadow-2xl p-4 md:hidden animate-in slide-in-from-top-2">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-semibold transition-colors flex items-center justify-between",
                    isActive
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {link.label}
                  {isActive && <div className="h-2 w-2 rounded-full bg-primary" />}
                </Link>
              )
            })}
            
            <div className="my-2 h-px bg-border/50" />
            
            {user ? (
              <Button 
                variant="outline" 
                onClick={() => { handleLogout(); setMobileOpen(false); }} 
                className="w-full justify-start gap-3 rounded-xl border-destructive/20 text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOut className="h-4 w-4" />
                Sign Out from {user.name}
              </Button>
            ) : (
              <div onClick={() => setMobileOpen(false)}>
                <LoginDialog onLogin={handleAuthChange} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
