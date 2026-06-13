"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"
    import Image from "next/image"
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { month: "May", orders: 1800 },
  { month: "Jun", orders: 1600 },
  { month: "Jul", orders: 1400 },
  { month: "Aug", orders: 2345 },
  { month: "Sep", orders: 1900 },
  { month: "Oct", orders: 1700 },
  { month: "Nov", orders: 2100 },
  { month: "Dec", orders: 2000 },
]

export function CustomerOrders() {
  return (

<Card className="bg-card border-border h-full">
  <CardHeader className="flex flex-row items-center justify-between pb-2">
    <CardTitle className="text-base font-medium">
      Age Midpoint of Victims
    </CardTitle>

    <Button variant="ghost" size="icon" className="h-8 w-8">
      <MoreHorizontal className="w-4 h-4" />
    </Button>
  </CardHeader>

  <CardContent>
    <div className="relative w-full h-[550px]">
      <Image
        src="age_midpoint.png"
        alt="Bar Chart"
        fill
        className="object-contain"
      />
    </div>
  </CardContent>
</Card>
  )
}
