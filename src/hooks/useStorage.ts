// Custom hooks for data management with localStorage

import { useState, useEffect, useCallback } from 'react';
import { storage, STORAGE_KEYS } from '../services/storage';
import {
  PurchaseOrder,
  SalesOrder,
  RentalOrder,
  InventoryItem,
  Load,
  Alert,
  DashboardStats,
} from '../types';
import {
  generateId,
  generatePONumber,
  generateSONumber,
  generateRONumber,
  generateInventoryId,
  generateLoadId,
  calculateInventoryAvailable,
  generateAlerts,
} from '../utils/helpers';

// Purchase Orders Hook
export const usePurchaseOrders = () => {
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);

  useEffect(() => {
    setPurchaseOrders(storage.getAll<PurchaseOrder>(STORAGE_KEYS.PURCHASE_ORDERS));
  }, []);

  const addPurchaseOrder = useCallback((data: Omit<PurchaseOrder, 'id' | 'poNumber' | 'createdDate'>) => {
    const newOrder: PurchaseOrder = {
      ...data,
      id: generateId(),
      poNumber: generatePONumber(),
      createdDate: new Date().toISOString(),
    };
    storage.create(STORAGE_KEYS.PURCHASE_ORDERS, newOrder);
    setPurchaseOrders(storage.getAll<PurchaseOrder>(STORAGE_KEYS.PURCHASE_ORDERS));
    return newOrder;
  }, []);

  const updatePurchaseOrder = useCallback((id: string, updates: Partial<PurchaseOrder>) => {
    storage.update(STORAGE_KEYS.PURCHASE_ORDERS, id, updates);
    setPurchaseOrders(storage.getAll<PurchaseOrder>(STORAGE_KEYS.PURCHASE_ORDERS));
  }, []);

  const deletePurchaseOrder = useCallback((id: string) => {
    storage.delete(STORAGE_KEYS.PURCHASE_ORDERS, id);
    setPurchaseOrders(storage.getAll<PurchaseOrder>(STORAGE_KEYS.PURCHASE_ORDERS));
  }, []);

  return {
    purchaseOrders,
    addPurchaseOrder,
    updatePurchaseOrder,
    deletePurchaseOrder,
  };
};

// Sales Orders Hook
export const useSalesOrders = () => {
  const [salesOrders, setSalesOrders] = useState<SalesOrder[]>([]);

  useEffect(() => {
    setSalesOrders(storage.getAll<SalesOrder>(STORAGE_KEYS.SALES_ORDERS));
  }, []);

  const addSalesOrder = useCallback((data: Omit<SalesOrder, 'id' | 'soNumber' | 'createdDate' | 'orderType'>) => {
    const newOrder: SalesOrder = {
      ...data,
      id: generateId(),
      soNumber: generateSONumber(),
      orderType: 'Sales',
      createdDate: new Date().toISOString(),
    };
    storage.create(STORAGE_KEYS.SALES_ORDERS, newOrder);
    setSalesOrders(storage.getAll<SalesOrder>(STORAGE_KEYS.SALES_ORDERS));
    return newOrder;
  }, []);

  const updateSalesOrder = useCallback((id: string, updates: Partial<SalesOrder>) => {
    storage.update(STORAGE_KEYS.SALES_ORDERS, id, updates);
    setSalesOrders(storage.getAll<SalesOrder>(STORAGE_KEYS.SALES_ORDERS));
  }, []);

  const deleteSalesOrder = useCallback((id: string) => {
    storage.delete(STORAGE_KEYS.SALES_ORDERS, id);
    setSalesOrders(storage.getAll<SalesOrder>(STORAGE_KEYS.SALES_ORDERS));
  }, []);

  return {
    salesOrders,
    addSalesOrder,
    updateSalesOrder,
    deleteSalesOrder,
  };
};

// Rental Orders Hook
export const useRentalOrders = () => {
  const [rentalOrders, setRentalOrders] = useState<RentalOrder[]>([]);

  useEffect(() => {
    setRentalOrders(storage.getAll<RentalOrder>(STORAGE_KEYS.RENTAL_ORDERS));
  }, []);

  const addRentalOrder = useCallback((data: Omit<RentalOrder, 'id' | 'roNumber' | 'createdDate' | 'orderType'>) => {
    const newOrder: RentalOrder = {
      ...data,
      id: generateId(),
      roNumber: generateRONumber(),
      orderType: 'Rental',
      createdDate: new Date().toISOString(),
    };
    storage.create(STORAGE_KEYS.RENTAL_ORDERS, newOrder);
    setRentalOrders(storage.getAll<RentalOrder>(STORAGE_KEYS.RENTAL_ORDERS));
    return newOrder;
  }, []);

  const updateRentalOrder = useCallback((id: string, updates: Partial<RentalOrder>) => {
    storage.update(STORAGE_KEYS.RENTAL_ORDERS, id, updates);
    setRentalOrders(storage.getAll<RentalOrder>(STORAGE_KEYS.RENTAL_ORDERS));
  }, []);

  const deleteRentalOrder = useCallback((id: string) => {
    storage.delete(STORAGE_KEYS.RENTAL_ORDERS, id);
    setRentalOrders(storage.getAll<RentalOrder>(STORAGE_KEYS.RENTAL_ORDERS));
  }, []);

  return {
    rentalOrders,
    addRentalOrder,
    updateRentalOrder,
    deleteRentalOrder,
  };
};

// Inventory Hook
export const useInventory = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);

  useEffect(() => {
    setInventory(storage.getAll<InventoryItem>(STORAGE_KEYS.INVENTORY));
  }, []);

  const addInventoryItem = useCallback((data: Omit<InventoryItem, 'id' | 'inventoryId' | 'quantityAvailable'>) => {
    const newItem: InventoryItem = {
      ...data,
      id: generateId(),
      inventoryId: generateInventoryId(),
      quantityAvailable: calculateInventoryAvailable(data.quantityOnHand, data.quantityReserved),
    };
    storage.create(STORAGE_KEYS.INVENTORY, newItem);
    setInventory(storage.getAll<InventoryItem>(STORAGE_KEYS.INVENTORY));
    return newItem;
  }, []);

  const updateInventoryItem = useCallback((id: string, updates: Partial<InventoryItem>) => {
    // Recalculate available quantity if onHand or reserved changes
    if (updates.quantityOnHand !== undefined || updates.quantityReserved !== undefined) {
      const currentItem = storage.getById<InventoryItem>(STORAGE_KEYS.INVENTORY, id);
      if (currentItem) {
        const onHand = updates.quantityOnHand ?? currentItem.quantityOnHand;
        const reserved = updates.quantityReserved ?? currentItem.quantityReserved;
        updates.quantityAvailable = calculateInventoryAvailable(onHand, reserved);
      }
    }
    storage.update(STORAGE_KEYS.INVENTORY, id, updates);
    setInventory(storage.getAll<InventoryItem>(STORAGE_KEYS.INVENTORY));
  }, []);

  const deleteInventoryItem = useCallback((id: string) => {
    storage.delete(STORAGE_KEYS.INVENTORY, id);
    setInventory(storage.getAll<InventoryItem>(STORAGE_KEYS.INVENTORY));
  }, []);

  return {
    inventory,
    addInventoryItem,
    updateInventoryItem,
    deleteInventoryItem,
  };
};

// Loads Hook
export const useLoads = () => {
  const [loads, setLoads] = useState<Load[]>([]);

  useEffect(() => {
    setLoads(storage.getAll<Load>(STORAGE_KEYS.LOADS));
  }, []);

  const addLoad = useCallback((data: Omit<Load, 'id' | 'loadId'>) => {
    const newLoad: Load = {
      ...data,
      id: generateId(),
      loadId: generateLoadId(),
    };
    storage.create(STORAGE_KEYS.LOADS, newLoad);
    setLoads(storage.getAll<Load>(STORAGE_KEYS.LOADS));
    return newLoad;
  }, []);

  const bulkAddLoads = useCallback((loadsData: Omit<Load, 'id' | 'loadId'>[]) => {
    const newLoads: Load[] = loadsData.map(data => ({
      ...data,
      id: generateId(),
      loadId: generateLoadId(),
    }));
    storage.bulkCreate(STORAGE_KEYS.LOADS, newLoads);
    setLoads(storage.getAll<Load>(STORAGE_KEYS.LOADS));
    return newLoads;
  }, []);

  const updateLoad = useCallback((id: string, updates: Partial<Load>) => {
    storage.update(STORAGE_KEYS.LOADS, id, updates);
    setLoads(storage.getAll<Load>(STORAGE_KEYS.LOADS));
  }, []);

  const deleteLoad = useCallback((id: string) => {
    storage.delete(STORAGE_KEYS.LOADS, id);
    setLoads(storage.getAll<Load>(STORAGE_KEYS.LOADS));
  }, []);

  return {
    loads,
    addLoad,
    bulkAddLoads,
    updateLoad,
    deleteLoad,
  };
};

// Dashboard Hook (aggregates data from all sources)
export const useDashboard = () => {
  const { purchaseOrders } = usePurchaseOrders();
  const { salesOrders } = useSalesOrders();
  const { rentalOrders } = useRentalOrders();
  const { inventory } = useInventory();
  const { loads } = useLoads();

  const [stats, setStats] = useState<DashboardStats>({
    totalPurchaseOrders: 0,
    totalSalesOrders: 0,
    totalRentalOrders: 0,
    activeLoads: 0,
    inventoryItems: 0,
  });

  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    setStats({
      totalPurchaseOrders: purchaseOrders.length,
      totalSalesOrders: salesOrders.length,
      totalRentalOrders: rentalOrders.length,
      activeLoads: loads.filter(l => l.status !== 'Delivered' && l.status !== 'Cancelled').length,
      inventoryItems: inventory.length,
    });

    setAlerts(generateAlerts(purchaseOrders, salesOrders, rentalOrders, loads, inventory));
  }, [purchaseOrders, salesOrders, rentalOrders, loads, inventory]);

  return {
    stats,
    alerts,
  };
};
