"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTripContext } from "@/contexts/TripContext"
import type { Trip } from "@/contexts/TripContext"

// Mock map component since React-Leaflet requires client-side rendering
export function TripMap() {
  const { filteredTrips } = useTripContext()
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null)

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Trip Routes Map</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-96 bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center space-y-2">
            <div className="text-muted-foreground text-lg">Interactive Map</div>
            <div className="text-sm text-muted-foreground">Showing {filteredTrips.length} trip routes</div>
            <div className="text-xs text-muted-foreground max-w-md">
              Map would display trip polylines with origin/destination markers. Click on routes to view trip details in
              popup.
            </div>
          </div>

          {/* Mock map overlay showing trip count */}
          <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border border-border">
            <div className="text-sm font-medium text-foreground">Active Trips</div>
            <div className="text-2xl font-bold text-primary">{filteredTrips.length}</div>
          </div>

          {/* Mock legend */}
          <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border border-border">
            <div className="text-xs font-medium text-foreground mb-2">Transport Modes</div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-xs text-foreground">Car</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-xs text-foreground">Metro</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-xs text-foreground">Bus</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-xs text-foreground">Auto</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
