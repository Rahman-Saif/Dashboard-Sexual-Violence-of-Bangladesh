"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export function ProfitChart() {
  return (
    <Card className="bg-card border-border overflow-hidden">
      <CardContent className="p-0">
        <div className="relative w-full h-[400px]">
          <Image
            src="analytics_per_year.png" // public folder এ image রাখবে
            alt="Dashboard Preview"
            fill
            className="object-cover"
            priority
          />
        </div>
      </CardContent>
    </Card>
  )
}