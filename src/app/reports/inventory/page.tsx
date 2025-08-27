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
  BarChart3,
  TrendingUp,
  TrendingDown,
  Package,
  DollarSign,
  AlertTriangle,
  Eye,
  Calendar,
  FileSpreadsheet
} from "lucide-react"

const mockInventoryReports = [
  {
    category: "Electronics",
    totalItems: 450,
    totalValue: 675000.00,
    lowStockItems: 23,
    outOfStockItems: 5,
    avgTurnover: 6.2,
    slowMovingItems: 12,
    fastMovingItems: 89,
    trend: "up"
  },
  {
    category: "Furniture",
    totalItems: 120,
    totalValue: 180000.00,
    lowStockItems: 8,
    outOfStockItems: 2,
    avgTurnover: 3.4,
    slowMovingItems: 25,
    fastMovingItems: 15,
    trend: "down"
  },
  {
    category: "Office Supplies",
    totalItems: 280,
    totalValue: 45000.00,
    lowStockItems: 15,
    outOfStockItems: 3,
    avgTurnover: 12.1,
    slowMovingItems: 8,
    fastMovingItems: 95,
    trend: "up"
  },
  {
    category: "IT Equipment",
    totalItems: 95,
    totalValue: 285000.00,
    lowStockItems: 12,
    outOfStockItems: 1,
    avgTurnover: 4.8,
    slowMovingItems: 18,
    fastMovingItems: 25,
    trend: "stable"
  }
]

const mockValuationData = [
  {
    warehouse: "Main Warehouse",
    totalValue: 850000.00,
    items: 645,
    avgValue: 1317.83,
    highValueItems: 125,
    costMethod: "FIFO",
    lastUpdated: "2025-08-28"
  },
  {
    warehouse: "Distribution Center",
    totalValue: 420000.00,
    items: 380,
    avgValue: 1105.26,
    highValueItems: 65,
    costMethod: "FIFO",
    lastUpdated: "2025-08-28"
  },
  {
    warehouse: "Retail Store A",
    totalValue: 125000.00,
    items: 250,
    avgValue: 500.00,
    highValueItems: 15,
    costMethod: "FIFO",
    lastUpdated: "2025-08-28"
  }
]

function getTrendIcon(trend: string) {
  switch (trend) {
    case "up":
      return <TrendingUp className="h-4 w-4 text-green-500" />
    case "down":
      return <TrendingDown className="h-4 w-4 text-red-500" />
    default:
      return <BarChart3 className="h-4 w-4 text-gray-500" />
  }
}

function getTurnoverBadge(turnover: number) {
  if (turnover >= 10) {
    return <Badge variant="secondary">High Turnover</Badge>
  } else if (turnover >= 5) {
    return <Badge variant="default">Normal Turnover</Badge>
  } else {
    return <Badge variant="destructive">Low Turnover</Badge>
  }
}

export default function InventoryReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [reportFilter, setReportFilter] = useState("all")
  const [dateRange, setDateRange] = useState("30days")

  const filteredReports = mockInventoryReports.filter(report => {
    const matchesSearch = report.category.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  const totalInventoryValue = mockValuationData.reduce((sum, w) => sum + w.totalValue, 0)
  const totalItems = mockValuationData.reduce((sum, w) => sum + w.items, 0)
  const totalLowStock = mockInventoryReports.reduce((sum, r) => sum + r.lowStockItems, 0)
  const totalOutOfStock = mockInventoryReports.reduce((sum, r) => sum + r.outOfStockItems, 0)

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory Reports</h1>
          <p className="text-muted-foreground">
            Stock levels, valuation reports, and inventory analytics
          </p>
        </div>
      </div>

      {/* Overview Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Inventory Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalInventoryValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Across all warehouses
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalItems.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Unique SKUs in stock
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLowStock}</div>
            <p className="text-xs text-muted-foreground">
              Below reorder point
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOutOfStock}</div>
            <p className="text-xs text-muted-foreground">
              Requiring immediate attention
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
              placeholder="Search categories..."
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
              <SelectItem value="7days">Last 7 Days</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="90days">Last 90 Days</SelectItem>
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
              <SelectItem value="stock">Stock Levels</SelectItem>
              <SelectItem value="valuation">Valuation</SelectItem>
              <SelectItem value="turnover">Turnover</SelectItem>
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

      {/* Category Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory Analysis by Category</CardTitle>
          <CardDescription>
            Stock levels, turnover rates, and performance metrics by product category
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>Total Items</TableHead>
                <TableHead>Total Value</TableHead>
                <TableHead>Low Stock</TableHead>
                <TableHead>Out of Stock</TableHead>
                <TableHead>Avg Turnover</TableHead>
                <TableHead>Fast Moving</TableHead>
                <TableHead>Slow Moving</TableHead>
                <TableHead>Trend</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map(report => (
                <TableRow key={report.category}>
                  <TableCell className="font-semibold">{report.category}</TableCell>
                  <TableCell>{report.totalItems.toLocaleString()}</TableCell>
                  <TableCell className="font-semibold">${report.totalValue.toLocaleString()}</TableCell>
                  <TableCell>
                    {report.lowStockItems > 0 ? (
                      <Badge variant="destructive">{report.lowStockItems}</Badge>
                    ) : (
                      <span className="text-muted-foreground">0</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {report.outOfStockItems > 0 ? (
                      <Badge variant="destructive">{report.outOfStockItems}</Badge>
                    ) : (
                      <span className="text-muted-foreground">0</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span>{report.avgTurnover}x</span>
                      {getTurnoverBadge(report.avgTurnover)}
                    </div>
                  </TableCell>
                  <TableCell className="text-green-600 font-semibold">{report.fastMovingItems}</TableCell>
                  <TableCell className="text-orange-600 font-semibold">{report.slowMovingItems}</TableCell>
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

      {/* Warehouse Valuation */}
      <Card>
        <CardHeader>
          <CardTitle>Warehouse Inventory Valuation</CardTitle>
          <CardDescription>
            Current inventory values and cost basis by warehouse location
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Warehouse</TableHead>
                <TableHead>Total Value</TableHead>
                <TableHead>Items Count</TableHead>
                <TableHead>Average Value</TableHead>
                <TableHead>High Value Items</TableHead>
                <TableHead>Cost Method</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockValuationData.map(warehouse => (
                <TableRow key={warehouse.warehouse}>
                  <TableCell className="font-semibold">{warehouse.warehouse}</TableCell>
                  <TableCell className="font-semibold text-lg">${warehouse.totalValue.toLocaleString()}</TableCell>
                  <TableCell>{warehouse.items.toLocaleString()}</TableCell>
                  <TableCell>${warehouse.avgValue.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{warehouse.highValueItems} items</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{warehouse.costMethod}</Badge>
                  </TableCell>
                  <TableCell>{warehouse.lastUpdated}</TableCell>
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
