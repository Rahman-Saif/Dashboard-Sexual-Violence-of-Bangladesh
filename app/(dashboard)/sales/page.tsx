"use client"

import { PageHeader } from "@/components/dashboard/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Download, TrendingUp, DollarSign, ShoppingBag, CreditCard } from "lucide-react"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Line, LineChart } from "recharts"
import Image from "next/image"

const salesData = [
  { month: "Jan", sales: 32000, revenue: 42000 },
  { month: "Feb", sales: 28000, revenue: 38000 },
  { month: "Mar", sales: 45000, revenue: 55000 },
  { month: "Apr", sales: 52000, revenue: 62000 },
  { month: "May", sales: 73940, revenue: 87373 },
  { month: "Jun", sales: 58000, revenue: 68000 },
  { month: "Jul", sales: 42000, revenue: 52000 },
  { month: "Aug", sales: 48000, revenue: 58000 },
  { month: "Sep", sales: 55000, revenue: 65000 },
  { month: "Oct", sales: 62000, revenue: 72000 },
  { month: "Nov", sales: 68000, revenue: 78000 },
  { month: "Dec", sales: 75000, revenue: 85000 },
]

const topProducts = [
  { name: "Adidas Ultraboost 22", category: "Running Shoes", price: "$180", sales: 1243, image: "/adidas-ultraboost-running-shoe.jpg" },
  { name: "Samsung Galaxy Watch 6", category: "Smartwatch", price: "$299", sales: 892, image: "/samsung-galaxy-watch-smartwatch.jpg" },
  { name: "Sony WH-1000XM5", category: "Noise-Canceling Headphones", price: "$399", sales: 756, image: "/sony-wh1000xm5-headphones.jpg" },
  { name: "Apple AirPods Pro", category: "Wireless Earbuds", price: "$249", sales: 634, image: "/apple-airpods-pro-earbuds.jpg" },
]

const salesByChannel = [
  { channel: "Direct Website", sales: 45200, percentage: 38 },
  { channel: "Amazon", sales: 35800, percentage: 30 },
  { channel: "Shopify", sales: 24500, percentage: 20 },
  { channel: "Retail Partners", sales: 14500, percentage: 12 },
]

export default function SalesPage() {
  return (
    <>
     <>
  {/* Header */}
  <PageHeader
    title=""
    description=""
  >
    <Button
      variant="outline"
      className="flex items-center gap-2 bg-transparent text-sm"
    >
      <Calendar className="w-4 h-4" />
      This Year
    </Button>

    <Button
      variant="outline"
      className="flex items-center gap-2 bg-transparent"
    >
      <Download className="w-4 h-4" />
      Export
    </Button>
  </PageHeader>

  {/* TOP SUMMARY GRID (3 BIG STATS IMAGES OR CARDS) */}
  {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

    <Card className="bg-card border border-border p-4">
      <img src="/charts/summary-1.png" className="w-full h-40 object-contain" />
    </Card>

    <Card className="bg-card border border-border p-4">
      <img src="/charts/summary-2.png" className="w-full h-40 object-contain" />
    </Card>

    <Card className="bg-card border border-border p-4">
      <img src="/charts/summary-3.png" className="w-full h-40 object-contain" />
    </Card>

  </div> */}

  {/* MAIN ANALYTICS GRID (BIG CHART + SIDE CHARTS) */}
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">

    {/* Main Big Chart */}
    <Card className="lg:col-span-2 bg-card border border-border p-4">
      <h2 className="text-base font-medium mb-3">
        Incident  Overview
      </h2>

      <img
        src="incident.png"
        className="w-full h-[520px] object-contain"
      />
    </Card>

    {/* Side Chart */}
    <Card className="bg-card border border-border p-4">
      <h2 className="text-base font-medium mb-3">
        Monthly  
      </h2>
      <div className="w-full h-64 overflow-hidden rounded-lg">
      <img src="monthly.png" className="w-full h-full object-cover" />
      </div>


    
    </Card>

  </div>

  {/* MIDDLE GRID (4 SMALL CHARTS) */}
  {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

    <Card className="p-3 bg-card border border-border">
      <img src="/charts/m1.png" className="h-40 w-full object-contain" />
    </Card>

    <Card className="p-3 bg-card border border-border">
      <img src="/charts/m2.png" className="h-40 w-full object-contain" />
    </Card>

    <Card className="p-3 bg-card border border-border">
      <img src="/charts/m3.png" className="h-40 w-full object-contain" />
    </Card>

    <Card className="p-3 bg-card border border-border">
      <img src="/charts/m4.png" className="h-40 w-full object-contain" />
    </Card>

  </div> */}

  {/* BOTTOM LARGE INSIGHT CHART */}
  <div className="grid grid-cols-1 gap-4 mb-6">

    <Card className="bg-card border border-border p-5">
      <h2 className="text-base font-medium mb-4">
      </h2>

      <img
        src="type.png"
        className="w-full h-[600px] object-contain"
      />
    </Card>

  </div>

  {/* OPTIONAL FINAL ROW (2 WIDE CHARTS) */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

<Card className="bg-card border border-border p-4">
  <h2 className="text-base font-medium mb-3"></h2>

  <div className="w-full h-64 overflow-hidden rounded-lg">
    <img
      src="/years.png"
      className="w-full h-full object-cover"
    />
  </div>
</Card>

    <Card className="bg-card border border-border p-4">
      <h2 className="text-base font-medium mb-3"></h2>
      <div className="w-full h-64 overflow-hidden rounded-lg">
      <img src="frequency.png" className="w-full h-full object-cover" />
      </div>
    </Card>

  </div>
</>
    </>
  )
}
