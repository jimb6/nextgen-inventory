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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Search, 
  Plus, 
  ClipboardList, 
  Clock, 
  CheckCircle,
  Eye,
  Filter,
  Users,
  Target,
  AlertTriangle,
  TrendingUp
} from "lucide-react"

const mockCycleCounts = [
  {
    id: "CC-2025-0001",
    countName: "Electronics Q1 Count",
    warehouse: "Main Warehouse",
    category: "Electronics",
    totalItems: 450,
    countedItems: 320,
    variance: 8,
    status: "In Progress",
    assignedTo: "Team Alpha",
    startDate: "2025-08-25",
    dueDate: "2025-08-30",
    completionRate: 71
  },
  {
    id: "CC-2025-0002",
    countName: "Furniture Monthly Count",
    warehouse: "Distribution Center",
    category: "Furniture",
    totalItems: 120,
    countedItems: 120,
    variance: 3,
    status: "Completed",
    assignedTo: "John Smith",
    startDate: "2025-08-20",
    dueDate: "2025-08-25",
    completionRate: 100
  },
  {
    id: "CC-2025-0003",
    countName: "Fast Moving Items",
    warehouse: "Retail Store A",
    category: "All Categories",
    totalItems: 280,
    countedItems: 0,
    variance: 0,
    status: "Scheduled",
    assignedTo: "Emily Davis",
    startDate: "2025-09-01",
    dueDate: "2025-09-05",
    completionRate: 0
  },
  {
    id: "CC-2025-0004",
    countName: "High Value Items Audit",
    warehouse: "Main Warehouse",
    category: "High Value",
    totalItems: 85,
    countedItems: 85,
    variance: 12,
    status: "Under Review",
    assignedTo: "Robert Chen",
    startDate: "2025-08-22",
    dueDate: "2025-08-27",
    completionRate: 100
  }
]

function getStatusBadge(status: string) {
  switch (status) {
    case "Scheduled":
      return <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" />Scheduled</Badge>
    case "In Progress":
      return <Badge variant="default" className="gap-1"><Target className="h-3 w-3" />In Progress</Badge>
    case "Completed":
      return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" />Completed</Badge>
    case "Under Review":
      return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" />Under Review</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

function getVarianceBadge(variance: number) {
  if (variance === 0) {
    return <Badge variant="secondary">No Variance</Badge>
  } else if (variance <= 5) {
    return <Badge variant="default">{variance} items</Badge>
  } else {
    return <Badge variant="destructive">{variance} items</Badge>
  }
}

export default function CycleCountsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dialogOpen, setDialogOpen] = useState(false)

  const filteredCounts = mockCycleCounts.filter(count => {
    const matchesSearch = count.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         count.countName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         count.warehouse.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         count.assignedTo.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || count.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cycle Counts</h1>
          <p className="text-muted-foreground">
            Schedule and manage inventory counting cycles
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Counts</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockCycleCounts.filter(c => c.status === "In Progress" || c.status === "Scheduled").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently scheduled/ongoing
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(mockCycleCounts.reduce((sum, c) => sum + c.completionRate, 0) / mockCycleCounts.length)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Average completion
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items to Count</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockCycleCounts.reduce((sum, c) => sum + (c.totalItems - c.countedItems), 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Remaining items
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Variance</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockCycleCounts.filter(c => c.variance > 5).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Counts with {'>'}5 items variance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Actions and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search counts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Scheduled">Scheduled</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Under Review">Under Review</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Schedule Count
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Schedule Cycle Count</DialogTitle>
              <DialogDescription>Create a new inventory cycle count schedule.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div>
                <Label htmlFor="countName">Count Name</Label>
                <Input id="countName" placeholder="e.g., Electronics Q2 Count" />
              </div>
              <div>
                <Label htmlFor="warehouse">Warehouse</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select warehouse" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="main">Main Warehouse</SelectItem>
                    <SelectItem value="dist">Distribution Center</SelectItem>
                    <SelectItem value="retail-a">Retail Store A</SelectItem>
                    <SelectItem value="retail-b">Retail Store B</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="category">Category/Filter</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="furniture">Furniture</SelectItem>
                    <SelectItem value="high-value">High Value Items</SelectItem>
                    <SelectItem value="fast-moving">Fast Moving Items</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="assignedTo">Assign To</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select user/team" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="team-alpha">Team Alpha</SelectItem>
                    <SelectItem value="john-smith">John Smith</SelectItem>
                    <SelectItem value="emily-davis">Emily Davis</SelectItem>
                    <SelectItem value="robert-chen">Robert Chen</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="startDate">Start Date</Label>
                <Input id="startDate" type="date" />
              </div>
              <div>
                <Label htmlFor="dueDate">Due Date</Label>
                <Input id="dueDate" type="date" />
              </div>
              <div>
                <Label htmlFor="instructions">Instructions</Label>
                <Textarea id="instructions" placeholder="Special counting instructions" />
              </div>
              <Button type="submit">Schedule Count</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Cycle Counts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Cycle Count Schedule</CardTitle>
          <CardDescription>
            View and manage all scheduled and ongoing inventory counts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Count ID</TableHead>
                <TableHead>Count Name</TableHead>
                <TableHead>Warehouse</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Variance</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCounts.map(count => (
                <TableRow key={count.id}>
                  <TableCell className="font-mono font-semibold">{count.id}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate">{count.countName}</div>
                  </TableCell>
                  <TableCell>{count.warehouse}</TableCell>
                  <TableCell>{count.category}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-secondary rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${count.completionRate}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{count.completionRate}%</span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {count.countedItems}/{count.totalItems} items
                    </div>
                  </TableCell>
                  <TableCell>{getVarianceBadge(count.variance)}</TableCell>
                  <TableCell>{getStatusBadge(count.status)}</TableCell>
                  <TableCell className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {count.assignedTo}
                  </TableCell>
                  <TableCell>{count.dueDate}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                    </div>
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
