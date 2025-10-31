// Storage service for browser localStorage persistence

const STORAGE_KEYS = {
  PURCHASE_ORDERS: 'purchase-orders',
  SALES_ORDERS: 'sales-orders',
  RENTAL_ORDERS: 'rental-orders',
  INVENTORY: 'inventory',
  LOADS: 'loads',
} as const;

class StorageService {
  private getItem<T>(key: string): T[] {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error(`Error reading from storage (${key}):`, error);
      return [];
    }
  }

  private setItem<T>(key: string, value: T[]): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing to storage (${key}):`, error);
      throw new Error(`Failed to save data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Generic CRUD operations
  getAll<T>(key: string): T[] {
    return this.getItem<T>(key);
  }

  getById<T extends { id: string }>(key: string, id: string): T | undefined {
    const items = this.getItem<T>(key);
    return items.find(item => item.id === id);
  }

  create<T extends { id: string }>(key: string, item: T): T {
    const items = this.getItem<T>(key);
    items.push(item);
    this.setItem(key, items);
    return item;
  }

  update<T extends { id: string }>(key: string, id: string, updates: Partial<T>): T | null {
    const items = this.getItem<T>(key);
    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
      console.error(`Item with id ${id} not found in ${key}`);
      return null;
    }

    items[index] = { ...items[index], ...updates };
    this.setItem(key, items);
    return items[index];
  }

  delete<T extends { id: string }>(key: string, id: string): boolean {
    const items = this.getItem<T>(key);
    const filteredItems = items.filter(item => item.id !== id);

    if (filteredItems.length === items.length) {
      return false; // Item not found
    }

    this.setItem(key, filteredItems);
    return true;
  }

  // Bulk operations
  bulkCreate<T extends { id: string }>(key: string, items: T[]): T[] {
    const existingItems = this.getItem<T>(key);
    const newItems = [...existingItems, ...items];
    this.setItem(key, newItems);
    return items;
  }

  // Clear all data (useful for testing)
  clearAll(): void {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  }

  // Export/Import for backup
  exportData(): string {
    const data: Record<string, unknown> = {};
    Object.entries(STORAGE_KEYS).forEach(([name, key]) => {
      data[name] = this.getItem(key);
    });
    return JSON.stringify(data, null, 2);
  }

  importData(jsonData: string): void {
    try {
      const data = JSON.parse(jsonData);
      Object.entries(STORAGE_KEYS).forEach(([name, key]) => {
        if (data[name]) {
          this.setItem(key, data[name]);
        }
      });
    } catch (error) {
      console.error('Error importing data:', error);
      throw new Error('Invalid data format');
    }
  }
}

export const storage = new StorageService();
export { STORAGE_KEYS };
