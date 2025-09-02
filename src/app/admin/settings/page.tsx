"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { 
  Settings,
  Building2,
  DollarSign,
  Shield,
  Mail,
  Database,
  Globe,
  Bell,
  Save,
  RefreshCw,
  CheckCircle,
  AlertTriangle
} from "lucide-react"

const systemStatus = [
  { service: "Database", status: "healthy", uptime: "99.9%", lastCheck: "2 mins ago" },
  { service: "Email Service", status: "healthy", uptime: "99.8%", lastCheck: "1 min ago" },
  { service: "Backup System", status: "warning", uptime: "95.2%", lastCheck: "5 mins ago" },
  { service: "API Gateway", status: "healthy", uptime: "99.9%", lastCheck: "30 secs ago" }
]

function getStatusBadge(status: string) {
  switch (status) {
    case "healthy":
      return <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3" />Healthy</Badge>
    case "warning":
      return <Badge variant="outline" className="gap-1"><AlertTriangle className="h-3 w-3" />Warning</Badge>
    case "error":
      return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" />Error</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

export default function SystemSettingsPage() {
  const [savedStatus, setSavedStatus] = useState<{ [key: string]: boolean }>({})

  const handleSave = (section: string) => {
    setSavedStatus({ ...savedStatus, [section]: true })
    setTimeout(() => {
      setSavedStatus({ ...savedStatus, [section]: false })
    }, 2000)
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
          <p className="text-muted-foreground">
            Configure system preferences, security, and operational settings
          </p>
        </div>
      </div>

      {/* System Status Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            System Status
          </CardTitle>
          <CardDescription>
            Current system health and service status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {systemStatus.map((service) => (
              <div key={service.service} className="space-y-2 p-4 border rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{service.service}</span>
                  {getStatusBadge(service.status)}
                </div>
                <div className="text-sm text-muted-foreground">
                  <div>Uptime: {service.uptime}</div>
                  <div>Last check: {service.lastCheck}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Settings Tabs */}
      <Tabs defaultValue="company" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="company">Company</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        {/* Company Settings */}
        <TabsContent value="company" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Company Information
              </CardTitle>
              <CardDescription>
                Basic company details and contact information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input id="companyName" defaultValue="NextGen Inventory Solutions" />
                </div>
                <div>
                  <Label htmlFor="companyCode">Company Code</Label>
                  <Input id="companyCode" defaultValue="NEXTGEN" />
                </div>
                <div>
                  <Label htmlFor="taxId">Tax ID / VAT Number</Label>
                  <Input id="taxId" defaultValue="123-45-6789" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" defaultValue="+1 (555) 123-4567" />
                </div>
              </div>
              <div>
                <Label htmlFor="address">Company Address</Label>
                <Textarea 
                  id="address" 
                  defaultValue="123 Business Avenue, Suite 100&#10;Tech City, TC 12345&#10;United States"
                  rows={3}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleSave('company')}>
                  <Save className="h-4 w-4 mr-2" />
                  {savedStatus.company ? 'Saved!' : 'Save Changes'}
                </Button>
                <Button variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financial Settings */}
        <TabsContent value="financial" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Financial Configuration
              </CardTitle>
              <CardDescription>
                Currency, costing methods, and financial parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="baseCurrency">Base Currency</Label>
                  <Select defaultValue="PHP">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PHP">PHP - Philippine Peso</SelectItem>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="GBP">GBP - British Pound</SelectItem>
                      <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="costingMethod">Inventory Costing Method</Label>
                  <Select defaultValue="FIFO">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="FIFO">FIFO (First In, First Out)</SelectItem>
                      <SelectItem value="LIFO">LIFO (Last In, First Out)</SelectItem>
                      <SelectItem value="WAC">WAC (Weighted Average Cost)</SelectItem>
                      <SelectItem value="SPECIFIC">Specific Identification</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="fiscalYear">Fiscal Year Start</Label>
                  <Select defaultValue="january">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="january">January</SelectItem>
                      <SelectItem value="april">April</SelectItem>
                      <SelectItem value="july">July</SelectItem>
                      <SelectItem value="october">October</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="taxRate">Default Tax Rate (%)</Label>
                  <Input id="taxRate" type="number" step="0.01" defaultValue="8.25" />
                </div>
              </div>
              <Separator />
              <div className="space-y-4">
                <h4 className="text-sm font-medium">Approval Thresholds</h4>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="poThreshold">Purchase Order Approval ($)</Label>
                    <Input id="poThreshold" type="number" defaultValue="10000" />
                  </div>
                  <div>
                    <Label htmlFor="adjustmentThreshold">Inventory Adjustment ($)</Label>
                    <Input id="adjustmentThreshold" type="number" defaultValue="5000" />
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleSave('financial')}>
                  <Save className="h-4 w-4 mr-2" />
                  {savedStatus.financial ? 'Saved!' : 'Save Changes'}
                </Button>
                <Button variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security & Access Control
              </CardTitle>
              <CardDescription>
                User authentication, permissions, and security policies
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">
                      Require 2FA for all user accounts
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Session Timeout</Label>
                    <p className="text-sm text-muted-foreground">
                      Auto-logout after inactivity
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>IP Whitelisting</Label>
                    <p className="text-sm text-muted-foreground">
                      Restrict access to specific IP addresses
                    </p>
                  </div>
                  <Switch />
                </div>
              </div>
              <Separator />
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                  <Input id="sessionTimeout" type="number" defaultValue="30" />
                </div>
                <div>
                  <Label htmlFor="passwordMinLength">Minimum Password Length</Label>
                  <Input id="passwordMinLength" type="number" defaultValue="8" />
                </div>
                <div>
                  <Label htmlFor="loginAttempts">Max Login Attempts</Label>
                  <Input id="loginAttempts" type="number" defaultValue="5" />
                </div>
                <div>
                  <Label htmlFor="lockoutDuration">Lockout Duration (minutes)</Label>
                  <Input id="lockoutDuration" type="number" defaultValue="15" />
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleSave('security')}>
                  <Save className="h-4 w-4 mr-2" />
                  {savedStatus.security ? 'Saved!' : 'Save Changes'}
                </Button>
                <Button variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Settings
              </CardTitle>
              <CardDescription>
                Configure email alerts and system notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Low Stock Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Email when inventory falls below reorder point
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Purchase Order Approvals</Label>
                    <p className="text-sm text-muted-foreground">
                      Notify approvers of pending purchase orders
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Shipment Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Updates on incoming and outgoing shipments
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Quality Control Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Notify when QC inspections fail
                    </p>
                  </div>
                  <Switch />
                </div>
              </div>
              <Separator />
              <div className="space-y-4">
                <div>
                  <Label htmlFor="smtpServer">SMTP Server</Label>
                  <Input id="smtpServer" defaultValue="smtp.company.com" />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="smtpPort">SMTP Port</Label>
                    <Input id="smtpPort" defaultValue="587" />
                  </div>
                  <div>
                    <Label htmlFor="fromEmail">From Email Address</Label>
                    <Input id="fromEmail" type="email" defaultValue="noreply@nextgen.com" />
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleSave('notifications')}>
                  <Save className="h-4 w-4 mr-2" />
                  {savedStatus.notifications ? 'Saved!' : 'Save Changes'}
                </Button>
                <Button variant="outline">
                  <Mail className="h-4 w-4 mr-2" />
                  Test Email
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integration Settings */}
        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                External Integrations
              </CardTitle>
              <CardDescription>
                Configure connections to external systems and APIs
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">ERP Integration</h4>
                    <Badge variant="secondary">Connected</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Sync with enterprise resource planning system
                  </p>
                  <div className="grid gap-2 md:grid-cols-2">
                    <Input placeholder="API Endpoint" defaultValue="https://erp.company.com/api" />
                    <Input placeholder="API Key" type="password" defaultValue="••••••••••••" />
                  </div>
                </div>
                
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">E-commerce Platform</h4>
                    <Badge variant="outline">Not Connected</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Sync inventory with online store
                  </p>
                  <div className="grid gap-2 md:grid-cols-2">
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Platform" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="shopify">Shopify</SelectItem>
                        <SelectItem value="woocommerce">WooCommerce</SelectItem>
                        <SelectItem value="magento">Magento</SelectItem>
                        <SelectItem value="bigcommerce">BigCommerce</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input placeholder="Store URL" />
                  </div>
                </div>
                
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Accounting Software</h4>
                    <Badge variant="secondary">Connected</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Financial data synchronization
                  </p>
                  <div className="grid gap-2 md:grid-cols-2">
                    <Select defaultValue="quickbooks">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="quickbooks">QuickBooks</SelectItem>
                        <SelectItem value="xero">Xero</SelectItem>
                        <SelectItem value="sage">Sage</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input placeholder="Account ID" defaultValue="QB-12345" />
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleSave('integrations')}>
                  <Save className="h-4 w-4 mr-2" />
                  {savedStatus.integrations ? 'Saved!' : 'Save Changes'}
                </Button>
                <Button variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Test Connections
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Settings */}
        <TabsContent value="system" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                System Configuration
              </CardTitle>
              <CardDescription>
                System maintenance, backup settings, and performance options
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Automatic Backups</Label>
                    <p className="text-sm text-muted-foreground">
                      Daily automated database backups
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>System Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground">
                      Enable maintenance mode for updates
                    </p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Performance Monitoring</Label>
                    <p className="text-sm text-muted-foreground">
                      Track system performance metrics
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
              <Separator />
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="backupRetention">Backup Retention (days)</Label>
                  <Input id="backupRetention" type="number" defaultValue="30" />
                </div>
                <div>
                  <Label htmlFor="logLevel">System Log Level</Label>
                  <Select defaultValue="info">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="debug">Debug</SelectItem>
                      <SelectItem value="info">Info</SelectItem>
                      <SelectItem value="warning">Warning</SelectItem>
                      <SelectItem value="error">Error</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="maxFileSize">Max Upload Size (MB)</Label>
                  <Input id="maxFileSize" type="number" defaultValue="50" />
                </div>
                <div>
                  <Label htmlFor="timeZone">System Time Zone</Label>
                  <Select defaultValue="america/new_york">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="america/new_york">Eastern Time</SelectItem>
                      <SelectItem value="america/chicago">Central Time</SelectItem>
                      <SelectItem value="america/denver">Mountain Time</SelectItem>
                      <SelectItem value="america/los_angeles">Pacific Time</SelectItem>
                      <SelectItem value="utc">UTC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleSave('system')}>
                  <Save className="h-4 w-4 mr-2" />
                  {savedStatus.system ? 'Saved!' : 'Save Changes'}
                </Button>
                <Button variant="outline">
                  <Database className="h-4 w-4 mr-2" />
                  Run Backup
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
