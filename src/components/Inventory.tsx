import React, { useState, useMemo } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import { useInventory } from '../hooks/useStorage';
import { Table } from './Table';
import { Button } from './Button';
import { SearchBar } from './SearchBar';
import { InventoryForm } from './InventoryForm';
import { searchItems, sortItems } from '../utils/helpers';
import type { InventoryItem } from '../types';

export const Inventory: React.FC = () => {
  const { inventory, addInventoryItem, updateInventoryItem } = useInventory();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof InventoryItem>('itemNumber');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);

  const filteredAndSortedItems = useMemo(() => {
    const filtered = searchItems(
      inventory,
      searchTerm,
      ['itemNumber', 'itemDescription', 'traderId', 'warehouseCity', 'warehouseState']
    );
    return sortItems(filtered, sortField, sortDirection);
  }, [inventory, searchTerm, sortField, sortDirection]);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field as keyof InventoryItem);
      setSortDirection('asc');
    }
  };

  const handleEdit = (item: InventoryItem) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingItem(null);
  };

  const handleFormSubmit = (data: Omit<InventoryItem, 'id' | 'inventoryId' | 'quantityAvailable'>) => {
    if (editingItem) {
      updateInventoryItem(editingItem.id, data);
    } else {
      addInventoryItem(data);
    }
    handleFormClose();
  };

  const columns = [
    { key: 'itemNumber', header: 'Item Number', sortable: true },
    { key: 'itemDescription', header: 'Description', sortable: true },
    {
      key: 'quantityOnHand',
      header: 'On Hand',
      sortable: true,
      render: (item: InventoryItem) => `${item.quantityOnHand} ${item.unitOfMeasure}`,
    },
    {
      key: 'quantityReserved',
      header: 'Reserved',
      sortable: true,
      render: (item: InventoryItem) => `${item.quantityReserved} ${item.unitOfMeasure}`,
    },
    {
      key: 'quantityAvailable',
      header: 'Available',
      sortable: true,
      render: (item: InventoryItem) => {
        const isLow = item.quantityAvailable < item.reorderPoint;
        return (
          <span className={isLow ? 'text-red-600 font-semibold flex items-center gap-1' : ''}>
            {isLow && <AlertCircle className="w-4 h-4" />}
            {item.quantityAvailable} {item.unitOfMeasure}
          </span>
        );
      },
    },
    { key: 'traderId', header: 'Trader', sortable: true },
    {
      key: 'warehouseCity',
      header: 'Location',
      sortable: true,
      render: (item: InventoryItem) => `${item.warehouseCity}, ${item.warehouseState}`,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
        <Button onClick={() => setIsFormOpen(true)} size="md">
          <Plus className="w-4 h-4 mr-2" />
          New Inventory Item
        </Button>
      </div>

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search by item, description, trader, or location..."
      />

      <Table
        data={filteredAndSortedItems}
        columns={columns}
        onEdit={handleEdit}
        onSort={handleSort}
        emptyMessage="No inventory items found. Add your first inventory item to get started."
      />

      {isFormOpen && (
        <InventoryForm
          isOpen={isFormOpen}
          onClose={handleFormClose}
          onSubmit={handleFormSubmit}
          initialData={editingItem}
        />
      )}
    </div>
  );
};
