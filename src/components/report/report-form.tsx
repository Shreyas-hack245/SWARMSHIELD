"use client"

import { useState, useRef, useEffect } from "react"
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
  const [submittedReport, setSubmittedReport] = useState<Report | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  
  const currentPosition = parseLocation(gpsLocation)

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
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

          <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 w-full max-w-sm">
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">AI Risk Assessment:</span>
            <Badge variant="outline" className={`${riskColors[submittedReport.riskLevel]} border ml-auto`}>
              {submittedReport.riskLevel}
            </Badge>
          </div>

          <Button 
            className="mt-4 rounded-xl w-full max-w-sm" 
            onClick={() => {
              setSubmittedReport(null)
              setImagePreview(null)
              setPincode("")
              setDistrict("")
              setGpsLocation("")
              setDescription("")
            }}
          >
            Submit Another Report
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 lg:p-8">
      <div className="flex flex-col gap-6">
        <div>
          <Label className="mb-2 block text-sm font-medium text-foreground">Upload Photo / Video Evidence</Label>
          <div 
            onClick={() => fileInputRef.current?.click()} 
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-8 transition-colors hover:border-primary/40 hover:bg-primary/5 group"
          >
            {imagePreview ? (
              <img src={imagePreview} className="max-h-48 rounded-lg object-cover shadow-sm" />
            ) : (
              <>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <ImageIcon className="h-7 w-7 text-primary" />
                </div>
                <p className="mt-3 text-sm font-medium">Click to upload evidence</p>
                <p className="mt-1 text-xs text-muted-foreground">PNG, JPG, MP4 up to 10MB</p>
              </>
            )}
            <input 
              ref={fileInputRef} 
              type="file" 
              accept="image/*,video/*" 
              onChange={handleImageChange} 
              className="hidden" 
            />
          </div>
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
          <Label htmlFor="description">Description</Label>
          <Textarea 
            id="description"
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Describe the issue, type of stagnant water, etc..." 
            className="min-h-[120px] rounded-xl" 
            required 
          />
        </div>

        <Button type="submit" size="lg" className="w-full rounded-xl gap-2" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Report...
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" />
              Submit Report
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
