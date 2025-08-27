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
  RotateCcw, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  Filter,
  Users,
  AlertTriangle,
  Package,
  TrendingDown,
  DollarSign
} from "lucide-react"

const mockReturns = [
  {
    id: "RMA-2025-0001",
    type: "RMA",
    customer: "TechCorp Solutions",
    item: "Laptop Dell XPS 15",
    sku: "LAP-DELL-XPS15",
    quantity: 2,
    reason: "Defective units",
    returnDate: "2025-08-28",
    status: "Processing",
    refundAmount: 2998.00,
    assignedTo: "John Smith",
    replacement: true,
    warranty: "In Warranty"
  },
  {
    id: "RTV-2025-0001",
    type: "RTV",
    vendor: "Apple Inc.",
    item: "iPhone 15 Pro",
    sku: "PHN-APPL-15PRO",
    quantity: 5,
    reason: "Overstock",
    returnDate: "2025-08-27",
    status: "Approved",
    creditAmount: 4995.00,
    assignedTo: "Emily Davis",
    replacement: false,
    authorization: "AUTH-2025-156"
  },
  {
    id: "RMA-2025-0002",
    type: "RMA",
    customer: "StartupTech Ltd",
    item: "Office Chair Ergonomic",
    sku: "CHR-ERG-001",
    quantity: 1,
    reason: "Customer dissatisfaction",
    returnDate: "2025-08-26",
    status: "Completed",
    refundAmount: 299.99,
    assignedTo: "Robert Chen",
    replacement: false,
    warranty: "Out of Warranty"
  },
  {
    id: "RMA-2025-0003",
    type: "RMA",
    customer: "Global Enterprises",
    item: "Wireless Mouse",
    sku: "MOU-WIR-001",
    quantity: 10,
    reason: "Wrong specification",
    returnDate: "2025-08-25",
    status: "Rejected",
    refundAmount: 0,
    assignedTo: "Sarah Wilson",
    replacement: true,
    warranty: "In Warranty"
  }
]

function getStatusBadge(status: string) {
  switch (status) {
    case "Processing":
      return <Badge variant="default" className="gap-1"><Clock className="h-3 w-3" />Processing</Badge>
    case "Approved":
      return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" />Approved</Badge>
    case "Completed":
      return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" />Completed</Badge>
    case "Rejected":
      return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" />Rejected</Badge>
    case "Pending":
      return <Badge variant="outline" className="gap-1"><AlertTriangle className="h-3 w-3" />Pending</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

function getTypeBadge(type: string) {
  switch (type) {
    case "RMA":
      return <Badge variant="default">RMA</Badge>
    case "RTV":
      return <Badge variant="secondary">RTV</Badge>
    default:
      return <Badge variant="outline">{type}</Badge>
  }
}

function getWarrantyBadge(warranty: string) {
  switch (warranty) {
    case "In Warranty":
      return <Badge variant="secondary">In Warranty</Badge>
    case "Out of Warranty":
      return <Badge variant="outline">Out of Warranty</Badge>
    default:
      return <Badge variant="outline">{warranty}</Badge>
  }
}

export default function ReturnsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [dialogOpen, setDialogOpen] = useState(false)

  const filteredReturns = mockReturns.filter(returnItem => {
    const matchesSearch = returnItem.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         returnItem.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         returnItem.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (returnItem.customer && returnItem.customer.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (returnItem.vendor && returnItem.vendor.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesStatus = statusFilter === "all" || returnItem.status === statusFilter
    const matchesType = typeFilter === "all" || returnItem.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Returns Management</h1>
          <p className="text-muted-foreground">
            Handle RMA (Return Merchandise Authorization) and RTV (Return to Vendor) processes
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Returns</CardTitle>
            <RotateCcw className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockReturns.filter(r => r.status === "Processing" || r.status === "Pending").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently processing
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Return Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${mockReturns.reduce((sum, r) => sum + (r.refundAmount || r.creditAmount || 0), 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Total refunds/credits
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items Returned</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockReturns.reduce((sum, r) => sum + r.quantity, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Total units returned
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Return Rate</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((mockReturns.filter(r => r.status === "Completed").length / mockReturns.length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Processing completion rate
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
              placeholder="Search returns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full sm:w-32">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="RMA">RMA</SelectItem>
              <SelectItem value="RTV">RTV</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Processing">Processing</SelectItem>
              <SelectItem value="Approved">Approved</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Process Return
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Process New Return</DialogTitle>
              <DialogDescription>Create a new RMA or RTV return request.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div>
                <Label htmlFor="returnType">Return Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select return type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rma">RMA (Return Merchandise Authorization)</SelectItem>
                    <SelectItem value="rtv">RTV (Return to Vendor)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="customerVendor">Customer/Vendor</Label>
                <Input id="customerVendor" placeholder="Customer or vendor name" />
              </div>
              <div>
                <Label htmlFor="item">Item/SKU</Label>
                <Input id="item" placeholder="Search and select item" />
              </div>
              <div>
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" type="number" placeholder="Number of items" />
              </div>
              <div>
                <Label htmlFor="reason">Return Reason</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select reason" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="defective">Defective units</SelectItem>
                    <SelectItem value="wrong-item">Wrong item shipped</SelectItem>
                    <SelectItem value="customer-dissatisfaction">Customer dissatisfaction</SelectItem>
                    <SelectItem value="overstock">Overstock</SelectItem>
                    <SelectItem value="damaged-shipping">Damaged in shipping</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="assignedTo">Assign To</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select processor" />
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
                <Label htmlFor="replacement">Replacement Required</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Replacement needed?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes - Send replacement</SelectItem>
                    <SelectItem value="no">No - Refund only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" placeholder="Additional details or instructions" />
              </div>
              <Button type="submit">Process Return</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Returns Table */}
      <Card>
        <CardHeader>
          <CardTitle>Returns Management</CardTitle>
          <CardDescription>
            Track and process RMA (customer returns) and RTV (vendor returns)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Return ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Customer/Vendor</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReturns.map(returnItem => (
                <TableRow key={returnItem.id}>
                  <TableCell className="font-mono font-semibold">{returnItem.id}</TableCell>
                  <TableCell>{getTypeBadge(returnItem.type)}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate">{returnItem.customer || returnItem.vendor}</div>
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate">{returnItem.item}</div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{returnItem.sku}</TableCell>
                  <TableCell className="font-semibold">{returnItem.quantity}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate">{returnItem.reason}</div>
                    {returnItem.warranty && (
                      <div className="mt-1">{getWarrantyBadge(returnItem.warranty)}</div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="font-semibold">
                      ${(returnItem.refundAmount || returnItem.creditAmount || 0).toLocaleString()}
                    </div>
                    {returnItem.replacement && (
                      <div className="text-xs text-muted-foreground">+ Replacement</div>
                    )}
                  </TableCell>
                  <TableCell>{getStatusBadge(returnItem.status)}</TableCell>
                  <TableCell className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {returnItem.assignedTo}
                  </TableCell>
                  <TableCell>{returnItem.returnDate}</TableCell>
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
