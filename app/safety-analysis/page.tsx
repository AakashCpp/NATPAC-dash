"use client"

import { Layout } from "@/components/Layout"
import { SafetyHeatmap } from "@/components/SafetyHeatmap"
import { MoodByModeChart } from "@/components/charts/MoodByModeChart"
import { SafetyMetrics } from "@/components/SafetyMetrics"
import { useTripContext } from "@/contexts/TripContext"

export default function SafetyAnalysisPage() {
  const { loading } = useTripContext()

  if (loading) {
    return (
      <Layout title="Safety Analysis" subtitle="Panic alerts and safety heatmaps">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout title="Safety Analysis" subtitle="Panic alerts and safety heatmaps">
      <div className="space-y-6">
        {/* Safety Metrics */}
        <SafetyMetrics />

        {/* Charts and Heatmap */}
        <div className="grid gap-6 lg:grid-cols-2">
          <SafetyHeatmap />
          <MoodByModeChart />
        </div>
      </div>
    </Layout>
  )
}
