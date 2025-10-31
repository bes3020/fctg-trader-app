// Sample data generator for testing the trading system

import { storage, STORAGE_KEYS } from '../services/storage';
import {
  generateId,
  generatePONumber,
  generateSONumber,
  generateRONumber,
  generateInventoryId,
  generateLoadId,
} from './helpers';
import type {
  PurchaseOrder,
  SalesOrder,
  RentalOrder,
  InventoryItem,
  Load,
} from '../types';

export const generateSampleData = () => {
  // Clear existing data
  storage.clearAll();

  // Sample Purchase Orders
  const purchaseOrders: PurchaseOrder[] = [
    {
      id: generateId(),
      poNumber: generatePONumber(),
      supplierName: 'Pacific Lumber Co.',
      itemNumber: 'LBR-2X4-16',
      itemDescription: '2x4x16 Douglas Fir Lumber',
      quantity: 5000,
      unitOfMeasure: 'pieces',
      unitPrice: 8.50,
      freightCost: 1250.00,
      deliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      deliveryAddress: '123 Warehouse St, Portland, OR 97201',
      status: 'Confirmed',
      createdDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: generateId(),
      poNumber: generatePONumber(),
      supplierName: 'Mountain Timber Supply',
      itemNumber: 'MAT-48X8',
      itemDescription: '4x8 Crane Mats - Oak',
      quantity: 200,
      unitOfMeasure: 'pieces',
      unitPrice: 425.00,
      freightCost: 3500.00,
      deliveryDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      deliveryAddress: '456 Storage Yard, Seattle, WA 98101',
      status: 'Backorder',
      createdDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: generateId(),
      poNumber: generatePONumber(),
      supplierName: 'Northwest Plywood',
      itemNumber: 'PLY-3/4-4X8',
      itemDescription: '3/4" Plywood Sheets 4x8',
      quantity: 1000,
      unitOfMeasure: 'sheets',
      unitPrice: 42.00,
      freightCost: 850.00,
      deliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      deliveryAddress: '123 Warehouse St, Portland, OR 97201',
      status: 'In Transit',
      createdDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  // Sample Sales Orders
  const salesOrders: SalesOrder[] = [
    {
      id: generateId(),
      soNumber: generateSONumber(),
      customerId: 'CUST-001',
      customerName: 'ABC Construction',
      itemNumber: 'LBR-2X4-16',
      itemDescription: '2x4x16 Douglas Fir Lumber',
      quantity: 3000,
      unitOfMeasure: 'pieces',
      unitPrice: 12.50,
      freightCost: 2100.00,
      deliveryDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      deliveryAddress: '789 Construction Site, Tacoma, WA 98402',
      scheduledLoads: 3,
      customerPONumber: 'ABC-PO-2024-001',
      paymentTerms: 'Net 30',
      shippingMethod: 'Freight',
      status: 'Confirmed',
      orderType: 'Sales',
      createdDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: generateId(),
      soNumber: generateSONumber(),
      customerId: 'CUST-002',
      customerName: 'XYZ Builders',
      itemNumber: 'PLY-3/4-4X8',
      itemDescription: '3/4" Plywood Sheets 4x8',
      quantity: 500,
      unitOfMeasure: 'sheets',
      unitPrice: 58.00,
      freightCost: 750.00,
      deliveryDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      deliveryAddress: '321 Build Ave, Portland, OR 97203',
      scheduledLoads: 1,
      customerPONumber: 'XYZ-2024-045',
      paymentTerms: 'Net 15',
      shippingMethod: 'Freight',
      status: 'Ready to Ship',
      orderType: 'Sales',
      createdDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  // Sample Rental Orders
  const rentalOrders: RentalOrder[] = [
    {
      id: generateId(),
      roNumber: generateRONumber(),
      customerId: 'CUST-003',
      customerName: 'Heavy Equipment Co.',
      itemNumber: 'MAT-48X8',
      itemDescription: '4x8 Crane Mats - Oak',
      quantity: 50,
      unitOfMeasure: 'pieces',
      rentalRate: 15.00,
      freightCost: 1200.00,
      rentalStartDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      rentalEndDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      minimumRentalPeriod: 30,
      deliveryAddress: '555 Job Site Rd, Olympia, WA 98501',
      scheduledLoads: 2,
      customerPONumber: 'HEC-RENT-001',
      paymentTerms: 'Net 30',
      shippingMethod: 'Freight',
      status: 'Confirmed',
      orderType: 'Rental',
      createdDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  // Sample Inventory
  const inventory: InventoryItem[] = [
    {
      id: generateId(),
      inventoryId: generateInventoryId(),
      itemNumber: 'LBR-2X4-16',
      itemDescription: '2x4x16 Douglas Fir Lumber',
      quantityOnHand: 8000,
      quantityReserved: 3000,
      quantityAvailable: 5000,
      unitOfMeasure: 'pieces',
      traderId: 'TRD-001',
      warehouseCity: 'Portland',
      warehouseState: 'OR',
      reorderPoint: 2000,
    },
    {
      id: generateId(),
      inventoryId: generateInventoryId(),
      itemNumber: 'MAT-48X8',
      itemDescription: '4x8 Crane Mats - Oak',
      quantityOnHand: 150,
      quantityReserved: 50,
      quantityAvailable: 100,
      unitOfMeasure: 'pieces',
      traderId: 'TRD-002',
      warehouseCity: 'Seattle',
      warehouseState: 'WA',
      reorderPoint: 75,
    },
    {
      id: generateId(),
      inventoryId: generateInventoryId(),
      itemNumber: 'PLY-3/4-4X8',
      itemDescription: '3/4" Plywood Sheets 4x8',
      quantityOnHand: 600,
      quantityReserved: 500,
      quantityAvailable: 100,
      unitOfMeasure: 'sheets',
      traderId: 'TRD-001',
      warehouseCity: 'Portland',
      warehouseState: 'OR',
      reorderPoint: 200,
    },
  ];

  // Sample Loads
  const loads: Load[] = [
    {
      id: generateId(),
      loadId: generateLoadId(),
      orderId: salesOrders[0].id,
      orderType: 'Sales',
      loadNumber: '1 of 3',
      carrierName: 'Fast Freight Lines',
      carrierRate: 850.00,
      truckTrailerInfo: 'Truck #FF1234',
      driverInfo: 'John Smith, (555) 123-4567',
      pickupDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      deliveryDate: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'Scheduled',
    },
    {
      id: generateId(),
      loadId: generateLoadId(),
      orderId: salesOrders[0].id,
      orderType: 'Sales',
      loadNumber: '2 of 3',
      carrierName: '',
      carrierRate: 0,
      truckTrailerInfo: '',
      driverInfo: '',
      pickupDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      deliveryDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'Scheduled',
    },
    {
      id: generateId(),
      loadId: generateLoadId(),
      orderId: salesOrders[1].id,
      orderType: 'Sales',
      loadNumber: '1 of 1',
      carrierName: 'Quick Transport',
      carrierRate: 650.00,
      truckTrailerInfo: 'Truck #QT5678',
      driverInfo: 'Jane Doe, (555) 987-6543',
      pickupDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      deliveryDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'Scheduled',
    },
  ];

  // Save to storage
  purchaseOrders.forEach(po => storage.create(STORAGE_KEYS.PURCHASE_ORDERS, po));
  salesOrders.forEach(so => storage.create(STORAGE_KEYS.SALES_ORDERS, so));
  rentalOrders.forEach(ro => storage.create(STORAGE_KEYS.RENTAL_ORDERS, ro));
  inventory.forEach(item => storage.create(STORAGE_KEYS.INVENTORY, item));
  loads.forEach(load => storage.create(STORAGE_KEYS.LOADS, load));

  console.log('Sample data generated successfully!');
  console.log('- Purchase Orders:', purchaseOrders.length);
  console.log('- Sales Orders:', salesOrders.length);
  console.log('- Rental Orders:', rentalOrders.length);
  console.log('- Inventory Items:', inventory.length);
  console.log('- Loads:', loads.length);
};
