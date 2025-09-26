"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useTripContext } from "@/contexts/TripContext"
import { getMoodEmoji } from "@/utils/moodEmojis"
import { Download, Search, ChevronLeft, ChevronRight } from "lucide-react"

export function TripDataTable() {
  const { filteredTrips } = useTripContext()
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Filter trips based on search term
  const searchedTrips = filteredTrips.filter(
    (trip) =>
      trip.mode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.purpose.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.mood.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Pagination
  const totalPages = Math.ceil(searchedTrips.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedTrips = searchedTrips.slice(startIndex, startIndex + itemsPerPage)

  const exportToCSV = () => {
    const headers = [
      "Trip ID",
      "Mode",
      "Origin",
      "Destination",
      "Distance (km)",
      "Duration (mins)",
      "Cost (INR)",
      "Mood",
      "Panic Alert",
      "Start Time",
    ]

    const csvContent = [
      headers.join(","),
      ...filteredTrips.map((trip) =>
        [
          trip.tripId,
          trip.mode,
          trip.origin.city,
          trip.destination.city,
          trip.distance_km,
          trip.duration_mins,
          trip.cost_inr,
          trip.mood,
          trip.isPanicAlert ? "Yes" : "No",
          new Date(trip.startTime).toLocaleString(),
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "trip_data.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const getMoodColor = (mood: string) => {
    switch (mood.toLowerCase()) {
      case "happy":
        return "bg-green-500/20 text-green-700 dark:text-green-300"
      case "stressed":
        return "bg-red-500/20 text-red-700 dark:text-red-300"
      default:
        return "bg-gray-500/20 text-gray-700 dark:text-gray-300"
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground">Trip Data</CardTitle>
          <Button onClick={exportToCSV} variant="outline" size="sm" className="h-8 bg-transparent">
            <Download className="h-3 w-3 mr-1" />
            Export CSV
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search trips..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-background border-border text-foreground"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-2 text-sm font-medium text-card-foreground">Mode</th>
                <th className="text-left p-2 text-sm font-medium text-card-foreground">Origin</th>
                <th className="text-left p-2 text-sm font-medium text-card-foreground">Destination</th>
                <th className="text-left p-2 text-sm font-medium text-card-foreground">Duration</th>
                <th className="text-left p-2 text-sm font-medium text-card-foreground">Cost</th>
                <th className="text-left p-2 text-sm font-medium text-card-foreground">Mood</th>
                <th className="text-left p-2 text-sm font-medium text-card-foreground">Distance</th>
              </tr>
            </thead>
            <tbody>
              {paginatedTrips.map((trip) => (
                <tr key={trip.tripId} className="border-b border-border/50 hover:bg-muted/50">
                  <td className="p-2 text-sm text-card-foreground">{trip.mode}</td>
                  <td className="p-2 text-sm text-card-foreground">{trip.origin.city}</td>
                  <td className="p-2 text-sm text-card-foreground">{trip.destination.city} km</td>
                  <td className="p-2 text-sm text-card-foreground">{trip.duration_mins} min</td>
                  <td className="p-2 text-sm text-card-foreground">₹{trip.cost_inr}</td>
                  <td className="p-2">
                    <Badge className={getMoodColor(trip.mood)}>
                      {getMoodEmoji(trip.mood)} {trip.mood}
                    </Badge>
                  </td>
                  <td className="p-2 text-sm text-card-foreground">{trip.distance_km} km</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, searchedTrips.length)} of{" "}
            {searchedTrips.length} trips
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm text-card-foreground">
              {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
