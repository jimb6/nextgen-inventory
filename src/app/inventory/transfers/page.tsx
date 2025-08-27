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
  ArrowRightLeft, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  Filter,
  Truck,
  Package,
  TrendingUp
} from "lucide-react"

const mockTransfers = [
  {
    id: "TRF-2025-0001",
    fromWarehouse: "Main Warehouse",
    toWarehouse: "Distribution Center",
    status: "In Transit",
    items: 5,
    totalQty: 150,
    requestedBy: "John Smith",
    requestDate: "2025-08-28",
    expectedDate: "2025-08-30",
    reference: "REQ-001"
  },
  {
    id: "TRF-2025-0002",
    fromWarehouse: "Distribution Center",
    toWarehouse: "Retail Store A",
    status: "Completed",
    items: 3,
    totalQty: 75,
    requestedBy: "Emily Davis",
    requestDate: "2025-08-27",
    expectedDate: "2025-08-28",
    reference: "REQ-002"
  },
  {
    id: "TRF-2025-0003",
    fromWarehouse: "Main Warehouse",
    toWarehouse: "Manufacturing Plant",
    status: "Pending",
    items: 8,
    totalQty: 200,
    requestedBy: "Robert Chen",
    requestDate: "2025-08-26",
    expectedDate: "2025-08-29",
    reference: "REQ-003"
  },
  {
    id: "TRF-2025-0004",
    fromWarehouse: "Retail Store B",
    toWarehouse: "Main Warehouse",
    status: "Cancelled",
    items: 2,
    totalQty: 25,
    requestedBy: "Sarah Wilson",
    requestDate: "2025-08-25",
    expectedDate: "2025-08-27",
    reference: "REQ-004"
  }
]

function getStatusBadge(status: string) {
  switch (status) {
    case "Pending":
      return <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" />Pending</Badge>
    case "In Transit":
      return <Badge variant="default" className="gap-1"><Truck className="h-3 w-3" />In Transit</Badge>
    case "Completed":
      return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" />Completed</Badge>
    case "Cancelled":
      return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" />Cancelled</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

export default function TransfersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dialogOpen, setDialogOpen] = useState(false)

  const filteredTransfers = mockTransfers.filter(transfer => {
    const matchesSearch = transfer.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.fromWarehouse.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.toWarehouse.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.requestedBy.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || transfer.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory Transfers</h1>
          <p className="text-muted-foreground">
            Manage inter-warehouse stock transfers and movements
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transfers</CardTitle>
            <ArrowRightLeft className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockTransfers.length}</div>
            <p className="text-xs text-muted-foreground">
              All time transfers
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Transit</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockTransfers.filter(t => t.status === "In Transit").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently moving
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items Transferred</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockTransfers.reduce((sum, t) => sum + t.totalQty, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Total quantity moved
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
              {Math.round((mockTransfers.filter(t => t.status === "Completed").length / mockTransfers.length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Successfully completed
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
              placeholder="Search transfers..."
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
              <SelectItem value="In Transit">In Transit</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Transfer
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Transfer</DialogTitle>
              <DialogDescription>Create a new inter-warehouse transfer request.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div>
                <Label htmlFor="fromWarehouse">From Warehouse</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select source warehouse" />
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
                <Label htmlFor="toWarehouse">To Warehouse</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select destination warehouse" />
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
                <Label htmlFor="reference">Reference</Label>
                <Input id="reference" placeholder="Reference number or reason" />
              </div>
              <div>
                <Label htmlFor="expectedDate">Expected Date</Label>
                <Input id="expectedDate" type="date" />
              </div>
              <Button type="submit">Create Transfer</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Transfers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Transfer Orders</CardTitle>
          <CardDescription>
            View and manage all inventory transfer requests between warehouses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transfer ID</TableHead>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Requested By</TableHead>
                <TableHead>Expected Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransfers.map(transfer => (
                <TableRow key={transfer.id}>
                  <TableCell className="font-mono font-semibold">{transfer.id}</TableCell>
                  <TableCell>{transfer.fromWarehouse}</TableCell>
                  <TableCell>{transfer.toWarehouse}</TableCell>
                  <TableCell>{getStatusBadge(transfer.status)}</TableCell>
                  <TableCell>{transfer.items}</TableCell>
                  <TableCell>{transfer.totalQty}</TableCell>
                  <TableCell>{transfer.requestedBy}</TableCell>
                  <TableCell>{transfer.expectedDate}</TableCell>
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
