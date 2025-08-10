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
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  Filter
} from "lucide-react"

// Mock data for purchase requisitions
const mockRequisitions = [
  {
    id: "PR-2024-001234",
    requestedBy: "John Smith",
    department: "IT",
    status: "Pending Approval",
    totalAmount: 15420.00,
    requestDate: "2024-12-10",
    requiredDate: "2024-12-20",
    lineItems: 5,
    approver: "Sarah Johnson"
  },
  {
    id: "PR-2024-001233",
    requestedBy: "Emily Davis",
    department: "Manufacturing",
    status: "Approved",
    totalAmount: 8750.50,
    requestDate: "2024-12-09",
    requiredDate: "2024-12-18",
    lineItems: 3,
    approver: "Mike Wilson"
  },
  {
    id: "PR-2024-001232",
    requestedBy: "Robert Chen",
    department: "Maintenance",
    status: "Rejected",
    totalAmount: 2250.00,
    requestDate: "2024-12-08",
    requiredDate: "2024-12-15",
    lineItems: 2,
    approver: "Sarah Johnson"
  },
  {
    id: "PR-2024-001231",
    requestedBy: "Lisa Anderson",
    department: "Quality",
    status: "Converted",
    totalAmount: 12800.75,
    requestDate: "2024-12-07",
    requiredDate: "2024-12-17",
    lineItems: 8,
    approver: "Mike Wilson"
  },
  {
    id: "PR-2024-001230",
    requestedBy: "David Miller",
    department: "Production",
    status: "Draft",
    totalAmount: 5600.25,
    requestDate: "2024-12-10",
    requiredDate: "2024-12-22",
    lineItems: 4,
    approver: "-"
  }
]

export default function PurchaseRequisitions() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isNewPROpen, setIsNewPROpen] = useState(false)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending Approval":
        return <Badge variant="secondary" className="gap-1"><Clock className="h-3 w-3" />{status}</Badge>
      case "Approved":
        return <Badge variant="default" className="gap-1 bg-green-600"><CheckCircle className="h-3 w-3" />{status}</Badge>
      case "Rejected":
        return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" />{status}</Badge>
      case "Converted":
        return <Badge variant="outline" className="gap-1"><CheckCircle className="h-3 w-3" />{status}</Badge>
      case "Draft":
        return <Badge variant="outline" className="gap-1"><FileText className="h-3 w-3" />{status}</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredRequisitions = mockRequisitions.filter(req => {
    const matchesSearch = req.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         req.requestedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         req.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || req.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Purchase Requisitions</h1>
          <p className="text-muted-foreground">
            Create and manage purchase requests
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total PRs</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockRequisitions.length}</div>
            <p className="text-xs text-muted-foreground">
              This month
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
              {mockRequisitions.filter(r => r.status === "Pending Approval").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Require attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${mockRequisitions.reduce((sum, r) => sum + r.totalAmount, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Pending requests
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Processing Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.3 days</div>
            <p className="text-xs text-muted-foreground">
              From request to approval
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
              placeholder="Search requisitions..." 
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
              <SelectItem value="Draft">Draft</SelectItem>
              <SelectItem value="Pending Approval">Pending Approval</SelectItem>
              <SelectItem value="Approved">Approved</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
              <SelectItem value="Converted">Converted</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Dialog open={isNewPROpen} onOpenChange={setIsNewPROpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Requisition
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Create New Purchase Requisition</DialogTitle>
              <DialogDescription>
                Submit a new purchase request for approval
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="quality">Quality</SelectItem>
                      <SelectItem value="production">Production</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="requiredDate">Required Date</Label>
                  <Input id="requiredDate" type="date" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="justification">Justification</Label>
                <Textarea 
                  id="justification" 
                  placeholder="Please provide business justification for this request..."
                  rows={3}
                />
              </div>
              
              <div className="space-y-4">
                <Label>Line Items</Label>
                <div className="border rounded-lg p-4 space-y-3">
                  <div className="grid grid-cols-12 gap-2 text-sm font-medium">
                    <div className="col-span-4">Item Description</div>
                    <div className="col-span-2">Quantity</div>
                    <div className="col-span-2">Unit</div>
                    <div className="col-span-3">Estimated Price</div>
                    <div className="col-span-1">Action</div>
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <Input className="col-span-4" placeholder="Item description..." />
                    <Input className="col-span-2" type="number" placeholder="Qty" />
                    <Select>
                      <SelectTrigger className="col-span-2">
                        <SelectValue placeholder="Unit" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ea">Each</SelectItem>
                        <SelectItem value="kg">Kilogram</SelectItem>
                        <SelectItem value="m">Meter</SelectItem>
                        <SelectItem value="box">Box</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input className="col-span-3" type="number" placeholder="0.00" />
                    <Button size="sm" variant="outline" className="col-span-1">
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsNewPROpen(false)}>
                Save as Draft
              </Button>
              <Button onClick={() => setIsNewPROpen(false)}>
                Submit for Approval
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Purchase Requisitions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Purchase Requisitions</CardTitle>
          <CardDescription>
            Recent purchase requests and their current status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PR Number</TableHead>
                <TableHead>Requested By</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Request Date</TableHead>
                <TableHead>Required Date</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequisitions.map((req) => (
                <TableRow key={req.id}>
                  <TableCell className="font-medium">{req.id}</TableCell>
                  <TableCell>{req.requestedBy}</TableCell>
                  <TableCell>{req.department}</TableCell>
                  <TableCell>{getStatusBadge(req.status)}</TableCell>
                  <TableCell>${req.totalAmount.toLocaleString()}</TableCell>
                  <TableCell>{req.requestDate}</TableCell>
                  <TableCell>{req.requiredDate}</TableCell>
                  <TableCell>{req.lineItems} items</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      {req.status === "Pending Approval" && (
                        <>
                          <Button size="sm" variant="outline">
                            <CheckCircle className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <XCircle className="h-3 w-3" />
                          </Button>
                        </>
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
