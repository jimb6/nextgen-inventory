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
  Eye,
  Filter,
  ListChecks,
  TrendingUp
} from "lucide-react"

const mockRFQs = [
  {
    id: "RFQ-2025-0001",
    requester: "John Smith",
    department: "IT",
    status: "Open",
    totalAmount: 12000.00,
    requestDate: "2025-08-10",
    quotes: 3,
    suppliers: ["TechSupply Corp", "Industrial Parts Ltd", "Quality Materials Inc"],
    winner: "TechSupply Corp"
  },
  {
    id: "RFQ-2025-0002",
    requester: "Emily Davis",
    department: "Manufacturing",
    status: "Closed",
    totalAmount: 8750.50,
    requestDate: "2025-08-09",
    quotes: 2,
    suppliers: ["Industrial Parts Ltd", "Quality Materials Inc"],
    winner: "Quality Materials Inc"
  },
  {
    id: "RFQ-2025-0003",
    requester: "Robert Chen",
    department: "Maintenance",
    status: "Pending",
    totalAmount: 2250.00,
    requestDate: "2025-08-08",
    quotes: 1,
    suppliers: ["TechSupply Corp"],
    winner: ""
  }
]

function getStatusBadge(status: string) {
  switch (status) {
    case "Open":
      return <Badge variant="default" className="gap-1"><ListChecks className="h-3 w-3" />Open</Badge>
    case "Closed":
      return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" />Closed</Badge>
    case "Pending":
      return <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" />Pending</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

export default function RFQManagementPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dialogOpen, setDialogOpen] = useState(false)

  const filteredRFQs = mockRFQs.filter(rfq => {
    const matchesSearch = rfq.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rfq.requester.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rfq.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || rfq.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">RFQ Management</h1>
          <p className="text-muted-foreground">
            Manage requests for quotations and compare supplier quotes
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total RFQs</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockRFQs.length}</div>
            <p className="text-xs text-muted-foreground">
              Active requests
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open RFQs</CardTitle>
            <ListChecks className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockRFQs.filter(r => r.status === "Open").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Awaiting quotes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${mockRFQs.reduce((sum, r) => sum + r.totalAmount, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Estimated value
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Quotes</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(mockRFQs.reduce((sum, r) => sum + r.quotes, 0) / mockRFQs.length).toFixed(1)}
            </div>
            <p className="text-xs text-muted-foreground">
              Per RFQ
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
              placeholder="Search RFQs..."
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
              <SelectItem value="Open">Open</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Closed">Closed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New RFQ
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create RFQ</DialogTitle>
              <DialogDescription>Fill in the details to create a new request for quotation.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div>
                <Label htmlFor="requester">Requester</Label>
                <Input id="requester" placeholder="Requester name" />
              </div>
              <div>
                <Label htmlFor="department">Department</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="suppliers">Suppliers</Label>
                <Textarea id="suppliers" placeholder="List suppliers separated by commas" />
              </div>
              <div>
                <Label htmlFor="amount">Estimated Total Amount</Label>
                <Input id="amount" type="number" placeholder="Amount" />
              </div>
              <Button type="submit">Create RFQ</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* RFQ Table */}
      <Card>
        <CardHeader>
          <CardTitle>Request for Quotations</CardTitle>
          <CardDescription>
            View and manage all RFQ requests and their quotations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Requester</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Quotes</TableHead>
                <TableHead>Suppliers</TableHead>
                <TableHead>Winner</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRFQs.map(rfq => (
                <TableRow key={rfq.id}>
                  <TableCell className="font-mono font-semibold">{rfq.id}</TableCell>
                  <TableCell>{rfq.requester}</TableCell>
                  <TableCell>{rfq.department}</TableCell>
                  <TableCell>{getStatusBadge(rfq.status)}</TableCell>
                  <TableCell>{rfq.quotes}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate">{rfq.suppliers.join(", ")}</div>
                  </TableCell>
                  <TableCell>{rfq.winner || <span className="text-gray-400">-</span>}</TableCell>
                  <TableCell>{rfq.requestDate}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="sm"><FileText className="h-4 w-4" /></Button>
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
