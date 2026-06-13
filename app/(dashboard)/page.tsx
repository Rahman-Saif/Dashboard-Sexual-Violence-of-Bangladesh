import { MetricCard } from "@/components/dashboard/metric-card"
import { PageHeader } from "@/components/dashboard/page-header"
import { ProfitChart } from "@/components/dashboard/profit-chart"
import { CustomerOrders } from "@/components/dashboard/customer-orders"
import { TopProducts } from "@/components/dashboard/top-products"
import { SalesMap } from "@/components/dashboard/sales-map"
import { Button } from "@/components/ui/button"
import { Calendar, Upload, DollarSign, ShoppingCart, Users, RotateCcw } from "lucide-react"

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title=""
        description="An overview of Sexual Violence  analytics of Bangladesh "
      >
        <Button variant="outline" className="flex items-center gap-2 bg-transparent text-sm">
          <Calendar className="w-4 h-4" />
          This Week
        </Button>
        <Button variant="outline" className="flex items-center gap-2 bg-transparent">
          <Upload className="w-4 h-4" />
          Export Report
        </Button>
      </PageHeader>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MetricCard title="Most Affected Districts"  />
        <MetricCard title="Violence Types"  />
        <MetricCard title="Victim Types"  />
        <MetricCard title="Geography Distribution" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2">
          <ProfitChart />
        </div>
        <div>
          <TopProducts />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="h-full">
          <CustomerOrders />
        </div>
        <div className="lg:col-span-2 h-full">
          <SalesMap />
        </div>
      </div>
    </>
  )
}
