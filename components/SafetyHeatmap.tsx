"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useTripContext } from "@/contexts/TripContext"

export function SafetyHeatmap() {
  const { trips } = useTripContext()

  // Get panic alert locations
  const panicAlerts = trips.filter((trip) => trip.isPanicAlert && trip.panicLocation)

  // Group panic alerts by approximate location (rounded coordinates)
  const locationGroups = panicAlerts.reduce(
    (acc, trip) => {
      if (!trip.panicLocation) return acc
      const key = `${trip.panicLocation.lat.toFixed(1)},${trip.panicLocation.lng.toFixed(1)}`
      if (!acc[key]) {
        acc[key] = {
          lat: trip.panicLocation.lat,
          lng: trip.panicLocation.lng,
          count: 0,
          trips: [],
        }
      }
      acc[key].count++
      acc[key].trips.push(trip)
      return acc
    },
    {} as Record<string, { lat: number; lng: number; count: number; trips: any[] }>,
  )

  const hotspots = Object.values(locationGroups).sort((a, b) => b.count - a.count)

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Safety Heatmap</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-96 bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center space-y-2">
            <div className="text-muted-foreground text-lg">Safety Risk Zones</div>
            <div className="text-sm text-muted-foreground">
              Heatmap showing {panicAlerts.length} panic alert locations
            </div>
            <div className="text-xs text-muted-foreground max-w-md">
              Interactive heatmap would display density of panic alerts to identify high-risk areas for transport
              safety.
            </div>
          </div>

          {/* Mock heatmap overlay with hotspots */}
          <div className="absolute inset-4 grid grid-cols-4 gap-2">
            {hotspots.slice(0, 8).map((hotspot, index) => (
              <div
                key={index}
                className={`rounded-full flex items-center justify-center text-white font-bold text-xs ${
                  hotspot.count >= 3 ? "bg-red-500" : hotspot.count >= 2 ? "bg-orange-500" : "bg-yellow-500"
                }`}
                style={{
                  width: `${Math.max(20, hotspot.count * 8)}px`,
                  height: `${Math.max(20, hotspot.count * 8)}px`,
                }}
              >
                {hotspot.count}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border border-border">
            <div className="text-xs font-medium text-foreground mb-2">Risk Level</div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-xs text-foreground">High (3+ alerts)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <span className="text-xs text-foreground">Medium (2 alerts)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-xs text-foreground">Low (1 alert)</span>
              </div>
            </div>
          </div>

          {/* Stats overlay */}
          <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border border-border">
            <div className="text-sm font-medium text-foreground">Safety Stats</div>
            <div className="text-xs text-muted-foreground mt-1">{hotspots.length} risk zones identified</div>
            <div className="text-xs text-muted-foreground">{panicAlerts.length} total panic alerts</div>
          </div>
        </div>

        {/* Risk Zone List */}
        <div className="mt-4 space-y-2">
          <h4 className="text-sm font-medium text-card-foreground">Top Risk Zones</h4>
          <div className="grid gap-2">
            {hotspots.slice(0, 5).map((hotspot, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-lg">
                <div className="text-sm text-card-foreground">
                  Location: {hotspot.lat.toFixed(2)}, {hotspot.lng.toFixed(2)}
                </div>
                <Badge
                  className={
                    hotspot.count >= 3
                      ? "bg-red-500/20 text-red-700 dark:text-red-300"
                      : hotspot.count >= 2
                        ? "bg-orange-500/20 text-orange-700 dark:text-orange-300"
                        : "bg-yellow-500/20 text-yellow-700 dark:text-yellow-300"
                  }
                >
                  {hotspot.count} alerts
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
