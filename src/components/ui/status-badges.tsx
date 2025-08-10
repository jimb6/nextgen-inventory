import { Badge } from "@/components/ui/badge"
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  FileText, 
  Send, 
  Truck, 
  AlertTriangle,
  Package,
  Eye
} from "lucide-react"

// Purchase Requisition Status Components
export const PRStatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case "Draft":
      return <Badge variant="outline" className="gap-1"><FileText className="h-3 w-3" />{status}</Badge>
    case "Submitted":
      return <Badge variant="secondary" className="gap-1"><Send className="h-3 w-3" />{status}</Badge>
    case "Pending Approval":
      return <Badge variant="secondary" className="gap-1"><Clock className="h-3 w-3" />{status}</Badge>
    case "Approved":
      return <Badge variant="default" className="gap-1 bg-green-600"><CheckCircle className="h-3 w-3" />{status}</Badge>
    case "Rejected":
      return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" />{status}</Badge>
    case "Converted":
      return <Badge variant="outline" className="gap-1"><CheckCircle className="h-3 w-3" />{status}</Badge>
    case "Partially Converted":
      return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" />{status}</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

// Purchase Order Status Components
export const POStatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case "Draft":
      return <Badge variant="outline" className="gap-1"><FileText className="h-3 w-3" />{status}</Badge>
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

// Goods Receipt Status Components
export const GRNStatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case "Draft":
      return <Badge variant="outline" className="gap-1"><FileText className="h-3 w-3" />{status}</Badge>
    case "Posted":
      return <Badge variant="default" className="gap-1 bg-green-600"><CheckCircle className="h-3 w-3" />{status}</Badge>
    case "Adjusted":
      return <Badge variant="secondary" className="gap-1"><AlertTriangle className="h-3 w-3" />{status}</Badge>
    case "Pending QC":
      return <Badge variant="secondary" className="gap-1 bg-yellow-600 text-white"><AlertTriangle className="h-3 w-3" />{status}</Badge>
    case "Rejected":
      return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" />{status}</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

// Quality Control Status Components
export const QCStatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case "Pending":
      return <Badge variant="secondary" className="gap-1"><Clock className="h-3 w-3" />{status}</Badge>
    case "In Progress":
      return <Badge variant="secondary" className="gap-1 bg-blue-600 text-white"><Eye className="h-3 w-3" />{status}</Badge>
    case "Accepted":
      return <Badge variant="default" className="gap-1 bg-green-600"><CheckCircle className="h-3 w-3" />{status}</Badge>
    case "Rejected":
      return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" />{status}</Badge>
    case "Quarantine":
      return <Badge variant="secondary" className="gap-1 bg-orange-600 text-white"><AlertTriangle className="h-3 w-3" />{status}</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

// Inventory Status Components
export const InventoryStatusBadge = ({ onHand, reorderPoint }: { onHand: number; reorderPoint: number }) => {
  if (onHand === 0) {
    return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" />Out of Stock</Badge>
  } else if (onHand <= reorderPoint) {
    return <Badge variant="secondary" className="gap-1 bg-orange-600 text-white"><AlertTriangle className="h-3 w-3" />Low Stock</Badge>
  } else {
    return <Badge variant="default" className="gap-1 bg-green-600"><Package className="h-3 w-3" />In Stock</Badge>
  }
}

// Transfer Order Status Components
export const TransferStatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case "Planned":
      return <Badge variant="outline" className="gap-1"><FileText className="h-3 w-3" />{status}</Badge>
    case "Shipped":
      return <Badge variant="secondary" className="gap-1 bg-blue-600 text-white"><Truck className="h-3 w-3" />{status}</Badge>
    case "In Transit":
      return <Badge variant="secondary" className="gap-1 bg-purple-600 text-white"><Truck className="h-3 w-3" />{status}</Badge>
    case "Received":
      return <Badge variant="default" className="gap-1 bg-green-600"><CheckCircle className="h-3 w-3" />{status}</Badge>
    case "Closed":
      return <Badge variant="outline" className="gap-1"><CheckCircle className="h-3 w-3" />{status}</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

// RFQ Status Components
export const RFQStatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case "Open":
      return <Badge variant="secondary" className="gap-1"><Clock className="h-3 w-3" />{status}</Badge>
    case "Quoted":
      return <Badge variant="secondary" className="gap-1 bg-blue-600 text-white"><Eye className="h-3 w-3" />{status}</Badge>
    case "Awarded":
      return <Badge variant="default" className="gap-1 bg-green-600"><CheckCircle className="h-3 w-3" />{status}</Badge>
    case "Closed":
      return <Badge variant="outline" className="gap-1"><CheckCircle className="h-3 w-3" />{status}</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

// Invoice Status Components  
export const InvoiceStatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case "Received":
      return <Badge variant="secondary" className="gap-1"><FileText className="h-3 w-3" />{status}</Badge>
    case "Matched":
      return <Badge variant="default" className="gap-1 bg-blue-600"><CheckCircle className="h-3 w-3" />{status}</Badge>
    case "Exception":
      return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" />{status}</Badge>
    case "Approved":
      return <Badge variant="default" className="gap-1 bg-green-600"><CheckCircle className="h-3 w-3" />{status}</Badge>
    case "Paid":
      return <Badge variant="outline" className="gap-1"><CheckCircle className="h-3 w-3" />{status}</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

// Priority Badges
export const PriorityBadge = ({ priority }: { priority: "low" | "medium" | "high" | "critical" }) => {
  switch (priority) {
    case "low":
      return <Badge variant="outline" className="gap-1">Low</Badge>
    case "medium":
      return <Badge variant="secondary" className="gap-1">Medium</Badge>
    case "high":
      return <Badge variant="destructive" className="gap-1">High</Badge>
    case "critical":
      return <Badge variant="destructive" className="gap-1 bg-red-700">Critical</Badge>
    default:
      return <Badge variant="outline">{priority}</Badge>
  }
}
