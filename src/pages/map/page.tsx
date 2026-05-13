import { useState, useEffect } from "react"
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import { getReports, Report } from "@/lib/data-store"
import { Badge } from "@/components/ui/badge"

function parseLocation(loc: string): [number, number] | null {
  const parts = loc.split(",").map(Number)
  if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
    return [parts[0], parts[1]]
  }
  return null
}

const riskColorMap = {
  High: "red",
  Medium: "orange",
  Low: "green",
}

export default function MapPage() {
  const [reports, setReports] = useState<Report[]>([])

  useEffect(() => {
    setReports(getReports())
  }, [])

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Vulnerability Map</h1>
        <p className="text-muted-foreground">View real-time locations of reported health hazards.</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm h-[600px] w-full relative z-0">
        <MapContainer
          center={[20.5937, 78.9629]} // Center of India
          zoom={5}
          className="h-full w-full"
          style={{ height: "100%", width: "100%", minHeight: "600px" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {reports.map((report) => {
            const loc = parseLocation(report.gpsLocation)
            if (!loc) return null
            return (
              <CircleMarker
                key={report.id}
                center={loc}
                pathOptions={{
                  color: riskColorMap[report.riskLevel],
                  fillColor: riskColorMap[report.riskLevel],
                  fillOpacity: 0.6,
                }}
                radius={8}
              >
                <Popup>
                  <div className="space-y-2">
                    <p className="font-semibold text-sm m-0 leading-none">{report.ticketId}</p>
                    <p className="text-xs m-0">{report.district}</p>
                    <Badge variant={report.riskLevel === "High" ? "destructive" : "secondary"}>
                      {report.riskLevel} Risk
                    </Badge>
                  </div>
                </Popup>
              </CircleMarker>
            )
          })}
        </MapContainer>
      </div>
    </div>
  )
}
