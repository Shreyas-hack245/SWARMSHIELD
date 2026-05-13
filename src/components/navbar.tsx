"use client"

import { Link, useLocation } from "react-router-dom"
import { useState, useEffect } from "react"
import { Shield, Menu, X, LogOut, User as UserIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { getCurrentUser, logout, type User } from "@/lib/data-store"
import { LoginDialog } from "@/components/auth/login-dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/report", label: "Report Area" },
  { href: "/reports", label: "View Reports" },
  { href: "/map", label: "Map" },
]

export function Navbar() {
  const pathname = useLocation().pathname
  const [mobileOpen, setMobileOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    setUser(getCurrentUser())
  }, [])

  const handleAuthChange = () => {
    setUser(getCurrentUser())
  }

  const handleLogout = () => {
    logout()
    setUser(null)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Shield className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            SWARMSHIELD
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                pathname === link.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          {user?.role === "Officer" && (
            <Link
              to="/officer"
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                pathname === "/officer"
                  ? "bg-destructive/10 text-destructive"
                  : "text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              )}
            >
              Officer Portal
            </Link>
          )}
        </div>

        {/* Auth Section */}
        <div className="hidden items-center gap-4 md:flex">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-border bg-muted/50 pl-1 pr-3 py-1">
                <Avatar className="h-7 w-7 border border-border">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback><UserIcon className="h-4 w-4" /></AvatarFallback>
                </Avatar>
                <span className="text-xs font-semibold text-foreground">{user.name}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={handleLogout} className="rounded-full hover:bg-destructive/10 hover:text-destructive">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <LoginDialog onLogin={handleAuthChange} />
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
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
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-border bg-card px-4 pb-4 pt-2 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                pathname === link.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
             <Button 
                variant="outline" 
                onClick={() => { handleLogout(); setMobileOpen(false); }} 
                className="mt-4 w-full justify-start gap-2 rounded-xl text-destructive hover:bg-destructive/5 hover:text-destructive hover:border-destructive/30"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
          ) : (
            <div className="mt-4" onClick={() => setMobileOpen(false)}>
              <LoginDialog onLogin={handleAuthChange} />
            </div>
          )}
        </div>
      )}
    </header>
  )
}
