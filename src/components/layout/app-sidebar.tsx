"use client"

import { ChevronUp, FileText, Home, Package, ShoppingCart, Truck, Warehouse, BarChart3, User2, Settings } from "lucide-react"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"

// Menu items organized by functional areas
const items = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home,
  },
  {
    title: "Procurement",
    icon: ShoppingCart,
    items: [
      {
        title: "Purchase Requisitions",
        url: "/procurement/requisitions",
        description: "Create and manage purchase requests"
      },
      {
        title: "Purchase Orders",
        url: "/procurement/orders",
        description: "Manage supplier orders"
      },
      {
        title: "RFQ Management",
        url: "/procurement/rfq",
        description: "Request for quotations"
      },
      {
        title: "Suppliers",
        url: "/procurement/suppliers",
        description: "Supplier management"
      },
    ],
  },
  {
    title: "Inventory",
    icon: Package,
    items: [
      {
        title: "Stock Overview",
        url: "/inventory/stock",
        description: "Current inventory levels"
      },
      {
        title: "Transfers",
        url: "/inventory/transfers",
        description: "Inter-warehouse transfers"
      },
      {
        title: "Adjustments",
        url: "/inventory/adjustments",
        description: "Stock adjustments"
      },
      {
        title: "Cycle Counts",
        url: "/inventory/cycle-counts",
        description: "Inventory counting"
      },
    ],
  },
  {
    title: "Warehouse",
    icon: Warehouse,
    items: [
      {
        title: "Receiving",
        url: "/warehouse/receiving",
        description: "Goods receipt notes"
      },
      {
        title: "Putaway",
        url: "/warehouse/putaway",
        description: "Stock putaway tasks"
      },
      {
        title: "Quality Control",
        url: "/warehouse/quality-control",
        description: "QC and inspection"
      },
      {
        title: "Returns",
        url: "/warehouse/returns",
        description: "RMA and RTV management"
      },
    ],
  },
  {
    title: "Logistics",
    icon: Truck,
    items: [
      {
        title: "ASN Management",
        url: "/logistics/asn",
        description: "Advanced shipping notices"
      },
      {
        title: "Shipping",
        url: "/logistics/shipping",
        description: "Outbound shipments"
      },
    ],
  },
  {
    title: "Reports",
    icon: BarChart3,
    items: [
      {
        title: "Inventory Reports",
        url: "/reports/inventory",
        description: "Stock and valuation reports"
      },
      {
        title: "Procurement Reports",
        url: "/reports/procurement",
        description: "Purchase and supplier reports"
      },
      {
        title: "Performance KPIs",
        url: "/reports/kpis",
        description: "Operational metrics"
      },
    ],
  },
]

const adminItems = [
  {
    title: "Master Data",
    url: "/admin/master-data",
    icon: FileText,
  },
  {
    title: "System Settings",
    url: "/admin/settings",
    icon: Settings,
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  // Check if a path is active
  const isActive = (url: string) => {
    if (url === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(url)
  }

  // Check if any sub-item in a group is active
  const hasActiveSubItem = (items?: Array<{ url: string }>) => {
    return items?.some(item => isActive(item.url)) || false
  }
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-4 py-2">
          <Package className="h-6 w-6" />
          <span className="font-semibold">NextGen Inventory</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  {item.items ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <SidebarMenuButton 
                          className={hasActiveSubItem(item.items) ? "bg-accent text-accent-foreground" : ""}
                        >
                          <item.icon />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent 
                        side="right" 
                        align="start" 
                        className="w-64"
                      >
                        {item.items.map((subItem) => (
                          <DropdownMenuItem 
                            key={subItem.title} 
                            asChild
                            className={isActive(subItem.url) ? "bg-accent" : ""}
                          >
                            <Link href={subItem.url} className="flex flex-col items-start gap-1">
                              <span className="font-medium">{subItem.title}</span>
                              <span className="text-xs text-muted-foreground">
                                {subItem.description}
                              </span>
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <SidebarMenuButton asChild isActive={isActive(item.url)}>
                      <Link href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Administration</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton>
                  <User2 /> Username
                  <ChevronUp className="ml-auto" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                className="w-[--radix-popper-anchor-width]"
              >
                <DropdownMenuItem>
                  <span>Account</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Billing</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
