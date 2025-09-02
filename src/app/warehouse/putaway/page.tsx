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
  DialogFooter,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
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
  Package, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Eye,
  Edit,
  Trash2,
  Filter,
  Users,
  MapPin,
  Truck,
  ArrowRight
} from "lucide-react"
import { toast } from "sonner"

interface PutawayTask {
  id: string;
  item: string;
  sku: string;
  receiptId: string;
  quantity: number;
  receivedLocation: string;
  suggestedLocation: string;
  assignedTo: string;
  priority: "High" | "Normal" | "Low";
  status: "Pending" | "In Progress" | "Completed" | "On Hold";
  createdDate: string;
  dueDate: string;
  notes?: string;
}

const initialMockPutawayTasks: PutawayTask[] = [
  {
    id: "PUT-2025-0001",
    item: "Laptop Dell XPS 15",
    sku: "LAP-DELL-XPS15",
    receiptId: "REC-2025-0156",
    quantity: 25,
    receivedLocation: "Receiving Dock A",
    suggestedLocation: "A-02-15",
    assignedTo: "John Smith",
    priority: "High",
    status: "In Progress",
    createdDate: "2025-08-28",
    dueDate: "2025-08-28"
  },
  {
    id: "PUT-2025-0002",
    item: "iPhone 15 Pro",
    sku: "PHN-APPL-15PRO",
    receiptId: "REC-2025-0157",
    quantity: 50,
    receivedLocation: "Receiving Dock B",
    suggestedLocation: "B-01-08",
    assignedTo: "Emily Davis",
    priority: "Normal",
    status: "Pending",
    createdDate: "2025-08-28",
    dueDate: "2025-08-29"
  },
  {
    id: "PUT-2025-0003",
    item: "Office Chair Ergonomic",
    sku: "CHR-ERG-001",
    receiptId: "REC-2025-0155",
    quantity: 15,
    receivedLocation: "Receiving Dock A",
    suggestedLocation: "C-03-12",
    assignedTo: "Robert Chen",
    priority: "Normal",
    status: "Completed",
    createdDate: "2025-08-27",
    dueDate: "2025-08-28"
  },
  {
    id: "PUT-2025-0004",
    item: "Wireless Mouse",
    sku: "MOU-WIR-001",
    receiptId: "REC-2025-0158",
    quantity: 100,
    receivedLocation: "Receiving Dock C",
    suggestedLocation: "A-01-05",
    assignedTo: "Sarah Wilson",
    priority: "Low",
    status: "Overdue",
    createdDate: "2025-08-26",
    dueDate: "2025-08-27"
  }
]

function getStatusBadge(status: string) {
  switch (status) {
    case "Pending":
      return <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" />Pending</Badge>
    case "In Progress":
      return <Badge variant="default" className="gap-1"><Package className="h-3 w-3" />In Progress</Badge>
    case "Completed":
      return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" />Completed</Badge>
    case "Overdue":
      return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" />Overdue</Badge>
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

export default function PutawayPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dialogOpen, setDialogOpen] = useState(false)

  const filteredTasks = mockPutawayTasks.filter(task => {
    const matchesSearch = task.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.receiptId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || task.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Stock Putaway</h1>
          <p className="text-muted-foreground">
            Manage putaway tasks and warehouse stock placement
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Tasks</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockPutawayTasks.filter(t => t.status === "Pending" || t.status === "In Progress").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Pending and in progress
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Tasks</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockPutawayTasks.filter(t => t.status === "Overdue").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Past due date
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items to Putaway</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockPutawayTasks.filter(t => t.status !== "Completed").reduce((sum, t) => sum + t.quantity, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Total items remaining
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((mockPutawayTasks.filter(t => t.status === "Completed").length / mockPutawayTasks.length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Tasks completed on time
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
              placeholder="Search putaway tasks..."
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
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Putaway Task
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Putaway Task</DialogTitle>
              <DialogDescription>Create a new stock putaway task for received items.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div>
                <Label htmlFor="receiptId">Receipt ID</Label>
                <Input id="receiptId" placeholder="Receipt reference" />
              </div>
              <div>
                <Label htmlFor="item">Item/SKU</Label>
                <Input id="item" placeholder="Search and select item" />
              </div>
              <div>
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" type="number" placeholder="Items to putaway" />
              </div>
              <div>
                <Label htmlFor="receivedLocation">Received Location</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select receiving location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dock-a">Receiving Dock A</SelectItem>
                    <SelectItem value="dock-b">Receiving Dock B</SelectItem>
                    <SelectItem value="dock-c">Receiving Dock C</SelectItem>
                    <SelectItem value="staging">Staging Area</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="suggestedLocation">Suggested Location</Label>
                <Input id="suggestedLocation" placeholder="e.g., A-02-15" />
              </div>
              <div>
                <Label htmlFor="assignedTo">Assign To</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select worker" />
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
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" placeholder="Special instructions" />
              </div>
              <Button type="submit">Create Task</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Putaway Tasks Table */}
      <Card>
        <CardHeader>
          <CardTitle>Putaway Tasks</CardTitle>
          <CardDescription>
            Manage stock putaway assignments and track completion status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Task ID</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Receipt ID</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Location Movement</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map(task => (
                <TableRow key={task.id}>
                  <TableCell className="font-mono font-semibold">{task.id}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate">{task.item}</div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{task.sku}</TableCell>
                  <TableCell className="font-mono text-sm">{task.receiptId}</TableCell>
                  <TableCell className="font-semibold">{task.quantity}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <span className="truncate">{task.receivedLocation}</span>
                      <ArrowRight className="h-3 w-3" />
                      <span className="font-mono font-semibold">{task.suggestedLocation}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getPriorityBadge(task.priority)}</TableCell>
                  <TableCell>{getStatusBadge(task.status)}</TableCell>
                  <TableCell className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {task.assignedTo}
                  </TableCell>
                  <TableCell>{task.dueDate}</TableCell>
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
