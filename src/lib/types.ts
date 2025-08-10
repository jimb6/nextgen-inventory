// Core entity types for the inventory system

// Purchase Requisition Types
export interface PurchaseRequisition {
  id: string;
  requestedBy: string;
  department: string;
  status: "Draft" | "Submitted" | "Pending Approval" | "Approved" | "Rejected" | "Converted" | "Partially Converted";
  totalAmount: number;
  requestDate: string;
  requiredDate: string;
  justification?: string;
  lineItems: PRLineItem[];
  approver?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PRLineItem {
  id: string;
  itemDescription: string;
  quantity: number;
  unitOfMeasure: string;
  estimatedPrice: number;
  lineTotal: number;
  convertedQty?: number;
  notes?: string;
}

// Purchase Order Types
export interface PurchaseOrder {
  id: string;
  supplier: Supplier;
  status: "Draft" | "Pending Approval" | "Approved" | "Sent" | "Acknowledged" | "Partially Received" | "Fully Received" | "Closed" | "Cancelled";
  totalAmount: number;
  orderDate: string;
  expectedDate: string;
  receivedAmount: number;
  lineItems: POLineItem[];
  buyer: string;
  terms: string;
  currency: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface POLineItem {
  id: string;
  sku?: string;
  itemDescription: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  receivedQty: number;
  deliveryDate: string;
  prLineId?: string;
}

// Supplier Types
export interface Supplier {
  id: string;
  name: string;
  code: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  address?: Address;
  paymentTerms: string;
  currency: string;
  isActive: boolean;
  rating?: number;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Goods Receipt Types
export interface GoodsReceipt {
  id: string;
  poNumber: string;
  supplier: Supplier;
  receivedDate: string;
  receivedBy: string;
  status: "Draft" | "Posted" | "Adjusted" | "Pending QC" | "Rejected";
  lineItems: GRNLineItem[];
  totalItems: number;
  totalValue: number;
  hasDiscrepancies: boolean;
  deliveryNote?: string;
  notes?: string;
  attachments?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface GRNLineItem {
  id: string;
  poLineId: string;
  sku?: string;
  description: string;
  orderedQty: number;
  receivedQty: number;
  unitPrice: number;
  condition: "Good" | "Damaged" | "Expired";
  lotNumber?: string;
  serialNumber?: string;
  expiryDate?: string;
  putawayLocation?: string;
}

// Inventory Types
export interface InventoryItem {
  sku: string;
  description: string;
  category: string;
  onHand: number;
  available: number;
  reserved: number;
  onOrder: number;
  reorderPoint: number;
  maxStock: number;
  unitCost: number;
  totalValue: number;
  warehouse: string;
  location: string;
  lastUpdated: string;
  status: "In Stock" | "Low Stock" | "Out of Stock";
  isLotTracked: boolean;
  isSerialTracked: boolean;
  hasExpiry: boolean;
}

export interface InventoryTransaction {
  id: string;
  type: "Receipt" | "Issue" | "Transfer" | "Adjustment" | "CountVariance" | "Kit" | "Assembly" | "Scrap";
  sku: string;
  quantity: number;
  unitCost?: number;
  totalCost?: number;
  fromLocation?: string;
  toLocation?: string;
  warehouse: string;
  documentId?: string;
  documentType?: string;
  reasonCode?: string;
  lotNumber?: string;
  serialNumber?: string;
  expiryDate?: string;
  userId: string;
  timestamp: string;
}

// Warehouse Types
export interface Warehouse {
  id: string;
  name: string;
  code: string;
  location: string;
  address?: Address;
  isActive: boolean;
  zones: Zone[];
}

export interface Zone {
  id: string;
  code: string;
  description: string;
  warehouseId: string;
  bins: Bin[];
}

export interface Bin {
  id: string;
  code: string;
  zoneId: string;
  capacity?: number;
  currentOccupancy?: number;
  isActive: boolean;
}

// Quality Control Types
export interface QualityOrder {
  id: string;
  grnId: string;
  sku: string;
  lotNumber?: string;
  status: "Pending" | "In Progress" | "Accepted" | "Rejected" | "Quarantine";
  inspectionPlan?: string;
  samplingQty?: number;
  testResults?: QCTestResult[];
  inspector?: string;
  inspectionDate?: string;
  disposition: "Accept" | "Reject" | "Quarantine" | "Rework";
  notes?: string;
  attachments?: string[];
}

export interface QCTestResult {
  testId: string;
  testName: string;
  expectedValue: string;
  actualValue: string;
  result: "Pass" | "Fail";
  notes?: string;
}

// Transfer Order Types
export interface TransferOrder {
  id: string;
  fromWarehouse: string;
  toWarehouse: string;
  status: "Planned" | "Shipped" | "In Transit" | "Received" | "Closed";
  transferDate: string;
  expectedDate: string;
  lineItems: TransferLineItem[];
  requestedBy: string;
  approvedBy?: string;
  shippedBy?: string;
  receivedBy?: string;
  notes?: string;
}

export interface TransferLineItem {
  id: string;
  sku: string;
  description: string;
  quantity: number;
  receivedQty?: number;
  fromLocation: string;
  toLocation?: string;
  lotNumber?: string;
  serialNumber?: string;
}

// RFQ Types
export interface RequestForQuotation {
  id: string;
  title: string;
  status: "Open" | "Quoted" | "Awarded" | "Closed";
  issueDate: string;
  dueDate: string;
  lineItems: RFQLineItem[];
  suppliers: string[];
  quotes: Quote[];
  buyer: string;
  notes?: string;
}

export interface RFQLineItem {
  id: string;
  itemDescription: string;
  quantity: number;
  unitOfMeasure: string;
  specifications?: string;
}

export interface Quote {
  id: string;
  rfqId: string;
  supplierId: string;
  lineItems: QuoteLineItem[];
  totalAmount: number;
  currency: string;
  validUntil: string;
  deliveryTerms?: string;
  paymentTerms?: string;
  notes?: string;
  isAwarded: boolean;
}

export interface QuoteLineItem {
  id: string;
  rfqLineId: string;
  unitPrice: number;
  lineTotal: number;
  deliveryDate: string;
  notes?: string;
}

// User and Role Types
export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  department: string;
  role: UserRole;
  isActive: boolean;
  approvalLimit?: number;
}

export interface UserRole {
  id: string;
  name: string;
  permissions: Permission[];
}

export interface Permission {
  module: string;
  action: "create" | "read" | "update" | "delete" | "approve";
}

// Common Types
export type Priority = "low" | "medium" | "high" | "critical";

export interface AuditTrail {
  id: string;
  entityType: string;
  entityId: string;
  action: string;
  userId: string;
  timestamp: string;
  oldValues?: Record<string, unknown>;
  newValues?: Record<string, unknown>;
}

export interface Attachment {
  id: string;
  filename: string;
  fileType: string;
  fileSize: number;
  uploadedBy: string;
  uploadedAt: string;
  url: string;
}
