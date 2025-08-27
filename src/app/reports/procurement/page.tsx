"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Search, 
  Download, 
  Filter,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  DollarSign,
  Eye,
  Calendar,
  FileSpreadsheet,
  Clock,
  Star
} from "lucide-react"

const mockPurchaseReports = [
  {
    month: "August 2025",
    totalOrders: 45,
    totalValue: 285000.00,
    avgOrderValue: 6333.33,
    onTimeDelivery: 89,
    pendingOrders: 8,
    cancelledOrders: 2,
    savings: 15750.00,
    trend: "up"
  },
  {
    month: "July 2025",
    totalOrders: 52,
    totalValue: 320000.00,
    avgOrderValue: 6153.85,
    onTimeDelivery: 85,
    pendingOrders: 12,
    cancelledOrders: 3,
    savings: 18200.00,
    trend: "up"
  },
  {
    month: "June 2025",
    totalOrders: 38,
    totalValue: 195000.00,
    avgOrderValue: 5131.58,
    onTimeDelivery: 92,
    pendingOrders: 5,
    cancelledOrders: 1,
    savings: 9850.00,
    trend: "down"
  }
]

const mockSupplierReports = [
  {
    supplier: "Dell Technologies",
    totalOrders: 18,
    totalValue: 125000.00,
    avgDeliveryTime: 3.2,
    onTimeRate: 94,
    qualityRating: 4.8,
    defectRate: 1.2,
    paymentTerms: "Net 30",
    status: "Preferred",
    lastOrder: "2025-08-26"
  },
  {
    supplier: "Apple Inc.",
    totalOrders: 12,
    totalValue: 98000.00,
    avgDeliveryTime: 2.8,
    onTimeRate: 96,
    qualityRating: 4.9,
    defectRate: 0.8,
    paymentTerms: "Net 15",
    status: "Preferred",
    lastOrder: "2025-08-25"
  },
  {
    supplier: "ErgoSupply Co.",
    totalOrders: 8,
    totalValue: 35000.00,
    avgDeliveryTime: 5.1,
    onTimeRate: 78,
    qualityRating: 4.2,
    defectRate: 3.5,
    paymentTerms: "Net 45",
    status: "Active",
    lastOrder: "2025-08-27"
  },
  {
    supplier: "TechMouse Ltd.",
    totalOrders: 15,
    totalValue: 28000.00,
    avgDeliveryTime: 4.2,
    onTimeRate: 88,
    qualityRating: 4.5,
    defectRate: 2.1,
    paymentTerms: "Net 30",
    status: "Active",
    lastOrder: "2025-08-24"
  }
]

function getTrendIcon(trend: string) {
  switch (trend) {
    case "up":
      return <TrendingUp className="h-4 w-4 text-green-500" />
    case "down":
      return <TrendingDown className="h-4 w-4 text-red-500" />
    default:
      return <div className="h-4 w-4" />
  }
}

function getSupplierStatusBadge(status: string) {
  switch (status) {
    case "Preferred":
      return <Badge variant="secondary" className="gap-1"><Star className="h-3 w-3" />Preferred</Badge>
    case "Active":
      return <Badge variant="default">Active</Badge>
    case "Under Review":
      return <Badge variant="outline">Under Review</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

function getPerformanceBadge(rate: number) {
  if (rate >= 95) {
    return <Badge variant="secondary">Excellent</Badge>
  } else if (rate >= 85) {
    return <Badge variant="default">Good</Badge>
  } else if (rate >= 70) {
    return <Badge variant="outline">Average</Badge>
  } else {
    return <Badge variant="destructive">Poor</Badge>
  }
}

function getQualityStars(rating: number) {
  const stars = []
  const fullStars = Math.floor(rating)
  
  for (let i = 0; i < fullStars; i++) {
    stars.push(<Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />)
  }
  
  if (rating % 1 !== 0 && fullStars < 5) {
    stars.push(<Star key="half" className="h-3 w-3 fill-yellow-200 text-yellow-400" />)
  }
  
  while (stars.length < 5) {
    stars.push(<Star key={`empty-${stars.length}`} className="h-3 w-3 text-gray-300" />)
  }
  
  return <div className="flex gap-1">{stars}</div>
}

export default function ProcurementReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [reportFilter, setReportFilter] = useState("all")
  const [dateRange, setDateRange] = useState("90days")

  const filteredSuppliers = mockSupplierReports.filter(supplier => {
    const matchesSearch = supplier.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  const totalPurchaseValue = mockPurchaseReports.reduce((sum, r) => sum + r.totalValue, 0)
  const totalOrders = mockPurchaseReports.reduce((sum, r) => sum + r.totalOrders, 0)
  const totalSavings = mockPurchaseReports.reduce((sum, r) => sum + r.savings, 0)
  const avgOnTimeDelivery = Math.round(mockPurchaseReports.reduce((sum, r) => sum + r.onTimeDelivery, 0) / mockPurchaseReports.length)

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Procurement Reports</h1>
          <p className="text-muted-foreground">
            Purchase analytics, supplier performance, and procurement insights
          </p>
        </div>
      </div>

      {/* Overview Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Purchase Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalPurchaseValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Last 3 months
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground">
              Purchase orders placed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cost Savings</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalSavings.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Negotiated savings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On-Time Delivery</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgOnTimeDelivery}%</div>
            <p className="text-xs text-muted-foreground">
              Average across suppliers
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Report Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search suppliers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-full sm:w-40">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Date Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="90days">Last 90 Days</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Select value={reportFilter} onValueChange={setReportFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Report Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Reports</SelectItem>
              <SelectItem value="purchase">Purchase Analysis</SelectItem>
              <SelectItem value="supplier">Supplier Performance</SelectItem>
              <SelectItem value="savings">Cost Savings</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Purchase Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Purchase Analysis by Month</CardTitle>
          <CardDescription>
            Monthly purchasing trends, order volumes, and performance metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Period</TableHead>
                <TableHead>Total Orders</TableHead>
                <TableHead>Total Value</TableHead>
                <TableHead>Avg Order Value</TableHead>
                <TableHead>On-Time Delivery</TableHead>
                <TableHead>Pending Orders</TableHead>
                <TableHead>Cost Savings</TableHead>
                <TableHead>Trend</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPurchaseReports.map(report => (
                <TableRow key={report.month}>
                  <TableCell className="font-semibold">{report.month}</TableCell>
                  <TableCell>{report.totalOrders}</TableCell>
                  <TableCell className="font-semibold">${report.totalValue.toLocaleString()}</TableCell>
                  <TableCell>${report.avgOrderValue.toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span>{report.onTimeDelivery}%</span>
                      {getPerformanceBadge(report.onTimeDelivery)}
                    </div>
                  </TableCell>
                  <TableCell>
                    {report.pendingOrders > 0 ? (
                      <Badge variant="outline">{report.pendingOrders} pending</Badge>
                    ) : (
                      <span className="text-muted-foreground">None</span>
                    )}
                  </TableCell>
                  <TableCell className="font-semibold text-green-600">${report.savings.toLocaleString()}</TableCell>
                  <TableCell>{getTrendIcon(report.trend)}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Supplier Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Supplier Performance Analysis</CardTitle>
          <CardDescription>
            Supplier ratings, delivery performance, and quality metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Supplier</TableHead>
                <TableHead>Orders</TableHead>
                <TableHead>Total Value</TableHead>
                <TableHead>Delivery Time</TableHead>
                <TableHead>On-Time Rate</TableHead>
                <TableHead>Quality Rating</TableHead>
                <TableHead>Defect Rate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Order</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSuppliers.map(supplier => (
                <TableRow key={supplier.supplier}>
                  <TableCell className="font-semibold">{supplier.supplier}</TableCell>
                  <TableCell>{supplier.totalOrders}</TableCell>
                  <TableCell className="font-semibold">${supplier.totalValue.toLocaleString()}</TableCell>
                  <TableCell>{supplier.avgDeliveryTime} days</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span>{supplier.onTimeRate}%</span>
                      {getPerformanceBadge(supplier.onTimeRate)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getQualityStars(supplier.qualityRating)}
                      <span className="text-sm">{supplier.qualityRating}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={supplier.defectRate <= 2 ? "text-green-600" : "text-red-600"}>
                      {supplier.defectRate}%
                    </span>
                  </TableCell>
                  <TableCell>{getSupplierStatusBadge(supplier.status)}</TableCell>
                  <TableCell>{supplier.lastOrder}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
