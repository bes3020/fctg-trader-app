// Core data types for the commodity trading system

export type OrderStatus =
  | 'Draft'
  | 'Submitted'
  | 'Confirmed'
  | 'In Transit'
  | 'Backorder'
  | 'Received'
  | 'Ready to Ship'
  | 'Partially Shipped'
  | 'Delivered'
  | 'Active'
  | 'Returned'
  | 'Completed';

export type LoadStatus = 'Scheduled' | 'In Transit' | 'Delivered' | 'Cancelled';

export type OrderType = 'Sales' | 'Rental';

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierName: string;
  itemNumber: string;
  itemDescription: string;
  quantity: number;
  unitOfMeasure: string;
  unitPrice: number;
  freightCost: number;
  deliveryDate: string;
  deliveryAddress: string;
  status: OrderStatus;
  createdDate: string;
}

export interface SalesOrder {
  id: string;
  soNumber: string;
  customerId: string;
  customerName: string;
  itemNumber: string;
  itemDescription: string;
  quantity: number;
  unitOfMeasure: string;
  unitPrice: number;
  freightCost: number;
  deliveryDate: string;
  deliveryAddress: string;
  scheduledLoads: number;
  customerPONumber: string;
  paymentTerms: string;
  shippingMethod: string;
  status: OrderStatus;
  orderType: 'Sales';
  createdDate: string;
}

export interface RentalOrder {
  id: string;
  roNumber: string;
  customerId: string;
  customerName: string;
  itemNumber: string;
  itemDescription: string;
  quantity: number;
  unitOfMeasure: string;
  rentalRate: number;
  freightCost: number;
  rentalStartDate: string;
  rentalEndDate: string;
  minimumRentalPeriod: number;
  deliveryAddress: string;
  scheduledLoads: number;
  customerPONumber: string;
  paymentTerms: string;
  shippingMethod: string;
  status: OrderStatus;
  orderType: 'Rental';
  createdDate: string;
}

export interface InventoryItem {
  id: string;
  inventoryId: string;
  itemNumber: string;
  itemDescription: string;
  quantityOnHand: number;
  quantityReserved: number;
  quantityAvailable: number;
  unitOfMeasure: string;
  traderId: string;
  warehouseCity: string;
  warehouseState: string;
  reorderPoint: number;
}

export interface Load {
  id: string;
  loadId: string;
  orderId: string;
  orderType: OrderType;
  loadNumber: string;
  carrierName: string;
  carrierRate: number;
  truckTrailerInfo: string;
  driverInfo: string;
  pickupDate: string;
  deliveryDate: string;
  status: LoadStatus;
}

export interface Alert {
  id: string;
  type: 'late-delivery' | 'missing-carrier' | 'overdue-shipment' | 'backorder' | 'low-inventory';
  severity: 'critical' | 'warning' | 'info';
  message: string;
  reference: string;
  referenceId: string;
}

export interface DashboardStats {
  totalPurchaseOrders: number;
  totalSalesOrders: number;
  totalRentalOrders: number;
  activeLoads: number;
  inventoryItems: number;
}

// Form data types (for new/edit operations)
export type PurchaseOrderFormData = Omit<PurchaseOrder, 'id' | 'poNumber' | 'createdDate'>;
export type SalesOrderFormData = Omit<SalesOrder, 'id' | 'soNumber' | 'createdDate' | 'orderType'>;
export type RentalOrderFormData = Omit<RentalOrder, 'id' | 'roNumber' | 'createdDate' | 'orderType'>;
export type InventoryItemFormData = Omit<InventoryItem, 'id' | 'inventoryId' | 'quantityAvailable'>;
export type LoadFormData = Omit<Load, 'id' | 'loadId'>;

// Filter and sort types
export interface FilterOptions {
  searchTerm?: string;
  status?: OrderStatus | LoadStatus;
  dateFrom?: string;
  dateTo?: string;
}

export type SortDirection = 'asc' | 'desc';

export interface SortOptions {
  field: string;
  direction: SortDirection;
}
