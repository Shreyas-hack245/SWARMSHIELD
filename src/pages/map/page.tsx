import { useState, useEffect } from "react"
import { MapContainer, TileLayer, CircleMarker, Circle, Popup, Marker } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { getReports, Report } from "@/lib/data-store"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, MapPin, Activity } from "lucide-react"

function parseLocation(loc: string): [number, number] | null {
  const parts = loc.split(",").map(Number)
  if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
    return [parts[0], parts[1]]
  }
  return null
}

const riskColorMap = {
  High: "#ef4444", // destructive
  Medium: "#f59e0b", // warning
  Low: "#22c55e", // success
}

const createPulseIcon = () => {
  return L.divIcon({
    className: "custom-pulse-icon",
    html: `<div style="width: 24px; height: 24px; background-color: rgba(239, 68, 68, 0.5); border-radius: 50%;" class="animate-ping"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  })
}

export default function MapPage() {
  const [reports, setReports] = useState<Report[]>([])

  useEffect(() => {
    setReports(getReports())
  }, [])

  const highRiskCount = reports.filter(r => r.riskLevel === "High").length
  const totalCount = reports.length

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-2">
            <Activity className="h-4 w-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Live Severity Heatmap</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Vulnerability Map</h1>
          <p className="text-muted-foreground">View real-time locations and density of reported health hazards.</p>
        </div>
        
        <div className="flex gap-4 items-center">
          <div className="bg-destructive/10 border border-destructive/20 rounded-xl px-4 py-2 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive animate-pulse" />
            <div>
              <p className="text-xs text-muted-foreground">High Risk Zones</p>
              <p className="font-bold text-destructive">{highRiskCount}</p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl px-4 py-2 flex items-center gap-3 shadow-sm">
            <MapPin className="h-5 w-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Total Reports</p>
              <p className="font-bold">{totalCount}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border shadow-xl h-[70vh] min-h-[600px] w-full relative z-0">
        <MapContainer
          center={[20.5937, 78.9629]} // Center of India
          zoom={5}
          className="h-full w-full"
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          
          {reports.map((report) => {
            const loc = parseLocation(report.gpsLocation)
            if (!loc) return null
            
            const isHighRisk = report.riskLevel === "High"

            return (
              <div key={report.id}>
                {/* Heatmap overlay effect (larger radius, low opacity) */}
                <Circle
                  center={loc}
                  pathOptions={{
                    color: "transparent",
                    fillColor: riskColorMap[report.riskLevel],
                    fillOpacity: isHighRisk ? 0.15 : 0.05,
                  }}
                  radius={isHighRisk ? 80000 : 30000} // Radius in meters
                />
                
                {/* Pulsing effect for high risk */}
                {isHighRisk && (
                  <Marker
                    position={loc}
                    icon={createPulseIcon()}
                  />
                )}

                {/* Core Marker */}
                <CircleMarker
                  center={loc}
                  pathOptions={{
                    color: riskColorMap[report.riskLevel],
                    fillColor: riskColorMap[report.riskLevel],
                    fillOpacity: 0.9,
                    weight: 2,
                  }}
                  radius={8}
                >
                  <Popup className="rounded-xl overflow-hidden shadow-xl border-0">
                    <div className="space-y-3 p-1">
                      <div className="flex justify-between items-start gap-4">
                        <p className="font-bold text-sm m-0 leading-none text-foreground">{report.ticketId}</p>
                        <Badge className={`${isHighRisk ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"} border-0 px-2 py-0.5 text-[10px]`}>
                          {report.riskLevel} Risk
                        </Badge>
                      </div>
                      <p className="text-xs m-0 text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {report.district}
                      </p>
                      {report.imageUrl && (
                        <div className="mt-2 h-20 w-full overflow-hidden rounded-md bg-muted/50">
                          <img src={report.imageUrl} className="h-full w-full object-cover" alt="Hazard" />
                        </div>
                      )}
                    </div>
                  </Popup>
                </CircleMarker>
              </div>
            )
          })}
        </MapContainer>

        {/* Legend */}
        <div className="absolute bottom-6 left-6 z-[1000] bg-background/90 backdrop-blur-md p-4 rounded-xl border border-border shadow-lg">
          <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Severity Legend</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
              <span className="text-sm font-medium">High Danger (Pulse)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-warning"></div>
              <span className="text-sm font-medium">Medium Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-success"></div>
              <span className="text-sm font-medium">Low Risk</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
