"use client"

import { Layout } from "@/components/Layout"
import { TripFilters } from "@/components/TripFilters"
import { TripMap } from "@/components/TripMap"
import { TripDataTable } from "@/components/TripDataTable"
import { useTripContext } from "@/contexts/TripContext"

export default function TripExplorerPage() {
  const { loading } = useTripContext()

  if (loading) {
    return (
      <Layout title="Trip Explorer" subtitle="Interactive map and detailed trip analysis">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout title="Trip Explorer" subtitle="Interactive map and detailed trip analysis">
      <div className="space-y-6">
        {/* Filters */}
        <TripFilters />

        {/* Map */}
        <TripMap />

        {/* Data Table */}
        <TripDataTable />
      </div>
    </Layout>
  )
}
