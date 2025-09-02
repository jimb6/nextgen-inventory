import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { 
  Package, 
  ShoppingCart, 
  Truck, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown,
  Clock,
  CheckCircle,
  XCircle,
  Eye
} from "lucide-react"

export default function Dashboard() {
  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your inventory operations
          </p>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Inventory Value
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₱2,847,320</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +2.1%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Open Purchase Orders
            </CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">247</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600 flex items-center gap-1">
                <TrendingDown className="h-3 w-3" />
                -5.2%
              </span>
              from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Receipts
            </CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-orange-600 flex items-center gap-1">
                <Clock className="h-3 w-3" />
                12 overdue
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Low Stock Items
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600">
                Critical: 8 items
              </span>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Alerts */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest inventory transactions and approvals
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  id: "PR-2024-001234",
                  type: "Purchase Requisition",
                  status: "Approved",
                  amount: "₱15,420",
                  time: "2 hours ago",
                  icon: CheckCircle,
                  statusColor: "text-green-600"
                },
                {
                  id: "PO-2024-005678",
                  type: "Purchase Order",
                  status: "Pending Approval",
                  amount: "₱8,750",
                  time: "4 hours ago",
                  icon: Clock,
                  statusColor: "text-orange-600"
                },
                {
                  id: "GRN-2024-009876",
                  type: "Goods Receipt",
                  status: "Completed",
                  amount: "285 units",
                  time: "6 hours ago",
                  icon: CheckCircle,
                  statusColor: "text-green-600"
                },
                {
                  id: "RFQ-2024-001122",
                  type: "RFQ Response",
                  status: "Quote Received",
                  amount: "₱22,100",
                  time: "1 day ago",
                  icon: Eye,
                  statusColor: "text-blue-600"
                },
                {
                  id: "QC-2024-003344",
                  type: "Quality Control",
                  status: "Failed",
                  amount: "Lot #LT-4455",
                  time: "1 day ago",
                  icon: XCircle,
                  statusColor: "text-red-600"
                }
              ].map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <activity.icon className={`h-5 w-5 ${activity.statusColor}`} />
                    <div>
                      <p className="font-medium">{activity.id}</p>
                      <p className="text-sm text-muted-foreground">{activity.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={activity.status === "Failed" ? "destructive" : activity.status === "Pending Approval" ? "secondary" : "default"}>
                      {activity.status}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{activity.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Action Items</CardTitle>
            <CardDescription>
              Items requiring your attention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  title: "Approve Purchase Requisitions",
                  count: 12,
                  priority: "high",
                  description: "Pending manager approval"
                },
                {
                  title: "Review Low Stock Items", 
                  count: 34,
                  priority: "medium",
                  description: "Below reorder point"
                },
                {
                  title: "Complete Cycle Counts",
                  count: 8,
                  priority: "medium", 
                  description: "Scheduled for this week"
                },
                {
                  title: "Process Quality Rejections",
                  count: 3,
                  priority: "high",
                  description: "Failed QC inspection"
                },
                {
                  title: "Update Supplier Prices",
                  count: 15,
                  priority: "low",
                  description: "Price lists expired"
                }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{item.title}</p>
                      <Badge variant={item.priority === "high" ? "destructive" : item.priority === "medium" ? "secondary" : "outline"}>
                        {item.count}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks and shortcuts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button className="h-16 flex-col gap-2">
              <ShoppingCart className="h-5 w-5" />
              New Purchase Order
            </Button>
            <Button variant="outline" className="h-16 flex-col gap-2">
              <Package className="h-5 w-5" />
              Receive Goods
            </Button>
            <Button variant="outline" className="h-16 flex-col gap-2">
              <Truck className="h-5 w-5" />
              Create Transfer
            </Button>
            <Button variant="outline" className="h-16 flex-col gap-2">
              <AlertTriangle className="h-5 w-5" />
              Stock Adjustment
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
