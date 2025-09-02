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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Search, 
  Package, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  Truck,
  AlertTriangle,
  Scan,
  FileText,
  Camera
} from "lucide-react"

// Types for better type safety
interface DeliveryItem {
  sku: string;
  description: string;
  orderedQty: number;
  receivedQty: number;
  unitPrice: number;
}

interface PendingDelivery {
  poNumber: string;
  supplier: string;
  expectedDate: string;
  items: DeliveryItem[];
  status: string;
  hasASN: boolean;
}

// Mock data for goods receipts and pending deliveries
const mockPendingDeliveries = [
  {
    poNumber: "PO-2024-005678",
    supplier: "TechSupply Corp",
    expectedDate: "2024-12-12",
    items: [
      { sku: "TECH-001", description: "Laptop Computer", orderedQty: 10, receivedQty: 0, unitPrice: 850.00 },
      { sku: "TECH-002", description: "Monitor 24\"", orderedQty: 15, receivedQty: 0, unitPrice: 250.00 },
      { sku: "TECH-003", description: "Wireless Mouse", orderedQty: 25, receivedQty: 0, unitPrice: 35.00 }
    ],
    status: "Expected",
    hasASN: false
  },
  {
    poNumber: "PO-2024-005677",
    supplier: "Industrial Parts Ltd",
    expectedDate: "2024-12-10",
    items: [
      { sku: "IND-101", description: "Steel Bearing", orderedQty: 100, receivedQty: 60, unitPrice: 45.50 },
      { sku: "IND-102", description: "Industrial Valve", orderedQty: 20, receivedQty: 0, unitPrice: 125.00 },
      { sku: "IND-103", description: "Conveyor Belt", orderedQty: 5, receivedQty: 0, unitPrice: 850.00 }
    ],
    status: "Partially Received",
    hasASN: true
  }
]

const mockGoodsReceipts = [
  {
    id: "GRN-2024-009876",
    poNumber: "PO-2024-005675",
    supplier: "Office Supplies Pro",
    receivedDate: "2024-12-10",
    receivedBy: "John Warehouse",
    status: "Posted",
    totalItems: 12,
    totalValue: 1250.25,
    hasDiscrepancies: false
  },
  {
    id: "GRN-2024-009875",
    poNumber: "PO-2024-005674",
    supplier: "Quality Materials Inc",
    receivedDate: "2024-12-09",
    receivedBy: "Mary Receiver",
    status: "Pending QC",
    totalItems: 8,
    totalValue: 5420.00,
    hasDiscrepancies: true
  },
  {
    id: "GRN-2024-009874",
    poNumber: "PO-2024-005673",
    supplier: "Raw Materials Corp",
    receivedDate: "2024-12-08",
    receivedBy: "Bob Handler",
    status: "Posted",
    totalItems: 15,
    totalValue: 15680.75,
    hasDiscrepancies: false
  }
]

export default function WarehouseReceiving() {
  const [activeTab, setActiveTab] = useState("pending")
  const [searchTerm, setSearchTerm] = useState("")
  const [isReceiveDialogOpen, setIsReceiveDialogOpen] = useState(false)
  const [selectedPO, setSelectedPO] = useState<PendingDelivery | null>(null)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Expected":
        return <Badge variant="secondary" className="gap-1"><Clock className="h-3 w-3" />{status}</Badge>
      case "Partially Received":
        return <Badge variant="secondary" className="gap-1 bg-orange-600 text-white"><Package className="h-3 w-3" />{status}</Badge>
      case "Posted":
        return <Badge variant="default" className="gap-1 bg-green-600"><CheckCircle className="h-3 w-3" />{status}</Badge>
      case "Pending QC":
        return <Badge variant="secondary" className="gap-1 bg-yellow-600 text-white"><AlertTriangle className="h-3 w-3" />{status}</Badge>
      case "Rejected":
        return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" />{status}</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const handleReceiveGoods = (po: PendingDelivery) => {
    setSelectedPO(po)
    setIsReceiveDialogOpen(true)
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Warehouse Receiving</h1>
          <p className="text-muted-foreground">
            Receive goods and create goods receipt notes (GRN)
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Deliveries</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockPendingDeliveries.length}</div>
            <p className="text-xs text-muted-foreground">
              Expected today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Goods Receipts</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockGoodsReceipts.length}</div>
            <p className="text-xs text-muted-foreground">
              Today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending QC</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockGoodsReceipts.filter(g => g.status === "Pending QC").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Awaiting inspection
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Discrepancies</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockGoodsReceipts.filter(g => g.hasDiscrepancies).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Need resolution
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <TabsList>
            <TabsTrigger value="pending">Pending Deliveries</TabsTrigger>
            <TabsTrigger value="receipts">Goods Receipts</TabsTrigger>
          </TabsList>
          
          <div className="flex gap-4 items-center">
            <div className="relative w-64">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button>
              <Scan className="h-4 w-4 mr-2" />
              Scan Barcode
            </Button>
          </div>
        </div>

        <TabsContent value="pending">
          <Card>
            <CardHeader>
              <CardTitle>Expected Deliveries</CardTitle>
              <CardDescription>
                Purchase orders awaiting delivery and receipt
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPendingDeliveries.map((delivery) => (
                  <div key={delivery.poNumber} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div>
                          <h3 className="font-semibold">{delivery.poNumber}</h3>
                          <p className="text-sm text-muted-foreground">{delivery.supplier}</p>
                        </div>
                        {getStatusBadge(delivery.status)}
                        {delivery.hasASN && (
                          <Badge variant="outline" className="gap-1">
                            <FileText className="h-3 w-3" />
                            ASN Received
                          </Badge>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3 mr-1" />
                          View PO
                        </Button>
                        <Button size="sm" onClick={() => handleReceiveGoods(delivery)}>
                          <Package className="h-3 w-3 mr-1" />
                          Receive Goods
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="grid grid-cols-12 gap-2 text-sm font-medium border-b pb-2">
                        <div className="col-span-2">SKU</div>
                        <div className="col-span-4">Description</div>
                        <div className="col-span-2">Ordered</div>
                        <div className="col-span-2">Received</div>
                        <div className="col-span-2">Unit Price</div>
                      </div>
                      {delivery.items.map((item, index) => (
                        <div key={index} className="grid grid-cols-12 gap-2 text-sm">
                          <div className="col-span-2 font-mono">{item.sku}</div>
                          <div className="col-span-4">{item.description}</div>
                          <div className="col-span-2">{item.orderedQty}</div>
                          <div className="col-span-2">
                            {item.receivedQty > 0 ? (
                              <span className="text-green-600 font-medium">{item.receivedQty}</span>
                            ) : (
                              <span className="text-muted-foreground">0</span>
                            )}
                          </div>
                          <div className="col-span-2">₱{item.unitPrice.toFixed(2)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="receipts">
          <Card>
            <CardHeader>
              <CardTitle>Recent Goods Receipts</CardTitle>
              <CardDescription>
                Completed and pending goods receipt notes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>GRN Number</TableHead>
                    <TableHead>PO Number</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Received Date</TableHead>
                    <TableHead>Received By</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockGoodsReceipts.map((receipt) => (
                    <TableRow key={receipt.id}>
                      <TableCell className="font-medium">{receipt.id}</TableCell>
                      <TableCell>{receipt.poNumber}</TableCell>
                      <TableCell>{receipt.supplier}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusBadge(receipt.status)}
                          {receipt.hasDiscrepancies && (
                            <Badge variant="outline" className="gap-1">
                              <AlertTriangle className="h-3 w-3" />
                              Discrepancy
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{receipt.receivedDate}</TableCell>
                      <TableCell>{receipt.receivedBy}</TableCell>
                      <TableCell>{receipt.totalItems} items</TableCell>
                      <TableCell>₱{receipt.totalValue.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          {receipt.status === "Pending QC" && (
                            <Button size="sm" variant="outline">
                              <CheckCircle className="h-3 w-3" />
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
        </TabsContent>
      </Tabs>

      {/* Receive Goods Dialog */}
      <Dialog open={isReceiveDialogOpen} onOpenChange={setIsReceiveDialogOpen}>
        <DialogContent className="sm:max-w-[800px] max-h-[80vh] overflow-auto">
          <DialogHeader>
            <DialogTitle>Receive Goods - {selectedPO?.poNumber}</DialogTitle>
            <DialogDescription>
              Record the receipt of goods from {selectedPO?.supplier}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Delivery Note #</Label>
                <Input placeholder="DN-2024-001234" />
              </div>
              <div className="space-y-2">
                <Label>Receipt Date</Label>
                <Input type="date" defaultValue={new Date().toISOString().split('T')[0]} />
              </div>
              <div className="space-y-2">
                <Label>Received By</Label>
                <Select defaultValue="current-user">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current-user">Current User</SelectItem>
                    <SelectItem value="john">John Warehouse</SelectItem>
                    <SelectItem value="mary">Mary Receiver</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <Label>Items Received</Label>
              <div className="border rounded-lg p-4 space-y-3">
                <div className="grid grid-cols-12 gap-2 text-sm font-medium">
                  <div className="col-span-2">SKU</div>
                  <div className="col-span-3">Description</div>
                  <div className="col-span-1">Ordered</div>
                  <div className="col-span-1">Received</div>
                  <div className="col-span-2">Lot/Serial</div>
                  <div className="col-span-2">Expiry Date</div>
                  <div className="col-span-1">Condition</div>
                </div>
                {selectedPO?.items.map((item: DeliveryItem, index: number) => (
                  <div key={index} className="grid grid-cols-12 gap-2 text-sm">
                    <div className="col-span-2 font-mono text-xs">{item.sku}</div>
                    <div className="col-span-3 text-xs">{item.description}</div>
                    <div className="col-span-1">{item.orderedQty}</div>
                    <Input 
                      className="col-span-1 h-8" 
                      type="number" 
                      defaultValue={item.orderedQty}
                      min="0"
                      max={item.orderedQty}
                    />
                    <Input className="col-span-2 h-8" placeholder="LOT-001" />
                    <Input className="col-span-2 h-8" type="date" />
                    <Select defaultValue="good">
                      <SelectTrigger className="col-span-1 h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="damaged">Damaged</SelectItem>
                        <SelectItem value="expired">Expired</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea 
                placeholder="Any delivery notes, damages, or discrepancies..."
                rows={3}
              />
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                <Camera className="h-4 w-4 mr-2" />
                Attach Photos
              </Button>
              <Button variant="outline" className="flex-1">
                <FileText className="h-4 w-4 mr-2" />
                Attach Documents
              </Button>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsReceiveDialogOpen(false)}>
              Save as Draft
            </Button>
            <Button onClick={() => setIsReceiveDialogOpen(false)}>
              Post Receipt
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
