"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface Trip {
  tripId: string
  userId_hashed: string
  origin: { lat: number; lng: number; city: string }
  destination: { lat: number; lng: number; city: string }
  startTime: string
  endTime: string
  mode: string
  distance_km: number
  duration_mins: number
  purpose: string
  companions: number
  frequency: string
  cost_inr: number
  mood: string
  isPanicAlert: boolean
  panicLocation: { lat: number; lng: number; city: string | null } | null
}

interface TripContextType {
  trips: Trip[]
  loading: boolean
  filteredTrips: Trip[]
  filters: {
    dateRange: { start: string; end: string }
    mode: string
    purpose: string
  }
  setFilters: (filters: any) => void
}

const TripContext = createContext<TripContextType | undefined>(undefined)

export const useTripContext = () => {
  const context = useContext(TripContext)
  if (!context) {
    throw new Error("useTripContext must be used within a TripProvider")
  }
  return context
}

interface TripProviderProps {
  children: ReactNode
}

export const TripProvider: React.FC<TripProviderProps> = ({ children }) => {
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    dateRange: { start: "", end: "" },
    mode: "",
    purpose: "",
  })

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await fetch("/trips.json")
        const data = await response.json()
        setTrips(data)
      } catch (error) {
        console.error("Error fetching trips:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTrips()
  }, [])

  const filteredTrips = trips.filter((trip) => {
    const tripDate = new Date(trip.startTime).toISOString().split("T")[0]

    // Date range filter
    if (filters.dateRange.start && tripDate < filters.dateRange.start) return false
    if (filters.dateRange.end && tripDate > filters.dateRange.end) return false

    // Mode filter
    if (filters.mode && trip.mode !== filters.mode) return false

    // Purpose filter
    if (filters.purpose && trip.purpose !== filters.purpose) return false

    return true
  })

  return (
    <TripContext.Provider
      value={{
        trips,
        loading,
        filteredTrips,
        filters,
        setFilters,
      }}
    >
      {children}
    </TripContext.Provider>
  )
}
