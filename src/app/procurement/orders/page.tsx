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
  ShoppingCart, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  Filter,
  Send,
  Truck,
  AlertTriangle
} from "lucide-react"

// Mock data for purchase orders
const mockPurchaseOrders = [
  {
    id: "PO-2024-005678",
    supplier: "TechSupply Corp",
    status: "Sent",
    totalAmount: 8750.50,
    orderDate: "2024-12-09",
    expectedDate: "2024-12-18",
    receivedAmount: 0,
    lineItems: 3,
    buyer: "Alice Johnson",
    terms: "Net 30",
    currency: "PHP"
  },
  {
    id: "PO-2024-005677",
    supplier: "Industrial Parts Ltd",
    status: "Partially Received",
    totalAmount: 15420.00,
    orderDate: "2024-12-08",
    expectedDate: "2024-12-15",
    receivedAmount: 8250.00,
    lineItems: 5,
    buyer: "Bob Smith",
    terms: "Net 30",
    currency: "PHP"
  },
  {
    id: "PO-2024-005676",
    supplier: "Quality Materials Inc",
    status: "Acknowledged",
    totalAmount: 22100.75,
    orderDate: "2024-12-07",
    expectedDate: "2024-12-20",
    receivedAmount: 0,
    lineItems: 8,
    buyer: "Carol Davis",
    terms: "Net 15",
    currency: "PHP"
  },
  {
    id: "PO-2024-005675",
    supplier: "Office Supplies Pro",
    status: "Fully Received",
    totalAmount: 1250.25,
    orderDate: "2024-12-06",
    expectedDate: "2024-12-12",
    receivedAmount: 1250.25,
    lineItems: 12,
    buyer: "David Wilson",
    terms: "Net 30",
    currency: "PHP"
  },
  {
    id: "PO-2024-005674",
    supplier: "Raw Materials Corp",
    status: "Pending Approval",
    totalAmount: 45000.00,
    orderDate: "2024-12-10",
    expectedDate: "2024-12-25",
    receivedAmount: 0,
    lineItems: 6,
    buyer: "Alice Johnson",
    terms: "Net 45",
    currency: "PHP"
  }
]

export default function PurchaseOrders() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isNewPOOpen, setIsNewPOOpen] = useState(false)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending Approval":
        return <Badge variant="secondary" className="gap-1"><Clock className="h-3 w-3" />{status}</Badge>
      case "Approved":
        return <Badge variant="default" className="gap-1 bg-blue-600"><CheckCircle className="h-3 w-3" />{status}</Badge>
      case "Sent":
        return <Badge variant="default" className="gap-1 bg-purple-600"><Send className="h-3 w-3" />{status}</Badge>
      case "Acknowledged":
        return <Badge variant="default" className="gap-1 bg-green-600"><CheckCircle className="h-3 w-3" />{status}</Badge>
      case "Partially Received":
        return <Badge variant="secondary" className="gap-1 bg-orange-600 text-white"><Truck className="h-3 w-3" />{status}</Badge>
      case "Fully Received":
        return <Badge variant="default" className="gap-1 bg-green-600"><CheckCircle className="h-3 w-3" />{status}</Badge>
      case "Closed":
        return <Badge variant="outline" className="gap-1"><CheckCircle className="h-3 w-3" />{status}</Badge>
      case "Cancelled":
        return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" />{status}</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredOrders = mockPurchaseOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.buyer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Purchase Orders</h1>
          <p className="text-muted-foreground">
            Manage supplier orders and deliveries
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total POs</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockPurchaseOrders.length}</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Delivery</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockPurchaseOrders.filter(o => o.status === "Sent" || o.status === "Acknowledged" || o.status === "Partially Received").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Awaiting goods
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₱{mockPurchaseOrders.reduce((sum, o) => sum + o.totalAmount, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Open orders
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              Past expected date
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
              placeholder="Search orders..." 
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Pending Approval">Pending Approval</SelectItem>
              <SelectItem value="Approved">Approved</SelectItem>
              <SelectItem value="Sent">Sent</SelectItem>
              <SelectItem value="Acknowledged">Acknowledged</SelectItem>
              <SelectItem value="Partially Received">Partially Received</SelectItem>
              <SelectItem value="Fully Received">Fully Received</SelectItem>
              <SelectItem value="Closed">Closed</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Dialog open={isNewPOOpen} onOpenChange={setIsNewPOOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Purchase Order
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[700px]">
            <DialogHeader>
              <DialogTitle>Create New Purchase Order</DialogTitle>
              <DialogDescription>
                Create a purchase order from approved requisitions or directly
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="supplier">Supplier</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select supplier" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="techsupply">TechSupply Corp</SelectItem>
                      <SelectItem value="industrial">Industrial Parts Ltd</SelectItem>
                      <SelectItem value="quality">Quality Materials Inc</SelectItem>
                      <SelectItem value="office">Office Supplies Pro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expectedDate">Expected Delivery</Label>
                  <Input id="expectedDate" type="date" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="terms">Payment Terms</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select terms" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="net15">Net 15</SelectItem>
                      <SelectItem value="net30">Net 30</SelectItem>
                      <SelectItem value="net45">Net 45</SelectItem>
                      <SelectItem value="cod">Cash on Delivery</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select defaultValue="php">
                    <SelectTrigger>
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="php">PHP</SelectItem>
                      <SelectItem value="usd">USD</SelectItem>
                      <SelectItem value="eur">EUR</SelectItem>
                      <SelectItem value="gbp">GBP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea 
                  id="notes" 
                  placeholder="Additional terms, delivery instructions, etc..."
                  rows={3}
                />
              </div>
              
              <div className="space-y-4">
                <Label>Line Items</Label>
                <div className="border rounded-lg p-4 space-y-3">
                  <div className="grid grid-cols-12 gap-2 text-sm font-medium">
                    <div className="col-span-3">Item/Description</div>
                    <div className="col-span-2">Quantity</div>
                    <div className="col-span-2">Unit Price</div>
                    <div className="col-span-2">Line Total</div>
                    <div className="col-span-2">Delivery Date</div>
                    <div className="col-span-1">Action</div>
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <Input className="col-span-3" placeholder="Item description..." />
                    <Input className="col-span-2" type="number" placeholder="Qty" />
                    <Input className="col-span-2" type="number" placeholder="0.00" />
                    <Input className="col-span-2" value="₱0.00" disabled />
                    <Input className="col-span-2" type="date" />
                    <Button size="sm" variant="outline" className="col-span-1">
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t">
                <div className="text-lg font-semibold">
                  Total: ₱0.00
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsNewPOOpen(false)}>
                Save as Draft
              </Button>
              <Button onClick={() => setIsNewPOOpen(false)}>
                Submit for Approval
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Purchase Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Purchase Orders</CardTitle>
          <CardDescription>
            Current purchase orders and delivery status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PO Number</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Order Date</TableHead>
                <TableHead>Expected Date</TableHead>
                <TableHead>Received</TableHead>
                <TableHead>Buyer</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.supplier}</TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell>₱{order.totalAmount.toLocaleString()}</TableCell>
                  <TableCell>{order.orderDate}</TableCell>
                  <TableCell>{order.expectedDate}</TableCell>
                  <TableCell>
                    {order.receivedAmount > 0 ? (
                      <div className="flex flex-col">
                        <span>₱{order.receivedAmount.toLocaleString()}</span>
                        <span className="text-xs text-muted-foreground">
                          {Math.round((order.receivedAmount / order.totalAmount) * 100)}%
                        </span>
                      </div>
                    ) : (
                      <span className="text-muted-foreground">₱0</span>
                    )}
                  </TableCell>
                  <TableCell>{order.buyer}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      {order.status === "Pending Approval" && (
                        <>
                          <Button size="sm" variant="outline">
                            <CheckCircle className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <XCircle className="h-3 w-3" />
                          </Button>
                        </>
                      )}
                      {(order.status === "Sent" || order.status === "Acknowledged") && (
                        <Button size="sm" variant="outline">
                          <Truck className="h-3 w-3" />
                        </Button>
                      )}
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
