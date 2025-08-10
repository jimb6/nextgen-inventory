# NextGen Inventory Management System

A comprehensive, modern inventory management system built with Next.js 15, TypeScript, and shadcn/ui components. This system implements the complete Procure-to-Pay (P2P) workflow with advanced features for warehouse management, quality control, and financial integration.

## 🌟 Features

### Core Inventory Management
- **Real-time Stock Tracking** - Monitor inventory levels across multiple warehouses
- **Multi-location Support** - Manage inventory across warehouses, zones, and bins
- **Lot & Serial Tracking** - Full traceability for regulated and high-value items
- **Expiry Date Management** - Handle perishable goods with FEFO logic
- **Stock Valuation** - Weighted Average and FIFO costing methods
- **Cycle Counting** - ABC analysis and variance management

### Procurement Workflow
- **Purchase Requisitions** - Create, approve, and track purchase requests
- **Purchase Orders** - Complete PO lifecycle from creation to receipt
- **RFQ Management** - Request for Quotations and supplier quote comparison
- **Supplier Management** - Comprehensive vendor relationship management
- **3-Way Matching** - PO/Receipt/Invoice matching with tolerance controls

### Warehouse Operations
- **Goods Receipt** - Receive against POs with lot/serial capture
- **Quality Control** - Inspection workflows with accept/reject/quarantine
- **Putaway Management** - Optimize storage with location rules
- **Transfer Orders** - Inter-warehouse and intra-warehouse movements
- **Returns Processing** - RMA (customer returns) and RTV (supplier returns)

### Advanced Features
- **ASN Integration** - Advanced Shipping Notice processing
- **Landed Cost Allocation** - Distribute freight, duty, and handling costs
- **Barcode Scanning** - Mobile-ready barcode capture (UI ready)
- **Approval Workflows** - Configurable approval thresholds and routing
- **Exception Management** - Handle variances, overages, and shortages
- **Audit Trail** - Complete transaction history and compliance tracking

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Development**: ESLint, TypeScript compiler

## 📋 System Requirements

- Node.js 18.x or later
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nextgen-inventory
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000` (or the port shown in terminal)

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── admin/
│   │   └── master-data/         # Master data management
│   ├── inventory/
│   │   └── stock/               # Stock overview and valuation
│   ├── procurement/
│   │   ├── requisitions/        # Purchase requisitions
│   │   └── orders/              # Purchase orders
│   ├── warehouse/
│   │   └── receiving/           # Goods receipt and receiving
│   ├── layout.tsx               # Root layout with sidebar
│   └── page.tsx                 # Dashboard home page
├── components/
│   ├── layout/
│   │   └── app-sidebar.tsx      # Main navigation sidebar
│   └── ui/                      # shadcn/ui components
│       ├── status-badges.tsx    # Status indicator components
│       └── [various].tsx        # Button, Card, Table, etc.
└── lib/
    ├── types.ts                 # TypeScript type definitions
    └── utils.ts                 # Utility functions
```

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the project root:
```env
# Add your environment variables here
# DATABASE_URL=
# API_BASE_URL=
# AUTH_SECRET=
```

### System Settings
Configure the system through the Master Data > Settings page:
- Default currency and costing method
- Approval thresholds and tolerances
- Workflow configurations
- Integration settings

## 📊 Key Workflows Implemented

### 1. Procure-to-Pay (P2P) Core
```
PR Creation → Approval → PO Generation → Supplier ACK → Goods Receipt → Invoice Matching → Payment
```

### 2. Inventory Operations
```
Receipt → QC Inspection → Putaway → Stock Management → Issues/Transfers → Replenishment
```

### 3. Status Model
Each document type has defined statuses with controlled transitions:
- **PR**: Draft → Submitted → Approved → Converted
- **PO**: Draft → Approved → Sent → Acknowledged → Received → Closed
- **GRN**: Draft → Posted → Adjusted
- **QC**: Pending → In Progress → Accepted/Rejected/Quarantine

## 🎯 Current Implementation Status

### ✅ Completed (Phase 1)
- [x] Dashboard with key metrics and activity feed
- [x] Purchase Requisition management
- [x] Purchase Order workflow
- [x] Warehouse receiving with GRN
- [x] Inventory stock overview and valuation
- [x] Master data management (Items, Suppliers, Warehouses)
- [x] Responsive UI with modern design
- [x] Status management and workflow controls
- [x] Search and filtering capabilities

### 🔄 In Development (Phase 2)
- [ ] RFQ management and quote comparison
- [ ] Quality control workflows
- [ ] Transfer order management
- [ ] Cycle counting and adjustments
- [ ] Landed cost allocation
- [ ] ASN processing
- [ ] Returns management (RMA/RTV)

### 📅 Planned (Phase 3)
- [ ] Barcode scanning integration
- [ ] Mobile warehouse app
- [ ] Advanced reporting and analytics
- [ ] EDI integration
- [ ] API integrations (ERP, Accounting)
- [ ] Role-based access control
- [ ] Audit trail and compliance features

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface using shadcn/ui
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Dark/Light Mode**: Automatic theme detection (configurable)
- **Intuitive Navigation**: Organized sidebar with grouped functionality
- **Status Indicators**: Color-coded badges for quick status recognition
- **Search & Filters**: Powerful filtering across all list views
- **Action-Oriented**: Quick actions and bulk operations
- **Form Validation**: Client-side validation with helpful error messages

## 🔐 Security & Compliance

The system is designed with security and compliance in mind:
- **Separation of Duties**: Request ≠ Approve ≠ Receive ≠ Pay
- **Approval Controls**: Configurable thresholds and routing
- **Audit Trail**: Immutable transaction logs
- **Data Validation**: Input validation and business rule enforcement
- **Tolerance Controls**: Prevent errors with configurable variances

## 📈 Performance & Scalability

- **Optimized Rendering**: Next.js App Router with streaming
- **Efficient State Management**: Minimal re-renders with React hooks
- **Lazy Loading**: Components loaded on demand
- **Responsive Images**: Optimized asset delivery
- **SEO Ready**: Server-side rendering for better performance

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For questions and support:
- Check the [Issues](../../issues) page for common problems
- Create a new issue for bugs or feature requests
- Review the documentation in the `/docs` folder

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Docker Deployment
```bash
docker build -t nextgen-inventory .
docker run -p 3000:3000 nextgen-inventory
```

### Vercel Deployment
This project is optimized for deployment on Vercel:
```bash
npm install -g vercel
vercel --prod
```

---

**NextGen Inventory** - Built with ❤️ using Next.js and modern web technologies.
