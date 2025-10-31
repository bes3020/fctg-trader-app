import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { usePurchaseOrders } from '../hooks/useStorage';
import { Table } from './Table';
import { Button } from './Button';
import { SearchBar } from './SearchBar';
import { StatusBadge } from './StatusBadge';
import { PurchaseOrderForm } from './PurchaseOrderForm';
import { searchItems, sortItems } from '../utils/helpers';
import type { PurchaseOrder } from '../types';

export const PurchaseOrders: React.FC = () => {
  const { purchaseOrders, addPurchaseOrder, updatePurchaseOrder } = usePurchaseOrders();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof PurchaseOrder>('createdDate');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<PurchaseOrder | null>(null);

  const filteredAndSortedOrders = useMemo(() => {
    const filtered = searchItems(
      purchaseOrders,
      searchTerm,
      ['poNumber', 'supplierName', 'itemNumber', 'itemDescription']
    );
    return sortItems(filtered, sortField, sortDirection);
  }, [purchaseOrders, searchTerm, sortField, sortDirection]);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field as keyof PurchaseOrder);
      setSortDirection('asc');
    }
  };

  const handleEdit = (order: PurchaseOrder) => {
    setEditingOrder(order);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingOrder(null);
  };

  const handleFormSubmit = (data: Omit<PurchaseOrder, 'id' | 'poNumber' | 'createdDate'>) => {
    if (editingOrder) {
      updatePurchaseOrder(editingOrder.id, data);
    } else {
      addPurchaseOrder(data);
    }
    handleFormClose();
  };

  const columns = [
    {
      key: 'poNumber',
      header: 'PO Number',
      sortable: true,
    },
    {
      key: 'supplierName',
      header: 'Supplier',
      sortable: true,
    },
    {
      key: 'itemNumber',
      header: 'Item Number',
      sortable: true,
    },
    {
      key: 'itemDescription',
      header: 'Description',
      sortable: true,
    },
    {
      key: 'quantity',
      header: 'Quantity',
      sortable: true,
      render: (order: PurchaseOrder) => `${order.quantity} ${order.unitOfMeasure}`,
    },
    {
      key: 'unitPrice',
      header: 'Unit Price',
      sortable: true,
      render: (order: PurchaseOrder) => `$${order.unitPrice.toFixed(2)}`,
    },
    {
      key: 'deliveryDate',
      header: 'Delivery Date',
      sortable: true,
      render: (order: PurchaseOrder) => new Date(order.deliveryDate).toLocaleDateString(),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (order: PurchaseOrder) => <StatusBadge status={order.status} />,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Purchase Orders</h1>
        <Button onClick={() => setIsFormOpen(true)} size="md">
          <Plus className="w-4 h-4 mr-2" />
          New Purchase Order
        </Button>
      </div>

      {/* Search Bar */}
      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search by PO number, supplier, item number, or description..."
      />

      {/* Table */}
      <Table
        data={filteredAndSortedOrders}
        columns={columns}
        onEdit={handleEdit}
        onSort={handleSort}
        emptyMessage="No purchase orders found. Create your first purchase order to get started."
      />

      {/* Form Modal */}
      {isFormOpen && (
        <PurchaseOrderForm
          isOpen={isFormOpen}
          onClose={handleFormClose}
          onSubmit={handleFormSubmit}
          initialData={editingOrder}
        />
      )}
    </div>
  );
};
