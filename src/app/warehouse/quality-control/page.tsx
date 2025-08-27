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
  ShieldCheck, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  Filter,
  Users,
  AlertTriangle,
  FileText,
  Star
} from "lucide-react"

const mockQCInspections = [
  {
    id: "QC-2025-0001",
    item: "Laptop Dell XPS 15",
    sku: "LAP-DELL-XPS15",
    batchNumber: "BATCH-2025-156",
    quantity: 25,
    inspectionType: "Incoming",
    inspector: "John Smith",
    priority: "High",
    status: "In Progress",
    defectsFound: 0,
    passRate: null,
    startDate: "2025-08-28",
    dueDate: "2025-08-28",
    supplier: "Dell Technologies"
  },
  {
    id: "QC-2025-0002",
    item: "iPhone 15 Pro",
    sku: "PHN-APPL-15PRO",
    batchNumber: "BATCH-2025-157",
    quantity: 50,
    inspectionType: "Random",
    inspector: "Emily Davis",
    priority: "Normal",
    status: "Passed",
    defectsFound: 1,
    passRate: 98,
    startDate: "2025-08-27",
    dueDate: "2025-08-28",
    supplier: "Apple Inc."
  },
  {
    id: "QC-2025-0003",
    item: "Office Chair Ergonomic",
    sku: "CHR-ERG-001",
    batchNumber: "BATCH-2025-155",
    quantity: 15,
    inspectionType: "Incoming",
    inspector: "Robert Chen",
    priority: "Normal",
    status: "Failed",
    defectsFound: 5,
    passRate: 67,
    startDate: "2025-08-26",
    dueDate: "2025-08-27",
    supplier: "ErgoSupply Co."
  },
  {
    id: "QC-2025-0004",
    item: "Wireless Mouse",
    sku: "MOU-WIR-001",
    batchNumber: "BATCH-2025-158",
    quantity: 100,
    inspectionType: "Periodic",
    inspector: "Sarah Wilson",
    priority: "Low",
    status: "Scheduled",
    defectsFound: 0,
    passRate: null,
    startDate: "2025-08-29",
    dueDate: "2025-08-30",
    supplier: "TechMouse Ltd."
  }
]

function getStatusBadge(status: string) {
  switch (status) {
    case "Scheduled":
      return <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" />Scheduled</Badge>
    case "In Progress":
      return <Badge variant="default" className="gap-1"><ShieldCheck className="h-3 w-3" />In Progress</Badge>
    case "Passed":
      return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" />Passed</Badge>
    case "Failed":
      return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" />Failed</Badge>
    case "On Hold":
      return <Badge variant="outline" className="gap-1"><AlertTriangle className="h-3 w-3" />On Hold</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

function getInspectionTypeBadge(type: string) {
  switch (type) {
    case "Incoming":
      return <Badge variant="default">Incoming</Badge>
    case "Random":
      return <Badge variant="secondary">Random</Badge>
    case "Periodic":
      return <Badge variant="outline">Periodic</Badge>
    case "Customer Return":
      return <Badge variant="destructive">Customer Return</Badge>
    default:
      return <Badge variant="outline">{type}</Badge>
  }
}

function getPriorityBadge(priority: string) {
  switch (priority) {
    case "High":
      return <Badge variant="destructive">High</Badge>
    case "Normal":
      return <Badge variant="default">Normal</Badge>
    case "Low":
      return <Badge variant="secondary">Low</Badge>
    default:
      return <Badge variant="outline">{priority}</Badge>
  }
}

function getQualityRating(passRate: number | null) {
  if (passRate === null) return null
  if (passRate >= 95) return <Star className="h-4 w-4 fill-green-500 text-green-500" />
  if (passRate >= 85) return <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
  return <Star className="h-4 w-4 fill-red-500 text-red-500" />
}

export default function QualityControlPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dialogOpen, setDialogOpen] = useState(false)

  const filteredInspections = mockQCInspections.filter(inspection => {
    const matchesSearch = inspection.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inspection.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inspection.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inspection.batchNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || inspection.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Quality Control</h1>
          <p className="text-muted-foreground">
            Manage quality inspections and product compliance
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Inspections</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockQCInspections.filter(i => i.status === "Scheduled" || i.status === "In Progress").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Scheduled and ongoing
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pass Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((mockQCInspections.filter(i => i.status === "Passed").length / mockQCInspections.filter(i => i.status === "Passed" || i.status === "Failed").length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Overall quality pass rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items Inspected</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockQCInspections.filter(i => i.status === "Passed" || i.status === "Failed").reduce((sum, i) => sum + i.quantity, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Total items checked
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Defects Found</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockQCInspections.reduce((sum, i) => sum + i.defectsFound, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Total defective items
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
              placeholder="Search inspections..."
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
              <SelectItem value="Passed">Passed</SelectItem>
              <SelectItem value="Failed">Failed</SelectItem>
              <SelectItem value="On Hold">On Hold</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Schedule Inspection
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Schedule Quality Inspection</DialogTitle>
              <DialogDescription>Create a new quality control inspection task.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div>
                <Label htmlFor="item">Item/SKU</Label>
                <Input id="item" placeholder="Search and select item" />
              </div>
              <div>
                <Label htmlFor="batchNumber">Batch Number</Label>
                <Input id="batchNumber" placeholder="Batch/Lot number" />
              </div>
              <div>
                <Label htmlFor="quantity">Quantity to Inspect</Label>
                <Input id="quantity" type="number" placeholder="Number of items" />
              </div>
              <div>
                <Label htmlFor="inspectionType">Inspection Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select inspection type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="incoming">Incoming Inspection</SelectItem>
                    <SelectItem value="random">Random Quality Check</SelectItem>
                    <SelectItem value="periodic">Periodic Review</SelectItem>
                    <SelectItem value="customer-return">Customer Return</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="inspector">Assign Inspector</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select inspector" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="john-smith">John Smith</SelectItem>
                    <SelectItem value="emily-davis">Emily Davis</SelectItem>
                    <SelectItem value="robert-chen">Robert Chen</SelectItem>
                    <SelectItem value="sarah-wilson">Sarah Wilson</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="priority">Priority</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="dueDate">Due Date</Label>
                <Input id="dueDate" type="date" />
              </div>
              <div>
                <Label htmlFor="notes">Special Instructions</Label>
                <Textarea id="notes" placeholder="Inspection requirements or notes" />
              </div>
              <Button type="submit">Schedule Inspection</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quality Control Table */}
      <Card>
        <CardHeader>
          <CardTitle>Quality Inspections</CardTitle>
          <CardDescription>
            Track and manage quality control inspections and compliance checks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Inspection ID</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Batch Number</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Quality</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Inspector</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInspections.map(inspection => (
                <TableRow key={inspection.id}>
                  <TableCell className="font-mono font-semibold">{inspection.id}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate">{inspection.item}</div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{inspection.sku}</TableCell>
                  <TableCell className="font-mono text-sm">{inspection.batchNumber}</TableCell>
                  <TableCell>{getInspectionTypeBadge(inspection.inspectionType)}</TableCell>
                  <TableCell className="font-semibold">{inspection.quantity}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getQualityRating(inspection.passRate)}
                      {inspection.passRate !== null ? (
                        <span className="text-sm">{inspection.passRate}%</span>
                      ) : (
                        <span className="text-sm text-muted-foreground">Pending</span>
                      )}
                    </div>
                    {inspection.defectsFound > 0 && (
                      <div className="text-xs text-red-600">{inspection.defectsFound} defects</div>
                    )}
                  </TableCell>
                  <TableCell>{getPriorityBadge(inspection.priority)}</TableCell>
                  <TableCell>{getStatusBadge(inspection.status)}</TableCell>
                  <TableCell className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {inspection.inspector}
                  </TableCell>
                  <TableCell>{inspection.dueDate}</TableCell>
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
