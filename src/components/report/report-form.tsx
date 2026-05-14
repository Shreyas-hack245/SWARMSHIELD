"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import { addReport, type Report } from "@/lib/data-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  Upload,
  MapPin,
  CheckCircle,
  Loader2,
  ImageIcon,
  Ticket,
  AlertTriangle,
  Shield,
  Sparkles,
} from "lucide-react"
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

// Fix for default Leaflet marker icons in Next.js/Vite
const markerIcon = L.icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

function parseLocation(loc: string): [number, number] | null {
  if (!loc) return null
  const parts = loc.split(",").map(p => parseFloat(p.trim()))
  if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
    return [parts[0], parts[1]]
  }
  return null
}

function LocationMarker({ 
  position, 
  onLocationSelected 
}: { 
  position: [number, number] | null, 
  onLocationSelected: (lat: number, lng: number) => void 
}) {
  const map = useMapEvents({
    click(e) {
      onLocationSelected(e.latlng.lat, e.latlng.lng)
    },
  })

  useEffect(() => {
    if (position) {
      map.setView(position, map.getZoom())
    }
  }, [position, map])

  return position ? <Marker position={position} icon={markerIcon} /> : null
}

export function ReportForm() {
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [pincode, setPincode] = useState("")
  const [district, setDistrict] = useState("")
  const [gpsLocation, setGpsLocation] = useState("")
  const [description, setDescription] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLocating, setIsLocating] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [detectedRiskLevel, setDetectedRiskLevel] = useState<string | null>(null)
  const [submittedReport, setSubmittedReport] = useState<Report | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleAiAnalysis = () => {
    if (!imagePreview) {
      alert("Please upload an image first")
      return
    }
    
    setIsAnalyzing(true)
    // Mocking Gemini AI analysis delay
    setTimeout(() => {
      setDescription("The uploaded image appears to show stagnant wastewater near a construction area, with exposed pipes, muddy ground, and poor drainage conditions. This environment may contribute to water contamination, mosquito breeding, foul odor, and potential public health risks for nearby residents and workers.")
      setDetectedRiskLevel("High") // Hardcoded for now
      setIsAnalyzing(false)
    }, 2500)
  }
  
  const currentPosition = parseLocation(gpsLocation)

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
        setDetectedRiskLevel(null) // Reset if image changes
      }
      reader.readAsDataURL(file)
    }
  }

  function handleGps() {
    setIsLocating(true)
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser")
      setIsLocating(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsLocation(`${pos.coords.latitude.toFixed(6)}, ${pos.coords.longitude.toFixed(6)}`)
        setIsLocating(false)
      },
      (error) => {
        console.error("Error detecting location:", error)
        setIsLocating(false)
        setGpsLocation("12.9716, 77.5946")
      }
    )
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      const report = addReport({
        imageUrl: imagePreview || "",
        pincode,
        district,
        gpsLocation,
        description,
        riskLevel: detectedRiskLevel as any || undefined,
      })
      setSubmittedReport(report)
      setIsSubmitting(false)
    }, 2000)
  }

  const riskColors: Record<string, string> = {
    Low: "bg-success/10 text-success border-success/20",
    Medium: "bg-warning/10 text-warning border-warning/20",
    High: "bg-destructive/10 text-destructive border-destructive/20",
  }

  if (submittedReport) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center animate-in fade-in zoom-in duration-500">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
          <CheckCircle className="h-8 w-8 text-success" />
        </div>
        <h2 className="mt-6 text-2xl font-bold text-foreground">Report Submitted Successfully</h2>
        <p className="mt-2 text-muted-foreground">Your report has been received and is being processed by our AI system.</p>
        
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-6 py-4 w-full max-w-sm justify-between">
            <div className="flex items-center gap-3">
              <Ticket className="h-5 w-5 text-primary" />
              <div className="text-left">
                <p className="text-xs text-muted-foreground">Ticket ID</p>
                <p className="text-lg font-bold text-foreground font-mono">{submittedReport.ticketId}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground mb-1">Status</p>
              <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                Pending
              </Badge>
            </div>
          </div>

          {/* AI Analysis Result Card */}
          <div className="w-full max-w-sm rounded-xl border border-border bg-background overflow-hidden text-left shadow-lg">
            <div className="bg-primary/5 px-4 py-3 border-b border-border/50 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <h3 className="font-bold text-sm text-foreground">AI Analysis Result</h3>
            </div>
            
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground font-medium">Risk Level:</span>
                <Badge variant="outline" className={`${riskColors[submittedReport.riskLevel]} border px-2 py-0 text-xs font-bold uppercase tracking-widest`}>
                  {submittedReport.riskLevel}
                </Badge>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground font-medium">Urgency Score:</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-16 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full ${submittedReport.riskLevel === 'High' ? 'bg-destructive w-[90%]' : submittedReport.riskLevel === 'Medium' ? 'bg-warning w-[60%]' : 'bg-success w-[30%]'}`} />
                  </div>
                  <span className="text-xs font-bold">{submittedReport.riskLevel === 'High' ? '9/10' : submittedReport.riskLevel === 'Medium' ? '6/10' : '3/10'}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-border/50">
                <span className="text-xs text-muted-foreground font-medium block mb-2">Detected:</span>
                <ul className="text-sm space-y-1 text-foreground">
                  <li className="flex items-start gap-2"><div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" /> Stagnant contaminated water</li>
                  <li className="flex items-start gap-2"><div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" /> Open drainage exposure</li>
                  <li className="flex items-start gap-2"><div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" /> Mosquito breeding conditions</li>
                </ul>
              </div>

              <div className="pt-2 border-t border-border/50">
                <span className="text-xs text-muted-foreground font-medium block mb-2">Possible Risks:</span>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-destructive/10 text-destructive border-transparent text-[10px]">Dengue</Badge>
                  <Badge variant="secondary" className="bg-destructive/10 text-destructive border-transparent text-[10px]">Malaria</Badge>
                  <Badge variant="secondary" className="bg-destructive/10 text-destructive border-transparent text-[10px]">Cholera</Badge>
                </div>
              </div>

              <div className="pt-2 border-t border-border/50 bg-primary/5 -mx-4 -mb-4 p-4">
                <span className="text-xs text-primary font-bold uppercase tracking-wider block mb-1">Recommended Action:</span>
                <p className="text-sm text-foreground font-medium leading-relaxed">
                  Immediate drainage cleanup and mosquito control required.
                </p>
              </div>
            </div>
          </div>
        </div>

        <Button 
          variant="outline" 
          className="mt-10 rounded-xl"
          onClick={() => {
            setSubmittedReport(null)
            setImagePreview(null)
            setPincode("")
            setDistrict("")
            setGpsLocation("")
            setDescription("")
            setDetectedRiskLevel(null)
          }}
        >
          Submit Another Report
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl">
      <div className="space-y-6">
        <div className="space-y-2">
          <Label>Upload Evidence</Label>
          <div 
            onClick={() => fileInputRef.current?.click()} 
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-8 transition-colors hover:border-primary/40 hover:bg-primary/5 group relative overflow-hidden"
          >
            {imagePreview ? (
              <div className="relative group/preview">
                <img src={imagePreview} className="max-h-48 rounded-lg object-cover shadow-sm transition-opacity group-hover/preview:opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/preview:opacity-100 transition-opacity">
                  <p className="text-sm font-bold bg-background/80 px-3 py-1 rounded-full border border-border">Change Image</p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <ImageIcon className="h-7 w-7 text-primary" />
                </div>
                <p className="mt-3 text-sm font-medium">Click to upload evidence</p>
                <p className="mt-1 text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
              </>
            )}
            {isAnalyzing && (
              <div className="absolute inset-0 bg-primary/10 backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 animate-in fade-in">
                <div className="flex gap-1">
                  <div className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="h-2 w-2 bg-primary rounded-full animate-bounce"></div>
                </div>
                <p className="text-sm font-bold text-primary tracking-wide uppercase">AI Scanning Image...</p>
              </div>
            )}
            <input 
              ref={fileInputRef} 
              type="file" 
              accept="image/*" 
              onChange={handleImageChange} 
              className="hidden" 
            />
          </div>
          {imagePreview && !isAnalyzing && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={(e) => { e.stopPropagation(); handleAiAnalysis(); }}
              className="mt-2 w-full gap-2 rounded-xl bg-primary/5 border border-primary/20 text-primary hover:bg-primary/10 hover:border-primary/30 py-6"
            >
              <Sparkles className="h-4 w-4" />
              Analyze with Gemini AI
            </Button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="pincode">Pincode</Label>
            <Input 
              id="pincode"
              placeholder="e.g. 560001" 
              value={pincode} 
              onChange={(e) => setPincode(e.target.value)} 
              required 
              className="rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="district">District</Label>
            <Input 
              id="district"
              placeholder="e.g. Bangalore Urban" 
              value={district} 
              onChange={(e) => setDistrict(e.target.value)} 
              required 
              className="rounded-xl"
            />
          </div>
        </div>

        <div className="space-y-3">
          <Label>GPS Location</Label>
          <div className="h-64 w-full overflow-hidden rounded-xl border border-border shadow-inner relative z-0">
            <MapContainer center={[12.9716, 77.5946]} zoom={13} className="h-full w-full">
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <LocationMarker 
                position={currentPosition}
                onLocationSelected={(lat, lng) => setGpsLocation(`${lat.toFixed(6)}, ${lng.toFixed(6)}`)} 
              />
            </MapContainer>
            {!currentPosition && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[400] bg-black/5 backdrop-blur-[1px]">
                <div className="bg-background/90 px-4 py-2 rounded-full border border-border shadow-lg flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary animate-bounce" />
                  <span className="text-xs font-medium">Click map to drop a pin</span>
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-3">
            <Input 
              value={gpsLocation} 
              placeholder="Latitude, Longitude" 
              readOnly 
              className="flex-1 rounded-xl bg-muted/30" 
            />
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleGps} 
              disabled={isLocating}
              className="rounded-xl gap-2 min-w-[120px]"
            >
              {isLocating ? (
                <Loader2 className="animate-spin h-4 w-4" />
              ) : (
                <MapPin className="h-4 w-4" />
              )}
              {isLocating ? "Locating..." : "Auto Detect"}
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="description">Description</Label>
            {isAnalyzing && <span className="text-[10px] font-bold text-primary animate-pulse tracking-widest uppercase">AI is writing...</span>}
          </div>
          <Textarea 
            id="description"
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Describe the issue, type of stagnant water, etc..." 
            className={cn(
              "min-h-[120px] rounded-xl transition-all duration-500",
              isAnalyzing && "opacity-50 ring-2 ring-primary/20"
            )} 
            required 
          />
        </div>

        {/* Live AI Analysis Results in Form */}
        {detectedRiskLevel && (
          <div className="rounded-xl border border-primary/20 bg-primary/5 overflow-hidden text-left shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="bg-primary/10 px-4 py-2 border-b border-primary/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <h3 className="font-bold text-xs text-primary uppercase tracking-wider">Gemini AI Insights</h3>
              </div>
              <Badge className={cn("px-2 py-0 text-[10px] font-bold uppercase", riskColors[detectedRiskLevel])}>
                {detectedRiskLevel} Risk
              </Badge>
            </div>
            
            <div className="p-4 grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest block">Detected Hazards</span>
                <ul className="text-xs space-y-1 text-foreground font-medium">
                  <li className="flex items-center gap-2 text-destructive"><div className="h-1 w-1 rounded-full bg-destructive shrink-0" /> Stagnant water detected</li>
                  <li className="flex items-center gap-2 text-destructive"><div className="h-1 w-1 rounded-full bg-destructive shrink-0" /> Potential breeding ground</li>
                </ul>
              </div>
              <div className="space-y-2">
                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest block">Health Urgency</span>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-destructive w-[90%]" />
                  </div>
                  <span className="text-[10px] font-bold text-destructive">9/10</span>
                </div>
                <p className="text-[10px] text-muted-foreground italic leading-tight">High risk of Dengue/Malaria transmission.</p>
              </div>
            </div>
          </div>
        )}

        <Button type="submit" size="lg" className="w-full rounded-xl gap-2 h-14 text-base font-bold shadow-xl shadow-primary/10 hover:shadow-primary/20 transition-all active:scale-[0.98]" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Submitting Report...
            </>
          ) : (
            <>
              <Upload className="h-5 w-5" />
              Submit Report
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
