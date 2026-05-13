"use client"

import { useState } from "react"
import { login, register, getCurrentUser } from "@/lib/data-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { LogIn, User, ShieldCheck, Mail, Lock, UserPlus, AlertCircle } from "lucide-react"

export function LoginDialog({ onLogin }: { onLogin: () => void }) {
  const [isRegister, setIsRegister] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [open, setOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (isRegister) {
      if (!name || !email || !password) {
        setError("Please fill in all fields")
        return
      }
      const res = register(name, email, password)
      if (res.error) {
        setError(res.error)
      } else {
        setOpen(false)
        onLogin()
      }
    } else {
      if (!email || !password) {
        setError("Please enter email and password")
        return
      }
      const res = login(email, password)
      if (res.error) {
        setError(res.error)
      } else {
        setOpen(false)
        onLogin()
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="default" className="gap-2 rounded-xl h-10 px-6 shadow-lg shadow-primary/20 transition-all hover:shadow-primary/40 active:scale-95">
          <LogIn className="h-4 w-4" />
          Sign In
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[420px] rounded-2xl border-border bg-card p-0 overflow-hidden shadow-2xl">
        <div className="bg-primary/5 p-8 pb-6">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold tracking-tight text-foreground">
              {isRegister ? "Create Account" : "Welcome Back"}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground mt-2 text-base">
              {isRegister 
                ? "Join our community to help monitor and protect your neighborhood." 
                : "Sign in to access your dashboard and track your reports."}
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={handleSubmit} className="p-8 pt-6 space-y-5">
          {error && (
            <div className="flex items-center gap-2 rounded-xl bg-destructive/10 p-3 text-xs font-medium text-destructive border border-destructive/20 animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          )}

          <div className="space-y-4">
            {isRegister && (
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 rounded-xl bg-muted/30 border-muted-foreground/20 focus:border-primary/50"
                  />
                </div>
              </div>
            )}

            <div className="grid gap-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 rounded-xl bg-muted/30 border-muted-foreground/20 focus:border-primary/50"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 rounded-xl bg-muted/30 border-muted-foreground/20 focus:border-primary/50"
                />
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full h-11 rounded-xl text-base font-semibold shadow-md transition-all active:scale-[0.98]">
            {isRegister ? "Create Account" : "Sign In"}
          </Button>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground font-medium">Or</span>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            className="w-full h-11 rounded-xl text-sm font-medium hover:bg-muted"
            onClick={() => {
              setIsRegister(!isRegister)
              setError("")
            }}
          >
            {isRegister ? "Already have an account? Sign In" : "New here? Create an account"}
          </Button>
        </form>

        <div className="bg-muted/30 p-4 text-center">
          <p className="text-[10px] text-muted-foreground leading-relaxed">
            By continuing, you agree to SwarmShield's <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
