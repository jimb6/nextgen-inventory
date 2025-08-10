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
  AlertTriangle, 
  TrendingUp,
  TrendingDown,
  Eye,
  Filter,
  Download,
  RefreshCw,
  BarChart3,
  MapPin,
  Calendar
} from "lucide-react"

// Mock inventory data
const mockInventoryItems = [
  {
    sku: "TECH-001",
    description: "Laptop Computer Dell XPS 13",
    category: "Electronics",
    onHand: 45,
    available: 42,
    reserved: 3,
    onOrder: 20,
    reorderPoint: 10,
    maxStock: 100,
    unitCost: 850.00,
    totalValue: 38250.00,
    warehouse: "WH-001",
    location: "A-01-15",
    lastUpdated: "2024-12-10T14:30:00",
    status: "In Stock"
  },
  {
    sku: "TECH-002", 
    description: "Monitor 24\" Samsung",
    category: "Electronics",
    onHand: 8,
    available: 8,
    reserved: 0,
    onOrder: 15,
    reorderPoint: 15,
    maxStock: 50,
    unitCost: 250.00,
    totalValue: 2000.00,
    warehouse: "WH-001",
    location: "A-02-08",
    lastUpdated: "2024-12-10T12:15:00",
    status: "Low Stock"
  },
  {
    sku: "IND-101",
    description: "Steel Bearing SKF 6205",
    category: "Industrial",
    onHand: 0,
    available: 0,
    reserved: 0,
    onOrder: 100,
    reorderPoint: 25,
    maxStock: 200,
    unitCost: 45.50,
    totalValue: 0,
    warehouse: "WH-002",
    location: "B-15-03",
    lastUpdated: "2024-12-09T16:45:00",
    status: "Out of Stock"
  },
  {
    sku: "OFF-001",
    description: "Paper A4 500 sheets",
    category: "Office Supplies",
    onHand: 156,
    available: 142,
    reserved: 14,
    onOrder: 0,
    reorderPoint: 50,
    maxStock: 300,
    unitCost: 8.50,
    totalValue: 1326.00,
    warehouse: "WH-001",
    location: "C-05-12",
    lastUpdated: "2024-12-10T09:20:00",
    status: "In Stock"
  },
  {
    sku: "RAW-001",
    description: "Steel Rod 10mm x 6m",
    category: "Raw Materials",
    onHand: 245,
    available: 200,
    reserved: 45,
    onOrder: 100,
    reorderPoint: 100,
    maxStock: 500,
    unitCost: 35.75,
    totalValue: 8758.75,
    warehouse: "WH-002",
    location: "D-01-01",
    lastUpdated: "2024-12-10T11:30:00",
    status: "In Stock"
  }
]

const mockWarehouses = [
  { id: "WH-001", name: "Main Warehouse", location: "New York" },
  { id: "WH-002", name: "Manufacturing Plant", location: "Detroit" },
  { id: "WH-003", name: "Distribution Center", location: "Chicago" }
]

export default function InventoryStock() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [warehouseFilter, setWarehouseFilter] = useState("all")
  const [activeTab, setActiveTab] = useState("stock")

  const getStatusBadge = (status: string, onHand: number, reorderPoint: number) => {
    if (onHand === 0) {
      return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" />Out of Stock</Badge>
    } else if (onHand <= reorderPoint) {
      return <Badge variant="secondary" className="gap-1 bg-orange-600 text-white"><AlertTriangle className="h-3 w-3" />Low Stock</Badge>
    } else {
      return <Badge variant="default" className="gap-1 bg-green-600"><Package className="h-3 w-3" />In Stock</Badge>
    }
  }

  const getStockLevel = (onHand: number, maxStock: number) => {
    const percentage = (onHand / maxStock) * 100
    return Math.round(percentage)
  }

  const filteredItems = mockInventoryItems.filter(item => {
    const matchesSearch = item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
    const matchesStatus = statusFilter === "all" || item.status === statusFilter
    const matchesWarehouse = warehouseFilter === "all" || item.warehouse === warehouseFilter
    return matchesSearch && matchesCategory && matchesStatus && matchesWarehouse
  })

  const totalValue = filteredItems.reduce((sum, item) => sum + item.totalValue, 0)
  const lowStockItems = filteredItems.filter(item => item.onHand <= item.reorderPoint && item.onHand > 0).length
  const outOfStockItems = filteredItems.filter(item => item.onHand === 0).length

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory Stock</h1>
          <p className="text-muted-foreground">
            Monitor stock levels and inventory valuation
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
            <div className="text-2xl font-bold">{filteredItems.length}</div>
            <p className="text-xs text-muted-foreground">
              SKUs tracked
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +2.5%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lowStockItems}</div>
            <p className="text-xs text-muted-foreground">
              Below reorder point
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{outOfStockItems}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600 flex items-center gap-1">
                <TrendingDown className="h-3 w-3" />
                Need replenishment
              </span>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search items..." 
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Electronics">Electronics</SelectItem>
              <SelectItem value="Industrial">Industrial</SelectItem>
              <SelectItem value="Office Supplies">Office Supplies</SelectItem>
              <SelectItem value="Raw Materials">Raw Materials</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="In Stock">In Stock</SelectItem>
              <SelectItem value="Low Stock">Low Stock</SelectItem>
              <SelectItem value="Out of Stock">Out of Stock</SelectItem>
            </SelectContent>
          </Select>

          <Select value={warehouseFilter} onValueChange={setWarehouseFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <MapPin className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Warehouse" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Warehouses</SelectItem>
              {mockWarehouses.map(wh => (
                <SelectItem key={wh.id} value={wh.id}>{wh.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="stock">Stock Levels</TabsTrigger>
          <TabsTrigger value="valuation">Valuation</TabsTrigger>
          <TabsTrigger value="movement">Movement History</TabsTrigger>
        </TabsList>

        <TabsContent value="stock">
          <Card>
            <CardHeader>
              <CardTitle>Current Stock Levels</CardTitle>
              <CardDescription>
                Real-time inventory quantities and locations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SKU</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>On Hand</TableHead>
                    <TableHead>Available</TableHead>
                    <TableHead>Reserved</TableHead>
                    <TableHead>On Order</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredItems.map((item) => (
                    <TableRow key={item.sku}>
                      <TableCell className="font-mono font-medium">{item.sku}</TableCell>
                      <TableCell>
                        <div className="max-w-48 truncate" title={item.description}>
                          {item.description}
                        </div>
                      </TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{getStatusBadge(item.status, item.onHand, item.reorderPoint)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{item.onHand}</span>
                          <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full transition-all ${
                                getStockLevel(item.onHand, item.maxStock) <= 20 ? 'bg-red-500' :
                                getStockLevel(item.onHand, item.maxStock) <= 50 ? 'bg-orange-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${getStockLevel(item.onHand, item.maxStock)}%` }}
                            />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-green-600 font-medium">{item.available}</TableCell>
                      <TableCell className="text-orange-600">{item.reserved}</TableCell>
                      <TableCell className="text-blue-600">{item.onOrder}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">{item.warehouse}</div>
                          <div className="text-muted-foreground">{item.location}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Package className="h-3 w-3" />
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

        <TabsContent value="valuation">
          <Card>
            <CardHeader>
              <CardTitle>Inventory Valuation</CardTitle>
              <CardDescription>
                Financial value of current inventory by category and location
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SKU</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>On Hand Qty</TableHead>
                    <TableHead>Unit Cost</TableHead>
                    <TableHead>Total Value</TableHead>
                    <TableHead>Last Cost Update</TableHead>
                    <TableHead>Warehouse</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredItems.map((item) => (
                    <TableRow key={item.sku}>
                      <TableCell className="font-mono font-medium">{item.sku}</TableCell>
                      <TableCell>
                        <div className="max-w-48 truncate" title={item.description}>
                          {item.description}
                        </div>
                      </TableCell>
                      <TableCell>{item.onHand}</TableCell>
                      <TableCell>${item.unitCost.toFixed(2)}</TableCell>
                      <TableCell className="font-medium">${item.totalValue.toLocaleString()}</TableCell>
                      <TableCell className="text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(item.lastUpdated).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>{item.warehouse}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total Portfolio Value:</span>
                  <span className="text-2xl font-bold">${totalValue.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="movement">
          <Card>
            <CardHeader>
              <CardTitle>Movement History</CardTitle>
              <CardDescription>
                Recent inventory transactions and movements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Movement history tracking coming soon</p>
                <p className="text-sm">This will show recent receipts, issues, transfers, and adjustments</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
