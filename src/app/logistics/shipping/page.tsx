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
  Calendar,
  DollarSign
} from "lucide-react"

const mockShipments = [
  {
    id: "SHIP-2025-0001",
    orderNumber: "SO-2025-0234",
    customer: "TechCorp Solutions",
    customerAddress: "123 Business Ave, Tech City, TC 12345",
    carrier: "UPS Next Day",
    trackingNumber: "1Z999AA1987654321",
    shipDate: "2025-08-28",
    estimatedDelivery: "2025-08-29",
    actualDelivery: null,
    status: "In Transit",
    itemCount: 5,
    totalQuantity: 12,
    weight: "25.5 lbs",
    dimensions: "24x18x12",
    priority: "High",
    value: 15750.00,
    shippingCost: 45.99
  },
  {
    id: "SHIP-2025-0002",
    orderNumber: "SO-2025-0235",
    customer: "StartupTech Ltd",
    customerAddress: "456 Innovation Dr, Startup City, SC 67890",
    carrier: "FedEx Ground",
    trackingNumber: "7712345678901235",
    shipDate: "2025-08-27",
    estimatedDelivery: "2025-08-30",
    actualDelivery: null,
    status: "Preparing",
    itemCount: 3,
    totalQuantity: 8,
    weight: "12.3 lbs",
    dimensions: "18x12x8",
    priority: "Normal",
    value: 2499.99,
    shippingCost: 12.50
  },
  {
    id: "SHIP-2025-0003",
    orderNumber: "SO-2025-0233",
    customer: "Global Enterprises",
    customerAddress: "789 Corporate Blvd, Metro City, MC 11111",
    carrier: "DHL Express",
    trackingNumber: "1234567890123457",
    shipDate: "2025-08-26",
    estimatedDelivery: "2025-08-28",
    actualDelivery: "2025-08-28",
    status: "Delivered",
    itemCount: 10,
    totalQuantity: 25,
    weight: "45.2 lbs",
    dimensions: "30x24x18",
    priority: "High",
    value: 8999.95,
    shippingCost: 85.00
  },
  {
    id: "SHIP-2025-0004",
    orderNumber: "SO-2025-0236",
    customer: "Local Business Inc",
    customerAddress: "321 Main St, Downtown, DT 22222",
    carrier: "USPS Priority",
    trackingNumber: "9405511206213549114302",
    shipDate: "2025-08-25",
    estimatedDelivery: "2025-08-27",
    actualDelivery: null,
    status: "Delayed",
    itemCount: 2,
    totalQuantity: 4,
    weight: "8.7 lbs",
    dimensions: "12x10x6",
    priority: "Low",
    value: 599.98,
    shippingCost: 8.95
  }
]

function getStatusBadge(status: string) {
  switch (status) {
    case "Preparing":
      return <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" />Preparing</Badge>
    case "Ready to Ship":
      return <Badge variant="default" className="gap-1"><Package className="h-3 w-3" />Ready to Ship</Badge>
    case "In Transit":
      return <Badge variant="default" className="gap-1"><Truck className="h-3 w-3" />In Transit</Badge>
    case "Delivered":
      return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" />Delivered</Badge>
    case "Delayed":
      return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" />Delayed</Badge>
    case "Cancelled":
      return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" />Cancelled</Badge>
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

export default function ShippingPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dialogOpen, setDialogOpen] = useState(false)

  const filteredShipments = mockShipments.filter(shipment => {
    const matchesSearch = shipment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         shipment.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         shipment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         shipment.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || shipment.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Outbound Shipping</h1>
          <p className="text-muted-foreground">
            Manage outbound shipments and delivery tracking
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Shipments</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockShipments.filter(s => s.status === "In Transit" || s.status === "Preparing" || s.status === "Ready to Ship").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently processing
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Due Today</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockShipments.filter(s => s.estimatedDelivery === "2025-08-28" && !s.actualDelivery).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Expected deliveries
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items Shipped</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockShipments.filter(s => s.status !== "Preparing").reduce((sum, s) => sum + s.totalQuantity, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Total units shipped
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Shipping Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${mockShipments.reduce((sum, s) => sum + s.value, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Total shipment value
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
              placeholder="Search shipments..."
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
              <SelectItem value="Preparing">Preparing</SelectItem>
              <SelectItem value="Ready to Ship">Ready to Ship</SelectItem>
              <SelectItem value="In Transit">In Transit</SelectItem>
              <SelectItem value="Delivered">Delivered</SelectItem>
              <SelectItem value="Delayed">Delayed</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Shipment
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Shipment</DialogTitle>
              <DialogDescription>Create a new outbound shipment for customer delivery.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div>
                <Label htmlFor="orderNumber">Sales Order</Label>
                <Input id="orderNumber" placeholder="SO number" />
              </div>
              <div>
                <Label htmlFor="customer">Customer</Label>
                <Input id="customer" placeholder="Customer name" />
              </div>
              <div>
                <Label htmlFor="customerAddress">Shipping Address</Label>
                <Textarea id="customerAddress" placeholder="Complete shipping address" />
              </div>
              <div>
                <Label htmlFor="carrier">Carrier</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select carrier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ups-next">UPS Next Day</SelectItem>
                    <SelectItem value="ups-ground">UPS Ground</SelectItem>
                    <SelectItem value="fedex-express">FedEx Express</SelectItem>
                    <SelectItem value="fedex-ground">FedEx Ground</SelectItem>
                    <SelectItem value="dhl-express">DHL Express</SelectItem>
                    <SelectItem value="usps-priority">USPS Priority</SelectItem>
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
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="weight">Weight</Label>
                  <Input id="weight" placeholder="lbs" />
                </div>
                <div>
                  <Label htmlFor="dimensions">Dimensions</Label>
                  <Input id="dimensions" placeholder="LxWxH" />
                </div>
              </div>
              <div>
                <Label htmlFor="shipDate">Ship Date</Label>
                <Input id="shipDate" type="date" />
              </div>
              <div>
                <Label htmlFor="specialInstructions">Special Instructions</Label>
                <Textarea id="specialInstructions" placeholder="Handling or delivery instructions" />
              </div>
              <Button type="submit">Create Shipment</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Shipments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Outbound Shipments</CardTitle>
          <CardDescription>
            Track and manage outbound deliveries to customers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Shipment ID</TableHead>
                <TableHead>Order Number</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Carrier</TableHead>
                <TableHead>Tracking</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Weight/Size</TableHead>
                <TableHead>Expected Delivery</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredShipments.map(shipment => (
                <TableRow key={shipment.id}>
                  <TableCell className="font-mono font-semibold">{shipment.id}</TableCell>
                  <TableCell className="font-mono text-sm">{shipment.orderNumber}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate font-semibold">{shipment.customer}</div>
                    <div className="text-xs text-muted-foreground truncate">{shipment.customerAddress}</div>
                  </TableCell>
                  <TableCell>{shipment.carrier}</TableCell>
                  <TableCell className="font-mono text-sm">{shipment.trackingNumber}</TableCell>
                  <TableCell>
                    <div className="font-semibold">{shipment.totalQuantity}</div>
                    <div className="text-xs text-muted-foreground">{shipment.itemCount} items</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{shipment.weight}</div>
                    <div className="text-xs text-muted-foreground">{shipment.dimensions}&quot;</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{shipment.estimatedDelivery}</div>
                    {shipment.actualDelivery && (
                      <div className="text-xs text-green-600">Delivered: {shipment.actualDelivery}</div>
                    )}
                  </TableCell>
                  <TableCell>{getPriorityBadge(shipment.priority)}</TableCell>
                  <TableCell>{getStatusBadge(shipment.status)}</TableCell>
                  <TableCell>
                    <div className="font-semibold">${shipment.value.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Ship: ${shipment.shippingCost}</div>
                  </TableCell>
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
