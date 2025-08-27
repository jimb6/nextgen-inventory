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
import { Progress } from "@/components/ui/progress"
import { 
  Search, 
  Download, 
  Filter,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Eye,
  Calendar,
  FileSpreadsheet,
  Target,
  Activity,
  Zap,
  AlertTriangle
} from "lucide-react"

const mockKPIData = [
  {
    category: "Inventory Management",
    kpis: [
      {
        name: "Inventory Turnover Ratio",
        current: 6.2,
        target: 8.0,
        previous: 5.8,
        unit: "x/year",
        trend: "up",
        status: "improving"
      },
      {
        name: "Stock Accuracy",
        current: 94.5,
        target: 98.0,
        previous: 93.2,
        unit: "%",
        trend: "up",
        status: "below_target"
      },
      {
        name: "Carrying Cost Ratio",
        current: 18.2,
        target: 15.0,
        previous: 19.1,
        unit: "%",
        trend: "up",
        status: "above_target"
      }
    ]
  },
  {
    category: "Procurement",
    kpis: [
      {
        name: "Purchase Order Cycle Time",
        current: 3.2,
        target: 2.5,
        previous: 3.8,
        unit: "days",
        trend: "up",
        status: "improving"
      },
      {
        name: "Supplier On-Time Delivery",
        current: 89.3,
        target: 95.0,
        previous: 87.1,
        unit: "%",
        trend: "up",
        status: "below_target"
      },
      {
        name: "Cost Savings Achievement",
        current: 12.5,
        target: 10.0,
        previous: 11.2,
        unit: "%",
        trend: "up",
        status: "exceeding"
      }
    ]
  },
  {
    category: "Warehouse Operations",
    kpis: [
      {
        name: "Order Fulfillment Rate",
        current: 96.8,
        target: 98.5,
        previous: 95.9,
        unit: "%",
        trend: "up",
        status: "below_target"
      },
      {
        name: "Picking Accuracy",
        current: 99.1,
        target: 99.5,
        previous: 98.8,
        unit: "%",
        trend: "up",
        status: "improving"
      },
      {
        name: "Warehouse Utilization",
        current: 78.3,
        target: 85.0,
        previous: 76.1,
        unit: "%",
        trend: "up",
        status: "below_target"
      }
    ]
  },
  {
    category: "Quality & Returns",
    kpis: [
      {
        name: "Quality Pass Rate",
        current: 97.2,
        target: 98.0,
        previous: 96.8,
        unit: "%",
        trend: "up",
        status: "improving"
      },
      {
        name: "Return Rate",
        current: 2.1,
        target: 1.5,
        previous: 2.4,
        unit: "%",
        trend: "up",
        status: "above_target"
      },
      {
        name: "Customer Satisfaction",
        current: 4.6,
        target: 4.8,
        previous: 4.4,
        unit: "/5.0",
        trend: "up",
        status: "improving"
      }
    ]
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

function getStatusBadge(status: string) {
  switch (status) {
    case "exceeding":
      return <Badge variant="secondary" className="gap-1"><Target className="h-3 w-3" />Exceeding</Badge>
    case "on_target":
      return <Badge variant="secondary" className="gap-1"><Target className="h-3 w-3" />On Target</Badge>
    case "improving":
      return <Badge variant="default" className="gap-1"><TrendingUp className="h-3 w-3" />Improving</Badge>
    case "below_target":
      return <Badge variant="outline" className="gap-1"><Activity className="h-3 w-3" />Below Target</Badge>
    case "above_target":
      return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" />Above Target</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

function calculateProgress(current: number, target: number, isReverse: boolean = false): number {
  if (isReverse) {
    // For KPIs where lower is better (like return rate, carrying cost)
    return Math.max(0, Math.min(100, ((target / current) * 100)))
  } else {
    // For KPIs where higher is better
    return Math.max(0, Math.min(100, (current / target) * 100))
  }
}

function isReverseKPI(name: string): boolean {
  const reverseKPIs = ["Carrying Cost Ratio", "Purchase Order Cycle Time", "Return Rate"]
  return reverseKPIs.includes(name)
}

export default function PerformanceKPIsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [dateRange, setDateRange] = useState("30days")

  const filteredKPIs = mockKPIData.filter(category => {
    if (categoryFilter === "all") return true
    return category.category === categoryFilter
  }).map(category => ({
    ...category,
    kpis: category.kpis.filter(kpi => 
      kpi.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.kpis.length > 0)

  // Calculate overall performance metrics
  const allKPIs = mockKPIData.flatMap(cat => cat.kpis)
  const exceedingCount = allKPIs.filter(kpi => kpi.status === "exceeding").length
  const onTargetCount = allKPIs.filter(kpi => kpi.status === "on_target").length
  const improvingCount = allKPIs.filter(kpi => kpi.status === "improving").length
  const belowTargetCount = allKPIs.filter(kpi => kpi.status === "below_target" || kpi.status === "above_target").length

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Performance KPIs</h1>
          <p className="text-muted-foreground">
            Operational metrics, performance indicators, and business intelligence
          </p>
        </div>
      </div>

      {/* Overview Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Exceeding Target</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{exceedingCount}</div>
            <p className="text-xs text-muted-foreground">
              KPIs above target
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Improving</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{improvingCount}</div>
            <p className="text-xs text-muted-foreground">
              Positive trend
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Below Target</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{belowTargetCount}</div>
            <p className="text-xs text-muted-foreground">
              Need attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Performance</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(((exceedingCount + onTargetCount + improvingCount) / allKPIs.length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Performance score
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
              placeholder="Search KPIs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-full sm:w-40">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 Days</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="90days">Last 90 Days</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Inventory Management">Inventory</SelectItem>
              <SelectItem value="Procurement">Procurement</SelectItem>
              <SelectItem value="Warehouse Operations">Warehouse</SelectItem>
              <SelectItem value="Quality & Returns">Quality</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            Export Dashboard
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* KPI Categories */}
      {filteredKPIs.map(category => (
        <Card key={category.category}>
          <CardHeader>
            <CardTitle>{category.category} KPIs</CardTitle>
            <CardDescription>
              Performance indicators and operational metrics for {category.category.toLowerCase()}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>KPI Name</TableHead>
                  <TableHead>Current Value</TableHead>
                  <TableHead>Target</TableHead>
                  <TableHead>Previous Period</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Trend</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {category.kpis.map(kpi => {
                  const isReverse = isReverseKPI(kpi.name)
                  const progress = calculateProgress(kpi.current, kpi.target, isReverse)
                  
                  return (
                    <TableRow key={kpi.name}>
                      <TableCell className="font-semibold">{kpi.name}</TableCell>
                      <TableCell className="font-bold text-lg">
                        {kpi.current}
                        <span className="text-sm text-muted-foreground ml-1">{kpi.unit}</span>
                      </TableCell>
                      <TableCell>
                        {kpi.target}
                        <span className="text-sm text-muted-foreground ml-1">{kpi.unit}</span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {kpi.previous}
                        <span className="text-sm ml-1">{kpi.unit}</span>
                      </TableCell>
                      <TableCell className="w-32">
                        <div className="space-y-1">
                          <Progress value={progress} className="h-2" />
                          <div className="text-xs text-center">{Math.round(progress)}%</div>
                        </div>
                      </TableCell>
                      <TableCell>{getTrendIcon(kpi.trend)}</TableCell>
                      <TableCell>{getStatusBadge(kpi.status)}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
