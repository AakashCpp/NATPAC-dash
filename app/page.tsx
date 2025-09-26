"use client"

import { Layout } from "@/components/Layout"
import { KPICard } from "@/components/KPICard"
import { ModeDistributionChart } from "@/components/charts/ModeDistributionChart"
import { TripsPerMonthChart } from "@/components/charts/TripsPerMonthChart"
import { useTripContext } from "@/contexts/TripContext"
import { Car, Clock, AlertTriangle, Route, MapPin } from "lucide-react"

export default function HomePage() {
  const { trips, loading } = useTripContext()

  if (loading) {
    return (
      <Layout title="Overview" subtitle="Trip analytics and key performance indicators">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </Layout>
    )
  }

  // Calculate KPIs
  const totalTrips = trips.length
  const avgDuration = Math.round(trips.reduce((sum, trip) => sum + trip.duration_mins, 0) / trips.length)
  const modeCount = trips.reduce(
    (acc, trip) => {
      acc[trip.mode] = (acc[trip.mode] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )
  const mostFrequentMode = Object.entries(modeCount).reduce((a, b) => (a[1] > b[1] ? a : b))[0]
  const totalPanicAlerts = trips.filter((trip) => trip.isPanicAlert).length

  const cityCount = trips.reduce(
    (acc, trip) => {
      if (trip.origin.city) {
        acc[trip.origin.city] = (acc[trip.origin.city] || 0) + 1
      }
      if (trip.destination.city && trip.destination.city !== trip.origin.city) {
        acc[trip.destination.city] = (acc[trip.destination.city] || 0) + 1
      }
      return acc
    },
    {} as Record<string, number>,
  )

  const mostTravelledCity =
    Object.entries(cityCount).length > 0 ? Object.entries(cityCount).reduce((a, b) => (a[1] > b[1] ? a : b))[0] : "N/A"

  return (
    <Layout title="Overview" subtitle="Trip analytics and key performance indicators">
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <KPICard
            title="Total Trips"
            value={totalTrips.toLocaleString()}
            subtitle="All recorded journeys"
            icon={Route}
            trend={{ value: 12, isPositive: true }}
          />
          <KPICard
            title="Avg. Duration"
            value={`${avgDuration} min`}
            subtitle="Average trip time"
            icon={Clock}
            trend={{ value: -5, isPositive: false }}
          />
          <KPICard title="Most Frequent Mode" value={mostFrequentMode} subtitle="Primary transport method" icon={Car} />
          <KPICard title="Most Travelled City" value={mostTravelledCity} subtitle="Popular destination" icon={MapPin} />
          <KPICard
            title="Panic Alerts"
            value={totalPanicAlerts}
            subtitle="Safety incidents reported"
            icon={AlertTriangle}
            trend={{ value: -8, isPositive: true }}
          />
        </div>

        {/* Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          <ModeDistributionChart />
          <TripsPerMonthChart />
        </div>
      </div>
    </Layout>
  )
}
