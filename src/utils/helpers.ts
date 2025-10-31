// Utility functions for the trading system

import type {
  PurchaseOrder,
  SalesOrder,
  RentalOrder,
  Load,
  InventoryItem,
  Alert
} from '../types';

// ID Generation
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const generatePONumber = (): string => {
  return `PO-${Date.now()}`;
};

export const generateSONumber = (): string => {
  return `SO-${Date.now()}`;
};

export const generateRONumber = (): string => {
  return `RO-${Date.now()}`;
};

export const generateInventoryId = (): string => {
  return `INV-${Date.now()}`;
};

export const generateLoadId = (): string => {
  return `LD-${Date.now()}`;
};

// Date utilities
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const isDatePast = (dateString: string): boolean => {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
};

export const getDaysOverdue = (dateString: string): number => {
  const date = new Date(dateString);
  const today = new Date();
  const diffTime = today.getTime() - date.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
};

export const calculateRentalDays = (startDate: string, endDate: string): number => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = end.getTime() - start.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
};

// Calculation utilities
export const calculateInventoryAvailable = (
  onHand: number,
  reserved: number
): number => {
  return Math.max(0, onHand - reserved);
};

export const calculateTotalValue = (quantity: number, unitPrice: number): number => {
  return quantity * unitPrice;
};

export const calculateTotalCost = (
  quantity: number,
  unitPrice: number,
  freightCost: number
): number => {
  return quantity * unitPrice + freightCost;
};

// Alert generation
export const generateAlerts = (
  purchaseOrders: PurchaseOrder[],
  salesOrders: SalesOrder[],
  rentalOrders: RentalOrder[],
  loads: Load[],
  inventory: InventoryItem[]
): Alert[] => {
  const alerts: Alert[] = [];

  // Late deliveries - Sales Orders
  salesOrders.forEach(order => {
    if (
      isDatePast(order.deliveryDate) &&
      order.status !== 'Delivered' &&
      order.status !== 'Completed'
    ) {
      const daysOverdue = getDaysOverdue(order.deliveryDate);
      alerts.push({
        id: generateId(),
        type: 'late-delivery',
        severity: 'critical',
        message: `Sales Order ${order.soNumber} is ${daysOverdue} days overdue`,
        reference: 'Sales Order',
        referenceId: order.id,
      });
    }
  });

  // Late deliveries - Rental Orders
  rentalOrders.forEach(order => {
    if (
      isDatePast(order.rentalStartDate) &&
      order.status !== 'Active' &&
      order.status !== 'Completed' &&
      order.status !== 'Returned'
    ) {
      const daysOverdue = getDaysOverdue(order.rentalStartDate);
      alerts.push({
        id: generateId(),
        type: 'late-delivery',
        severity: 'critical',
        message: `Rental Order ${order.roNumber} start date is ${daysOverdue} days overdue`,
        reference: 'Rental Order',
        referenceId: order.id,
      });
    }
  });

  // Loads without carrier or rate
  loads.forEach(load => {
    if (!load.carrierName || !load.carrierRate || load.carrierRate <= 0) {
      alerts.push({
        id: generateId(),
        type: 'missing-carrier',
        severity: 'critical',
        message: `Load ${load.loadNumber} is missing carrier information`,
        reference: 'Load',
        referenceId: load.id,
      });
    }
  });

  // Overdue shipments
  loads.forEach(load => {
    if (isDatePast(load.pickupDate) && load.status === 'Scheduled') {
      const daysOverdue = getDaysOverdue(load.pickupDate);
      alerts.push({
        id: generateId(),
        type: 'overdue-shipment',
        severity: 'critical',
        message: `Load ${load.loadNumber} pickup date passed ${daysOverdue} days ago but still scheduled`,
        reference: 'Load',
        referenceId: load.id,
      });
    }
  });

  // Purchase orders on backorder
  purchaseOrders.forEach(order => {
    if (order.status === 'Backorder') {
      alerts.push({
        id: generateId(),
        type: 'backorder',
        severity: 'warning',
        message: `Purchase Order ${order.poNumber} is on backorder`,
        reference: 'Purchase Order',
        referenceId: order.id,
      });
    }
  });

  // Low inventory
  inventory.forEach(item => {
    if (item.quantityAvailable < item.reorderPoint) {
      alerts.push({
        id: generateId(),
        type: 'low-inventory',
        severity: 'warning',
        message: `Inventory ${item.itemNumber} - ${item.itemDescription} is below reorder point`,
        reference: 'Inventory',
        referenceId: item.id,
      });
    }
  });

  return alerts;
};

// Search and filter utilities
export const searchItems = <T extends Record<string, any>>(
  items: T[],
  searchTerm: string,
  searchFields: (keyof T)[]
): T[] => {
  if (!searchTerm.trim()) return items;

  const lowerSearchTerm = searchTerm.toLowerCase();

  return items.filter(item =>
    searchFields.some(field => {
      const value = item[field];
      if (value == null) return false;
      return String(value).toLowerCase().includes(lowerSearchTerm);
    })
  );
};

export const sortItems = <T extends Record<string, any>>(
  items: T[],
  field: keyof T,
  direction: 'asc' | 'desc'
): T[] => {
  return [...items].sort((a, b) => {
    const aVal = a[field];
    const bVal = b[field];

    if (aVal == null && bVal == null) return 0;
    if (aVal == null) return 1;
    if (bVal == null) return -1;

    let comparison = 0;

    if (typeof aVal === 'string' && typeof bVal === 'string') {
      comparison = aVal.localeCompare(bVal);
    } else if (typeof aVal === 'number' && typeof bVal === 'number') {
      comparison = aVal - bVal;
    } else {
      comparison = String(aVal).localeCompare(String(bVal));
    }

    return direction === 'asc' ? comparison : -comparison;
  });
};

// Validation utilities
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isPositiveNumber = (value: number): boolean => {
  return !isNaN(value) && value > 0;
};

export const isNonNegativeNumber = (value: number): boolean => {
  return !isNaN(value) && value >= 0;
};

export const isValidDate = (dateString: string): boolean => {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
};

export const isEndDateAfterStartDate = (startDate: string, endDate: string): boolean => {
  return new Date(endDate) >= new Date(startDate);
};
