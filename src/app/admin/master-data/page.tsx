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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Search, 
  Plus, 
  Building2, 
  Package, 
  Users, 
  Settings,
  Eye,
  Edit,
  CheckCircle,
  XCircle,
  MapPin
} from "lucide-react"

// Mock data for master data entities
const mockItems = [
  {
    sku: "TECH-001",
    description: "Laptop Computer Dell XPS 13",
    category: "Electronics",
    uom: "Each",
    reorderPoint: 10,
    maxStock: 100,
    isLotTracked: false,
    isSerialTracked: true,
    hasExpiry: false,
    isActive: true,
    supplier: "TechSupply Corp"
  },
  {
    sku: "RAW-001", 
    description: "Steel Rod 10mm x 6m",
    category: "Raw Materials",
    uom: "Piece",
    reorderPoint: 100,
    maxStock: 500,
    isLotTracked: true,
    isSerialTracked: false,
    hasExpiry: false,
    isActive: true,
    supplier: "Raw Materials Corp"
  }
]

const mockSuppliers = [
  {
    id: "SUP-001",
    name: "TechSupply Corp",
    code: "TECH",
    contactPerson: "John Smith",
    email: "john@techsupply.com",
    phone: "+1-555-0123",
    paymentTerms: "Net 30",
    currency: "PHP",
    isActive: true,
    rating: 4.5
  },
  {
    id: "SUP-002",
    name: "Industrial Parts Ltd",
    code: "IND",
    contactPerson: "Sarah Johnson",
    email: "sarah@industrial.com",
    phone: "+1-555-0456",
    paymentTerms: "Net 45",
    currency: "PHP",
    isActive: true,
    rating: 4.2
  }
]

const mockWarehouses = [
  {
    id: "WH-001",
    name: "Main Warehouse",
    code: "MAIN",
    location: "New York, NY",
    isActive: true,
    zones: 5,
    bins: 250
  },
  {
    id: "WH-002",
    name: "Manufacturing Plant",
    code: "MFG",
    location: "Detroit, MI", 
    isActive: true,
    zones: 8,
    bins: 400
  }
]

export default function MasterData() {
  const [activeTab, setActiveTab] = useState("items")
  const [searchTerm, setSearchTerm] = useState("")
  const [isNewItemOpen, setIsNewItemOpen] = useState(false)

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Master Data</h1>
          <p className="text-muted-foreground">
            Manage items, suppliers, warehouses, and system configuration
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockItems.length}</div>
            <p className="text-xs text-muted-foreground">
              SKUs in catalog
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Suppliers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockSuppliers.filter(s => s.isActive).length}</div>
            <p className="text-xs text-muted-foreground">
              Vendor relationships
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Warehouses</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockWarehouses.filter(w => w.isActive).length}</div>
            <p className="text-xs text-muted-foreground">
              Active locations
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Bins</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockWarehouses.reduce((sum, w) => sum + w.bins, 0)}</div>
            <p className="text-xs text-muted-foreground">
              Total capacity
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <TabsList>
            <TabsTrigger value="items">Items</TabsTrigger>
            <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
            <TabsTrigger value="warehouses">Warehouses</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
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
            {activeTab === "items" && (
              <Dialog open={isNewItemOpen} onOpenChange={setIsNewItemOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    New Item
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px]">
                  <DialogHeader>
                    <DialogTitle>Create New Item</DialogTitle>
                    <DialogDescription>Add a new item to the catalog</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="sku">SKU</Label>
                        <Input id="sku" placeholder="ITEM-001" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="electronics">Electronics</SelectItem>
                            <SelectItem value="industrial">Industrial</SelectItem>
                            <SelectItem value="office">Office Supplies</SelectItem>
                            <SelectItem value="raw">Raw Materials</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Input id="description" placeholder="Item description..." />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="uom">Unit of Measure</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="UOM" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ea">Each</SelectItem>
                            <SelectItem value="kg">Kilogram</SelectItem>
                            <SelectItem value="m">Meter</SelectItem>
                            <SelectItem value="box">Box</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reorderPoint">Reorder Point</Label>
                        <Input id="reorderPoint" type="number" placeholder="10" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="maxStock">Max Stock</Label>
                        <Input id="maxStock" type="number" placeholder="100" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="lotTracked" />
                        <Label htmlFor="lotTracked">Lot Tracked</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="serialTracked" />
                        <Label htmlFor="serialTracked">Serial Tracked</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="hasExpiry" />
                        <Label htmlFor="hasExpiry">Has Expiry</Label>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsNewItemOpen(false)}>Cancel</Button>
                    <Button onClick={() => setIsNewItemOpen(false)}>Create Item</Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
            {activeTab === "suppliers" && (
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Supplier
              </Button>
            )}
            {activeTab === "warehouses" && (
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Warehouse
              </Button>
            )}
          </div>
        </div>

        <TabsContent value="items">
          <Card>
            <CardHeader>
              <CardTitle>Item Catalog</CardTitle>
              <CardDescription>Manage inventory items and their properties</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SKU</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>UoM</TableHead>
                    <TableHead>Reorder Point</TableHead>
                    <TableHead>Max Stock</TableHead>
                    <TableHead>Tracking</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockItems.map((item) => (
                    <TableRow key={item.sku}>
                      <TableCell className="font-mono font-medium">{item.sku}</TableCell>
                      <TableCell>
                        <div className="max-w-48 truncate" title={item.description}>
                          {item.description}
                        </div>
                      </TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{item.uom}</TableCell>
                      <TableCell>{item.reorderPoint}</TableCell>
                      <TableCell>{item.maxStock}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {item.isLotTracked && <Badge variant="outline" className="text-xs">Lot</Badge>}
                          {item.isSerialTracked && <Badge variant="outline" className="text-xs">Serial</Badge>}
                          {item.hasExpiry && <Badge variant="outline" className="text-xs">Expiry</Badge>}
                        </div>
                      </TableCell>
                      <TableCell>
                        {item.isActive ? (
                          <Badge variant="default" className="gap-1 bg-green-600">
                            <CheckCircle className="h-3 w-3" />Active
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="gap-1">
                            <XCircle className="h-3 w-3" />Inactive
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suppliers">
          <Card>
            <CardHeader>
              <CardTitle>Supplier Directory</CardTitle>
              <CardDescription>Manage supplier information and relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Contact Person</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Payment Terms</TableHead>
                    <TableHead>Currency</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockSuppliers.map((supplier) => (
                    <TableRow key={supplier.id}>
                      <TableCell className="font-mono font-medium">{supplier.code}</TableCell>
                      <TableCell className="font-medium">{supplier.name}</TableCell>
                      <TableCell>{supplier.contactPerson}</TableCell>
                      <TableCell>{supplier.email}</TableCell>
                      <TableCell>{supplier.paymentTerms}</TableCell>
                      <TableCell>{supplier.currency}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <span>{supplier.rating}</span>
                          <span className="text-yellow-500">★</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {supplier.isActive ? (
                          <Badge variant="default" className="gap-1 bg-green-600">
                            <CheckCircle className="h-3 w-3" />Active
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="gap-1">
                            <XCircle className="h-3 w-3" />Inactive
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="warehouses">
          <Card>
            <CardHeader>
              <CardTitle>Warehouse Locations</CardTitle>
              <CardDescription>Manage warehouse facilities and storage locations</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Zones</TableHead>
                    <TableHead>Bins</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockWarehouses.map((warehouse) => (
                    <TableRow key={warehouse.id}>
                      <TableCell className="font-mono font-medium">{warehouse.code}</TableCell>
                      <TableCell className="font-medium">{warehouse.name}</TableCell>
                      <TableCell>{warehouse.location}</TableCell>
                      <TableCell>{warehouse.zones}</TableCell>
                      <TableCell>{warehouse.bins}</TableCell>
                      <TableCell>
                        {warehouse.isActive ? (
                          <Badge variant="default" className="gap-1 bg-green-600">
                            <CheckCircle className="h-3 w-3" />Active
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="gap-1">
                            <XCircle className="h-3 w-3" />Inactive
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>System Configuration</CardTitle>
                <CardDescription>Global system settings and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Default Currency</Label>
                    <Select defaultValue="php">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="php">PHP - Philippine Peso</SelectItem>
                        <SelectItem value="usd">USD - US Dollar</SelectItem>
                        <SelectItem value="eur">EUR - Euro</SelectItem>
                        <SelectItem value="gbp">GBP - British Pound</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Costing Method</Label>
                    <Select defaultValue="wa">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="wa">Weighted Average</SelectItem>
                        <SelectItem value="fifo">FIFO</SelectItem>
                        <SelectItem value="lifo">LIFO</SelectItem>
                        <SelectItem value="std">Standard Cost</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Receipt Tolerance (%)</Label>
                    <Input type="number" defaultValue="5" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Price Variance Tolerance (%)</Label>
                    <Input type="number" defaultValue="2" />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Approval Workflows</Label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">Purchase Requisition Approval</p>
                        <p className="text-sm text-muted-foreground">Require approval for PR above threshold</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Input type="number" placeholder="1000" className="w-24" />
                        <input type="checkbox" defaultChecked />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">Purchase Order Approval</p>
                        <p className="text-sm text-muted-foreground">Require approval for PO above threshold</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Input type="number" placeholder="5000" className="w-24" />
                        <input type="checkbox" defaultChecked />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>
                    <Settings className="h-4 w-4 mr-2" />
                    Save Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
