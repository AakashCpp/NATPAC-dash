"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTripContext } from "@/contexts/TripContext"
import { getMoodEmoji } from "@/utils/moodEmojis"

export function MoodByModeChart() {
  const { trips } = useTripContext()

  // Group data by mode and mood
  const moodByMode = trips.reduce(
    (acc, trip) => {
      if (!acc[trip.mode]) {
        acc[trip.mode] = { Happy: 0, Stressed: 0, Neutral: 0 }
      }
      acc[trip.mode][trip.mood as keyof (typeof acc)[string]]++
      return acc
    },
    {} as Record<string, { Happy: number; Stressed: number; Neutral: number }>,
  )

  const chartData = Object.entries(moodByMode).map(([mode, moods]) => ({
    mode,
    Happy: moods.Happy,
    Stressed: moods.Stressed,
    Neutral: moods.Neutral,
  }))

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const total = payload.reduce((sum: number, entry: any) => sum + entry.value, 0)
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="text-popover-foreground font-medium">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-popover-foreground text-sm" style={{ color: entry.color }}>
              {getMoodEmoji(entry.dataKey)} {entry.dataKey}: {entry.value} ({((entry.value / total) * 100).toFixed(1)}%)
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  const CustomLegend = (props: any) => {
    const { payload } = props
    return (
      <div className="flex justify-center gap-6 mt-4">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-1">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: entry.color }} />
            <span className="text-sm text-foreground">
              {getMoodEmoji(entry.value)} {entry.value}
            </span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Mood Distribution by Transport Mode</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="mode" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
            <Bar dataKey="Happy" stackId="a" fill="hsl(var(--chart-2))" radius={[0, 0, 0, 0]} />
            <Bar dataKey="Neutral" stackId="a" fill="hsl(var(--chart-3))" radius={[0, 0, 0, 0]} />
            <Bar dataKey="Stressed" stackId="a" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
