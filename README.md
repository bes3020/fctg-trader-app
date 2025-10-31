# Commodity Trading System

A comprehensive web application for commodity traders dealing with lumber and crane mats. Manage purchase orders, sales orders, rental orders, inventory tracking, and transportation load management - all in one powerful platform.

## Features

### Dashboard with Real-Time Alerts
- **Summary Statistics**: View counts for all orders, active loads, and inventory items at a glance
- **Action Items Panel**: Critical alerts for:
  - Late deliveries (with days overdue calculation)
  - Loads without assigned carrier and rate
  - Overdue shipments (pickup date passed but still scheduled)
  - Purchase orders on backorder
  - Low inventory items below reorder point

### Purchase Orders Module
- Create and manage purchase orders from suppliers
- Track order status through complete workflow (Draft → Submitted → Confirmed → In Transit → Received)
- Monitor backorder status
- Full CRUD operations with sortable, searchable list view

### Sales Orders Module
- Manage outgoing orders to customers
- Track scheduled vs. actual loads
- Monitor delivery dates and payment terms
- Link to associated loads for complete shipment tracking
- Status tracking: Draft → Confirmed → Ready to Ship → Partially Shipped → In Transit → Delivered

### Rental Orders Module
- Manage equipment rental agreements
- Calculate rental periods and rates
- Track rental start/end dates with minimum rental period enforcement
- Monitor active rentals and returns
- Status workflow: Draft → Confirmed → Active → Returned → Completed

### Inventory Management
- Track commodity stock levels and locations
- Automatic calculation of available quantity (On Hand - Reserved)
- Visual alerts for low stock (below reorder point)
- Multi-location warehouse tracking
- Trader assignment for accountability

### Load Management with Bulk Operations
- **Individual Load Creation**: Create single loads with detailed carrier information
- **Bulk Load Creation**: Create up to 1000 loads at once for large orders
  - Automatic sequential numbering (e.g., "1 of 500", "2 of 500")
  - Staggered pickup/delivery dates
  - Consistent carrier assignment across loads
- Track truck/trailer and driver information
- Monitor load status (Scheduled → In Transit → Delivered)
- Link loads to parent Sales or Rental orders

## Technology Stack

- **Frontend**: React 19 with TypeScript
- **UI Framework**: Tailwind CSS 4
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React hooks (useState, useEffect)
- **Data Persistence**: Browser localStorage API

## Architecture Highlights

### Type-Safe Design
- Comprehensive TypeScript interfaces for all data models
- Strict type checking for forms and API interactions
- Improved developer experience and fewer runtime errors

### Custom Hooks Layer
- `usePurchaseOrders`, `useSalesOrders`, `useRentalOrders`
- `useInventory`, `useLoads`
- `useDashboard` - aggregates data and generates real-time alerts
- Encapsulates business logic separate from UI components

### Storage Service
- Generic CRUD operations
- Bulk operations for performance
- Export/import capabilities for data backup
- Error handling and data validation

### Utility Functions
- ID generation (PO-#, SO-#, RO-#, LD-#, INV-#)
- Date calculations (overdue days, rental periods)
- Search and sort operations
- Form validation helpers
- Alert generation engine

### Reusable Component Library
- `Button`, `Modal`, `Input`, `Select`
- `Table` with sorting and inline editing
- `SearchBar` for instant filtering
- `StatusBadge` with color coding
- `StatCard` for dashboard metrics

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### First Time Setup

1. Start the development server with `npm run dev`
2. Open your browser to `http://localhost:5173`
3. Click the "Load Sample Data" button in the header to populate with example data
4. Explore the different modules using the navigation tabs

## Usage Guide

### Creating a New Sales Order

1. Navigate to "Sales Orders" tab
2. Click "New Sales Order" button
3. Fill in customer information, item details, and delivery date
4. Specify the number of scheduled loads
5. Click "Create Sales Order"

### Bulk Creating Loads

1. Navigate to "Loads" tab
2. Click "Bulk Create" button
3. Select the parent order (Sales or Rental)
4. Specify:
   - Number of loads to create (e.g., 500)
   - Starting load number
   - Days between loads (for staggered scheduling)
   - Carrier information
5. Click "Create X Loads"
6. All loads are created instantly with sequential numbering

### Monitoring Alerts

The Dashboard automatically scans all data and generates alerts for:
- **Late Deliveries**: Any order past its delivery date
- **Missing Carrier**: Loads without carrier name or rate
- **Overdue Shipments**: Loads with pickup date in the past but still "Scheduled"
- **Backorders**: Purchase orders marked as backorder
- **Low Inventory**: Items below their reorder point

### Managing Inventory

1. Navigate to "Inventory" tab
2. Add items with:
   - Item number and description
   - Quantity on hand and reserved
   - Warehouse location
   - Reorder point (triggers low stock alert)
3. The system automatically calculates available quantity
4. Low stock items are highlighted with red text and warning icon

## Data Model

### Purchase Order
- PO Number, Supplier, Item Details
- Quantity, Unit Price, Freight Cost
- Delivery Date & Address
- Status Workflow

### Sales Order
- SO Number, Customer, Item Details
- Scheduled Loads (planned vs actual)
- Customer PO, Payment Terms
- Shipping Method

### Rental Order
- RO Number, Customer, Item Details
- Rental Rate (per day)
- Start/End Dates, Minimum Period
- Freight for delivery AND return

### Inventory Item
- Item Number, Description
- Quantity On Hand, Reserved, Available
- Trader Assignment
- Warehouse Location
- Reorder Point

### Load
- Load Number (e.g., "1 of 150")
- Parent Order Reference (Sales or Rental)
- Carrier Name & Rate
- Truck/Trailer & Driver Info
- Pickup & Delivery Dates
- Status Tracking

## Business Rules

1. **Inventory**: Available = On Hand - Reserved
2. **Late Delivery Alert**: Delivery date < today AND status ≠ Delivered/Completed
3. **Missing Carrier Alert**: Load has no carrier name OR no carrier rate
4. **Overdue Shipment Alert**: Pickup date < today AND status = Scheduled
5. **Backorder Alert**: Purchase order status = Backorder
6. **Low Stock Alert**: Available Quantity < Reorder Point
7. **Minimum Rental Period**: Rental end date must be at least minimum days after start date
8. **Load Count Tracking**: Track actual loads created vs scheduled loads per order

## Performance Optimizations

- **Efficient Filtering**: Debounced search with multi-field matching
- **Smart Sorting**: In-memory sorting with direction toggle
- **Lazy Evaluation**: Alert generation only on Dashboard mount
- **Bulk Operations**: Create hundreds of loads in single transaction
- **Minimal Re-renders**: useCallback and useMemo hooks throughout
- **Optimized Storage**: JSON serialization with indexed localStorage

## Future Enhancements

Potential additions not in current build:
- User authentication and role-based permissions
- PDF report generation for orders and loads
- Email notifications for alerts
- Integration with accounting systems (QuickBooks, Xero)
- Real-time carrier tracking APIs
- Barcode scanning for inventory management
- Mobile app version (React Native)
- Advanced analytics and forecasting
- Multi-language support
- Cloud database synchronization

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

Requires modern browser with localStorage support and ES2020 features.

## Data Storage

All data is stored locally in your browser's localStorage. Data persists across sessions but is tied to the specific browser and device. To backup data, use the export function (coming soon).

## Contributing

This is a production-ready application built to specification. For customizations or enhancements, modify the source code in the `src/` directory.

## License

ISC

## Support

For issues, questions, or feature requests, please contact the development team or review the inline code documentation.

---

**Built for lumber and crane mat commodity traders**
