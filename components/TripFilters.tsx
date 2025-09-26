"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useTripContext } from "@/contexts/TripContext"
import { RotateCcw } from "lucide-react"

export function TripFilters() {
  const { filters, setFilters, trips } = useTripContext()

  // Get unique values for dropdowns
  const uniqueModes = [...new Set(trips.map((trip) => trip.mode))].sort()
  const uniquePurposes = [...new Set(trips.map((trip) => trip.purpose))].sort()

  const handleFilterChange = (key: string, value: string) => {
    if (key === "dateStart" || key === "dateEnd") {
      setFilters({
        ...filters,
        dateRange: {
          ...filters.dateRange,
          [key === "dateStart" ? "start" : "end"]: value,
        },
      })
    } else {
      setFilters({
        ...filters,
        [key]: value === "all" ? "" : value, // Convert "all" back to empty string for filtering logic
      })
    }
  }

  const resetFilters = () => {
    setFilters({
      dateRange: { start: "", end: "" },
      mode: "",
      purpose: "",
    })
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground flex items-center justify-between">
          Filters
          <Button variant="outline" size="sm" onClick={resetFilters} className="h-8 bg-transparent">
            <RotateCcw className="h-3 w-3 mr-1" />
            Reset
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="dateStart" className="text-card-foreground">
              Start Date
            </Label>
            <Input
              id="dateStart"
              type="date"
              value={filters.dateRange.start}
              onChange={(e) => handleFilterChange("dateStart", e.target.value)}
              className="bg-background border-border text-foreground"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dateEnd" className="text-card-foreground">
              End Date
            </Label>
            <Input
              id="dateEnd"
              type="date"
              value={filters.dateRange.end}
              onChange={(e) => handleFilterChange("dateEnd", e.target.value)}
              className="bg-background border-border text-foreground"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-card-foreground">Transport Mode</Label>
            <Select value={filters.mode || "all"} onValueChange={(value) => handleFilterChange("mode", value)}>
              <SelectTrigger className="bg-background border-border text-foreground">
                <SelectValue placeholder="All modes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All modes</SelectItem>
                {uniqueModes.map((mode) => (
                  <SelectItem key={mode} value={mode}>
                    {mode}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-card-foreground">Purpose</Label>
            <Select value={filters.purpose || "all"} onValueChange={(value) => handleFilterChange("purpose", value)}>
              <SelectTrigger className="bg-background border-border text-foreground">
                <SelectValue placeholder="All purposes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All purposes</SelectItem>
                {uniquePurposes.map((purpose) => (
                  <SelectItem key={purpose} value={purpose}>
                    {purpose}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
