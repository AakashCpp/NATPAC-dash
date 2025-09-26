"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useTripContext } from "@/contexts/TripContext"
import { AlertTriangle, Shield, TrendingDown, TrendingUp } from "lucide-react"

export function SafetyMetrics() {
  const { trips } = useTripContext()

  const totalTrips = trips.length
  const panicAlerts = trips.filter((trip) => trip.isPanicAlert)
  const safetyRate = ((totalTrips - panicAlerts.length) / totalTrips) * 100

  // Calculate safety by mode
  const safetyByMode = trips.reduce(
    (acc, trip) => {
      if (!acc[trip.mode]) {
        acc[trip.mode] = { total: 0, alerts: 0 }
      }
      acc[trip.mode].total++
      if (trip.isPanicAlert) acc[trip.mode].alerts++
      return acc
    },
    {} as Record<string, { total: number; alerts: number }>,
  )

  const modeStats = Object.entries(safetyByMode)
    .map(([mode, stats]) => ({
      mode,
      safetyRate: ((stats.total - stats.alerts) / stats.total) * 100,
      alerts: stats.alerts,
      total: stats.total,
    }))
    .sort((a, b) => b.safetyRate - a.safetyRate)

  // Calculate mood impact on safety
  const stressedTrips = trips.filter((trip) => trip.mood === "Stressed")
  const stressedAlerts = stressedTrips.filter((trip) => trip.isPanicAlert).length
  const stressAlertRate = stressedTrips.length > 0 ? (stressedAlerts / stressedTrips.length) * 100 : 0

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {/* Overall Safety Rate */}
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-card-foreground">Overall Safety Rate</CardTitle>
          <Shield className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-card-foreground">{safetyRate.toFixed(1)}%</div>
          <p className="text-xs text-muted-foreground">
            {panicAlerts.length} alerts out of {totalTrips} trips
          </p>
          <div className="flex items-center mt-2">
            <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
            <span className="text-xs text-green-600">+2.3% from last month</span>
          </div>
        </CardContent>
      </Card>

      {/* Stress Impact */}
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-card-foreground">Stress Alert Rate</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-card-foreground">{stressAlertRate.toFixed(1)}%</div>
          <p className="text-xs text-muted-foreground">
            {stressedAlerts} alerts from {stressedTrips.length} stressed trips
          </p>
          <div className="flex items-center mt-2">
            <TrendingDown className="h-3 w-3 text-red-600 mr-1" />
            <span className="text-xs text-red-600">-1.2% from last month</span>
          </div>
        </CardContent>
      </Card>

      {/* Safest Mode */}
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-card-foreground">Safest Transport Mode</CardTitle>
          <Shield className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-card-foreground">{modeStats[0]?.mode || "N/A"}</div>
          <p className="text-xs text-muted-foreground">{modeStats[0]?.safetyRate.toFixed(1)}% safety rate</p>
          <Badge className="mt-2 bg-green-500/20 text-green-700 dark:text-green-300">
            {modeStats[0]?.alerts || 0} alerts
          </Badge>
        </CardContent>
      </Card>

      {/* Mode Safety Rankings */}
      <Card className="bg-card border-border md:col-span-2 lg:col-span-3">
        <CardHeader>
          <CardTitle className="text-card-foreground">Safety Rankings by Transport Mode</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {modeStats.map((stat, index) => (
              <div key={stat.mode} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-sm font-medium text-card-foreground">#{index + 1}</div>
                  <div>
                    <div className="text-sm font-medium text-card-foreground">{stat.mode}</div>
                    <div className="text-xs text-muted-foreground">
                      {stat.total} trips, {stat.alerts} alerts
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-card-foreground">{stat.safetyRate.toFixed(1)}%</div>
                  <Badge
                    className={
                      stat.safetyRate >= 95
                        ? "bg-green-500/20 text-green-700 dark:text-green-300"
                        : stat.safetyRate >= 90
                          ? "bg-yellow-500/20 text-yellow-700 dark:text-yellow-300"
                          : "bg-red-500/20 text-red-700 dark:text-red-300"
                    }
                  >
                    {stat.safetyRate >= 95 ? "Excellent" : stat.safetyRate >= 90 ? "Good" : "Needs Attention"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
