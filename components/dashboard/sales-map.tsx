"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const countryData = [
  { country: "United States", value: 1245680, color: "#3b82f6" },
  { country: "Brazil", value: 684320, color: "#22c55e" },
  { country: "Finland", value: 312450, color: "#8b5cf6" },
  { country: "Bangladesh", value: 158970, color: "#f97316" },
]

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: typeof countryData[0] }> }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-card px-3 py-2 rounded-lg shadow-lg text-xs font-medium border border-border">
        <p className="font-semibold">{data.country}</p>
        <p style={{ color: data.color }}>${data.value.toLocaleString()}</p>
      </div>
    )
  }
  return null
}

export function SalesMap() {
  const total = countryData.reduce((sum, item) => sum + item.value, 0)

  return (
    <Card className="bg-card border-border h-full">
 

  <CardContent>
    <img
      src="temperature.png"
      alt="Pie Chart"
      className="w-full h-[560px] object-contain"
    />
  </CardContent>
</Card>
  )
}
