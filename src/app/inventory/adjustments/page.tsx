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
  Settings, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  Filter,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Package
} from "lucide-react"

const mockAdjustments = [
  {
    id: "ADJ-2025-0001",
    item: "Laptop Dell XPS 15",
    sku: "LAP-DELL-XPS15",
    warehouse: "Main Warehouse",
    adjustmentType: "Increase",
    quantity: 5,
    reason: "Stock count correction",
    status: "Approved",
    adjustedBy: "John Smith",
    adjustmentDate: "2025-08-28",
    reference: "CC-2025-001"
  },
  {
    id: "ADJ-2025-0002",
    item: "iPhone 15 Pro",
    sku: "PHN-APPL-15PRO",
    warehouse: "Distribution Center",
    adjustmentType: "Decrease",
    quantity: -3,
    reason: "Damaged units",
    status: "Pending",
    adjustedBy: "Emily Davis",
    adjustmentDate: "2025-08-27",
    reference: "DMG-2025-005"
  },
  {
    id: "ADJ-2025-0003",
    item: "Office Chair Ergonomic",
    sku: "CHR-ERG-001",
    warehouse: "Retail Store A",
    adjustmentType: "Increase",
    quantity: 10,
    reason: "New purchase not recorded",
    status: "Approved",
    adjustedBy: "Robert Chen",
    adjustmentDate: "2025-08-26",
    reference: "PUR-2025-123"
  },
  {
    id: "ADJ-2025-0004",
    item: "Wireless Mouse",
    sku: "MOU-WIR-001",
    warehouse: "Main Warehouse",
    adjustmentType: "Decrease",
    quantity: -2,
    reason: "Theft/Loss",
    status: "Under Review",
    adjustedBy: "Sarah Wilson",
    adjustmentDate: "2025-08-25",
    reference: "LOSS-2025-008"
  }
]

function getStatusBadge(status: string) {
  switch (status) {
    case "Pending":
      return <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" />Pending</Badge>
    case "Approved":
      return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" />Approved</Badge>
    case "Under Review":
      return <Badge variant="default" className="gap-1"><AlertTriangle className="h-3 w-3" />Under Review</Badge>
    case "Rejected":
      return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" />Rejected</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

function getAdjustmentBadge(type: string, quantity: number) {
  if (type === "Increase" || quantity > 0) {
    return <Badge variant="default" className="gap-1"><TrendingUp className="h-3 w-3" />+{Math.abs(quantity)}</Badge>
  } else {
    return <Badge variant="destructive" className="gap-1"><TrendingDown className="h-3 w-3" />-{Math.abs(quantity)}</Badge>
  }
}

export default function AdjustmentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dialogOpen, setDialogOpen] = useState(false)

  const filteredAdjustments = mockAdjustments.filter(adjustment => {
    const matchesSearch = adjustment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         adjustment.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         adjustment.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         adjustment.warehouse.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || adjustment.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Stock Adjustments</h1>
          <p className="text-muted-foreground">
            Manage inventory adjustments and stock corrections
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Adjustments</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAdjustments.length}</div>
            <p className="text-xs text-muted-foreground">
              All time adjustments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockAdjustments.filter(a => a.status === "Pending" || a.status === "Under Review").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Awaiting review
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items Adjusted</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockAdjustments.reduce((sum, a) => sum + Math.abs(a.quantity), 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Total quantity adjusted
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approval Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((mockAdjustments.filter(a => a.status === "Approved").length / mockAdjustments.length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Successfully approved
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
              placeholder="Search adjustments..."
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
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Under Review">Under Review</SelectItem>
              <SelectItem value="Approved">Approved</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Adjustment
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Stock Adjustment</DialogTitle>
              <DialogDescription>Create a new stock adjustment for inventory correction.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div>
                <Label htmlFor="item">Item/SKU</Label>
                <Input id="item" placeholder="Search and select item" />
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
                <Label htmlFor="adjustmentType">Adjustment Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="increase">Increase Stock</SelectItem>
                    <SelectItem value="decrease">Decrease Stock</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" type="number" placeholder="Adjustment quantity" />
              </div>
              <div>
                <Label htmlFor="reason">Reason</Label>
                <Textarea id="reason" placeholder="Reason for adjustment" />
              </div>
              <div>
                <Label htmlFor="reference">Reference</Label>
                <Input id="reference" placeholder="Reference number (optional)" />
              </div>
              <Button type="submit">Create Adjustment</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Adjustments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Stock Adjustments</CardTitle>
          <CardDescription>
            View and manage all stock adjustment requests and approvals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Adjustment ID</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Warehouse</TableHead>
                <TableHead>Adjustment</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Adjusted By</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAdjustments.map(adjustment => (
                <TableRow key={adjustment.id}>
                  <TableCell className="font-mono font-semibold">{adjustment.id}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate">{adjustment.item}</div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{adjustment.sku}</TableCell>
                  <TableCell>{adjustment.warehouse}</TableCell>
                  <TableCell>{getAdjustmentBadge(adjustment.adjustmentType, adjustment.quantity)}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate">{adjustment.reason}</div>
                  </TableCell>
                  <TableCell>{getStatusBadge(adjustment.status)}</TableCell>
                  <TableCell>{adjustment.adjustedBy}</TableCell>
                  <TableCell>{adjustment.adjustmentDate}</TableCell>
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
