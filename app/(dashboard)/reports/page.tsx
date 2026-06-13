"use client"

import { PageHeader } from "@/components/dashboard/page-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Download, 
  FileText, 
  Calendar, 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Clock
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"
import { Suspense } from "react"

const revenueComparisonData = [
  { month: "Jan", thisYear: 42000, lastYear: 35000 },
  { month: "Feb", thisYear: 38000, lastYear: 32000 },
  { month: "Mar", thisYear: 45000, lastYear: 38000 },
  { month: "Apr", thisYear: 52000, lastYear: 42000 },
  { month: "May", thisYear: 61000, lastYear: 48000 },
  { month: "Jun", thisYear: 58000, lastYear: 52000 },
]

const salesByCategory = [
  { name: "Electronics", value: 42, color: "#B4D4A5" },
  { name: "Footwear", value: 28, color: "#3D3D3D" },
  { name: "Accessories", value: 18, color: "#6B7280" },
  { name: "Apparel", value: 12, color: "#D1D5DB" },
]

const availableReports = [
  { 
    name: "Monthly Sales Report", 
    description: "Complete breakdown of sales by product, region, and channel",
    date: "Generated Jan 15, 2026",
    size: "2.4 MB"
  },
  { 
    name: "Customer Analytics Report", 
    description: "Customer acquisition, retention, and lifetime value metrics",
    date: "Generated Jan 14, 2026",
    size: "1.8 MB"
  },
  { 
    name: "Inventory Status Report", 
    description: "Stock levels, reorder alerts, and inventory turnover",
    date: "Generated Jan 13, 2026",
    size: "956 KB"
  },
  { 
    name: "Financial Summary Q4", 
    description: "Revenue, expenses, profit margins, and cash flow",
    date: "Generated Jan 10, 2026",
    size: "3.1 MB"
  },
]

const performanceMetrics = [
  { label: "Conversion Rate", value: "3.24%", change: "+0.5%", isPositive: true },
  { label: "Avg Order Value", value: "$127.50", change: "+$12.30", isPositive: true },
  { label: "Cart Abandonment", value: "68.2%", change: "-2.1%", isPositive: true },
  { label: "Return Rate", value: "4.8%", change: "+0.3%", isPositive: false },
]

export default function ReportsPage() {
  return (
    <>
    <Suspense fallback={<div className="p-4 text-center">Loading report...</div>}>
  <>
    {/* Header */}
    <PageHeader
      title=" "
      description=" ."
    >
      <Button
        variant="outline"
        className="flex items-center gap-2 bg-transparent text-sm"
      >
        <Calendar className="w-4 h-4" />
        Jan 2026
      </Button>

      <Button className="flex items-center gap-2 bg-foreground text-background hover:bg-foreground/90">
        <FileText className="w-4 h-4" />
        Generate Report
      </Button>
    </PageHeader>

    {/* FULL PAGE IMAGE REPORT */}
    <Card className="bg-card border border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">
          Full Analytics Report
        </CardTitle>
        <CardDescription>
          Complete visual report overview
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="w-full rounded-lg overflow-hidden bg-muted p-2">
          <img
            src="country-map.png"
            alt="Full Report"
            className="w-full h-auto object-contain rounded-lg"
          />
        </div>
      </CardContent>
    </Card>

  </>
</Suspense>
    </>
  )
}
