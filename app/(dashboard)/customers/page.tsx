"use client"

import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { PageHeader } from "@/components/dashboard/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Users, UserPlus, UserCheck, Mail } from "lucide-react"
import Loading from "./loading"

const customers = [
  { id: 1, name: "Sarah Johnson", email: "sarah.johnson@email.com", orders: 24, spent: "$4,250.00", status: "Active", joined: "Jan 2024" },
  { id: 2, name: "Michael Chen", email: "m.chen@email.com", orders: 18, spent: "$3,120.50", status: "Active", joined: "Feb 2024" },
  { id: 3, name: "Emma Wilson", email: "emma.w@email.com", orders: 32, spent: "$6,840.00", status: "VIP", joined: "Nov 2023" },
  { id: 4, name: "James Brown", email: "james.brown@email.com", orders: 8, spent: "$890.25", status: "Active", joined: "Mar 2024" },
  { id: 5, name: "Lisa Anderson", email: "lisa.a@email.com", orders: 45, spent: "$9,312.80", status: "VIP", joined: "Aug 2023" },
  { id: 6, name: "David Martinez", email: "d.martinez@email.com", orders: 12, spent: "$1,560.00", status: "Active", joined: "Dec 2023" },
  { id: 7, name: "Jennifer Lee", email: "j.lee@email.com", orders: 3, spent: "$245.00", status: "New", joined: "Apr 2024" },
  { id: 8, name: "Robert Taylor", email: "r.taylor@email.com", orders: 0, spent: "$0.00", status: "Inactive", joined: "Jan 2024" },
]

const customerSegments = [
  { name: "VIP Customers", count: 234, percentage: 5.5, color: "bg-amber-500" },
  { name: "Active Customers", count: 2845, percentage: 66.8, color: "bg-[var(--color-accent)]" },
  { name: "New Customers", count: 892, percentage: 20.9, color: "bg-blue-500" },
  { name: "Inactive Customers", count: 292, percentage: 6.8, color: "bg-gray-400" },
]

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const searchParams = useSearchParams()

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "VIP":
        return "bg-amber-100 text-amber-800"
      case "Active":
        return "bg-green-100 text-green-800"
      case "New":
        return "bg-blue-100 text-blue-800"
      case "Inactive":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
   <Suspense fallback={<Loading />}>
  <>
    {/* Header */}
    <PageHeader
      title="Customers"
      description="Manage and view your customer base."
    >
      <Button className="flex items-center gap-2 bg-foreground text-background hover:bg-foreground/90">
        <Plus className="w-4 h-4" />
        Add Customer
      </Button>
    </PageHeader>

    {/* TOP STATS (UNCHANGED) */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* your stats */}
    </div>

    {/* MAIN LAYOUT (NO GRID - STACKED) */}
    <div className="space-y-6">

      {/* BIG GRAPH */}
      <Card className="bg-card border border-border p-4">
        <h2 className="text-base font-medium mb-3">
          {/* Customer Growth Overview */}
        </h2>

        <div className="w-full rounded-lg bg-muted p-3">
          <img
            src="districts.png"
            className="w-full h-auto object-contain"
            alt="Customer Growth Graph"
          />
        </div>
      </Card>

      {/* PIE CHART */}
      <Card className="bg-card border border-border p-4">
        <h2 className="text-base font-medium mb-3">
          {/* Customer Segments */}
        </h2>

        <div className="w-full rounded-lg bg-muted p-3 flex justify-center">
          <img
            src="division-frequency.png"
            className="w-full max-w-[500px] h-auto object-contain"
            alt="Pie Chart"
          />
        </div>
      </Card>

      {/* SMALL CHARTS (STACKED ROW STYLE) */}
      <Card className="bg-card border border-border p-4">
        <h2 className="text-base font-medium mb-3"></h2>
        <img src="frequency.png" className="w-full h-auto object-contain" />
      </Card>

      <Card className="bg-card border border-border p-4">
        <h2 className="text-base font-medium mb-3"></h2>
        <img src="season.png" className="w-full h-auto object-contain" />
      </Card>

      <Card className="bg-card border border-border p-4">
        <h2 className="text-base font-medium mb-3"></h2>
        <img src="type.png" className="w-full h-auto object-contain" />
      </Card>

      {/* <Card className="bg-card border border-border p-4">
        <h2 className="text-base font-medium mb-3">District Distribution</h2>
        <img src="districts.png" className="w-full h-auto object-contain" />
      </Card> */}

      {/* BIG INSIGHT 1 */}
      <Card className="bg-card border border-border p-4">
        <h2 className="text-base font-medium mb-3">
          {/* Revenue Per Customer */}
        </h2>

        <div className="bg-muted p-3 rounded-lg">
          <img
            src="years.png"
            className="w-full h-auto object-contain"
          />
        </div>
      </Card>

      {/* BIG INSIGHT 2 */}
     

    </div>

    {/* TABLE (UNCHANGED) */}
  </>
</Suspense>
  )
}
