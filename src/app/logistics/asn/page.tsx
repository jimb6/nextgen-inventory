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
  Truck, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Eye,
  Filter,
  Package,
  MapPin,
  Calendar,
  FileText
} from "lucide-react"

const mockASNs = [
  {
    id: "ASN-2025-0001",
    poNumber: "PO-2025-0156",
    supplier: "Dell Technologies",
    carrier: "UPS Express",
    trackingNumber: "1Z999AA1234567890",
    shipDate: "2025-08-26",
    estimatedArrival: "2025-08-28",
    actualArrival: null,
    status: "In Transit",
    itemCount: 3,
    totalQuantity: 25,
    destination: "Main Warehouse",
    priority: "High",
    value: 37500.00
  },
  {
    id: "ASN-2025-0002",
    poNumber: "PO-2025-0157",
    supplier: "Apple Inc.",
    carrier: "FedEx Ground",
    trackingNumber: "7712345678901234",
    shipDate: "2025-08-25",
    estimatedArrival: "2025-08-27",
    actualArrival: "2025-08-27",
    status: "Delivered",
    itemCount: 2,
    totalQuantity: 50,
    destination: "Distribution Center",
    priority: "Normal",
    value: 49950.00
  },
  {
    id: "ASN-2025-0003",
    poNumber: "PO-2025-0155",
    supplier: "ErgoSupply Co.",
    carrier: "DHL Standard",
    trackingNumber: "1234567890123456",
    shipDate: "2025-08-27",
    estimatedArrival: "2025-08-29",
    actualArrival: null,
    status: "Scheduled",
    itemCount: 1,
    totalQuantity: 15,
    destination: "Retail Store A",
    priority: "Normal",
    value: 4499.85
  },
  {
    id: "ASN-2025-0004",
    poNumber: "PO-2025-0158",
    supplier: "TechMouse Ltd.",
    carrier: "USPS Priority",
    trackingNumber: "9405511206213549114301",
    shipDate: "2025-08-24",
    estimatedArrival: "2025-08-26",
    actualArrival: null,
    status: "Delayed",
    itemCount: 1,
    totalQuantity: 100,
    destination: "Main Warehouse",
    priority: "Low",
    value: 2999.00
  }
]

function getStatusBadge(status: string) {
  switch (status) {
    case "Scheduled":
      return <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" />Scheduled</Badge>
    case "In Transit":
      return <Badge variant="default" className="gap-1"><Truck className="h-3 w-3" />In Transit</Badge>
    case "Delivered":
      return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" />Delivered</Badge>
    case "Delayed":
      return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" />Delayed</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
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

export default function ASNPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dialogOpen, setDialogOpen] = useState(false)

  const filteredASNs = mockASNs.filter(asn => {
    const matchesSearch = asn.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asn.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asn.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asn.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || asn.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Advanced Shipping Notice (ASN)</h1>
          <p className="text-muted-foreground">
            Track inbound shipments and delivery schedules
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Transit</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockASNs.filter(a => a.status === "In Transit" || a.status === "Scheduled").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Active shipments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expected Today</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockASNs.filter(a => a.estimatedArrival === "2025-08-28" && !a.actualArrival).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Due for delivery
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items Incoming</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockASNs.filter(a => a.status !== "Delivered").reduce((sum, a) => sum + a.totalQuantity, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Total quantity expected
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Shipment Value</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${mockASNs.filter(a => a.status !== "Delivered").reduce((sum, a) => sum + a.value, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Value in transit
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
              placeholder="Search ASN..."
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
              <SelectItem value="In Transit">In Transit</SelectItem>
              <SelectItem value="Delivered">Delivered</SelectItem>
              <SelectItem value="Delayed">Delayed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create ASN
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Advanced Shipping Notice</DialogTitle>
              <DialogDescription>Create a new ASN for an inbound shipment.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div>
                <Label htmlFor="poNumber">Purchase Order</Label>
                <Input id="poNumber" placeholder="PO number" />
              </div>
              <div>
                <Label htmlFor="supplier">Supplier</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select supplier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dell">Dell Technologies</SelectItem>
                    <SelectItem value="apple">Apple Inc.</SelectItem>
                    <SelectItem value="ergosupply">ErgoSupply Co.</SelectItem>
                    <SelectItem value="techmouse">TechMouse Ltd.</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="carrier">Carrier</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select carrier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ups">UPS Express</SelectItem>
                    <SelectItem value="fedex">FedEx Ground</SelectItem>
                    <SelectItem value="dhl">DHL Standard</SelectItem>
                    <SelectItem value="usps">USPS Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="trackingNumber">Tracking Number</Label>
                <Input id="trackingNumber" placeholder="Tracking number" />
              </div>
              <div>
                <Label htmlFor="destination">Destination</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select destination" />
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
                <Label htmlFor="shipDate">Ship Date</Label>
                <Input id="shipDate" type="date" />
              </div>
              <div>
                <Label htmlFor="estimatedArrival">Estimated Arrival</Label>
                <Input id="estimatedArrival" type="date" />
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
                <Label htmlFor="notes">Special Instructions</Label>
                <Textarea id="notes" placeholder="Delivery instructions or notes" />
              </div>
              <Button type="submit">Create ASN</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* ASN Table */}
      <Card>
        <CardHeader>
          <CardTitle>Advanced Shipping Notices</CardTitle>
          <CardDescription>
            Track inbound shipments and manage delivery expectations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ASN ID</TableHead>
                <TableHead>PO Number</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Carrier</TableHead>
                <TableHead>Tracking</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Expected</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredASNs.map(asn => (
                <TableRow key={asn.id}>
                  <TableCell className="font-mono font-semibold">{asn.id}</TableCell>
                  <TableCell className="font-mono text-sm">{asn.poNumber}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate">{asn.supplier}</div>
                  </TableCell>
                  <TableCell>{asn.carrier}</TableCell>
                  <TableCell className="font-mono text-sm">{asn.trackingNumber}</TableCell>
                  <TableCell>
                    <div className="font-semibold">{asn.totalQuantity}</div>
                    <div className="text-xs text-muted-foreground">{asn.itemCount} items</div>
                  </TableCell>
                  <TableCell className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {asn.destination}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{asn.estimatedArrival}</div>
                    {asn.actualArrival && (
                      <div className="text-xs text-green-600">Arrived: {asn.actualArrival}</div>
                    )}
                  </TableCell>
                  <TableCell>{getPriorityBadge(asn.priority)}</TableCell>
                  <TableCell>{getStatusBadge(asn.status)}</TableCell>
                  <TableCell className="font-semibold">${asn.value.toLocaleString()}</TableCell>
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
