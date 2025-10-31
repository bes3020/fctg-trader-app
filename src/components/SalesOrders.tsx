import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { useSalesOrders, useLoads } from '../hooks/useStorage';
import { Table } from './Table';
import { Button } from './Button';
import { SearchBar } from './SearchBar';
import { StatusBadge } from './StatusBadge';
import { SalesOrderForm } from './SalesOrderForm';
import { searchItems, sortItems } from '../utils/helpers';
import type { SalesOrder } from '../types';

export const SalesOrders: React.FC = () => {
  const { salesOrders, addSalesOrder, updateSalesOrder } = useSalesOrders();
  const { loads } = useLoads();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof SalesOrder>('createdDate');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<SalesOrder | null>(null);

  const filteredAndSortedOrders = useMemo(() => {
    const filtered = searchItems(
      salesOrders,
      searchTerm,
      ['soNumber', 'customerName', 'itemNumber', 'itemDescription', 'customerPONumber']
    );
    return sortItems(filtered, sortField, sortDirection);
  }, [salesOrders, searchTerm, sortField, sortDirection]);

  const getLoadCount = (orderId: string) => {
    return loads.filter(load => load.orderId === orderId && load.orderType === 'Sales').length;
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field as keyof SalesOrder);
      setSortDirection('asc');
    }
  };

  const handleEdit = (order: SalesOrder) => {
    setEditingOrder(order);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingOrder(null);
  };

  const handleFormSubmit = (data: Omit<SalesOrder, 'id' | 'soNumber' | 'createdDate' | 'orderType'>) => {
    if (editingOrder) {
      updateSalesOrder(editingOrder.id, data);
    } else {
      addSalesOrder(data);
    }
    handleFormClose();
  };

  const columns = [
    {
      key: 'soNumber',
      header: 'SO Number',
      sortable: true,
    },
    {
      key: 'customerName',
      header: 'Customer',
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
      render: (order: SalesOrder) => `${order.quantity} ${order.unitOfMeasure}`,
    },
    {
      key: 'scheduledLoads',
      header: 'Loads',
      render: (order: SalesOrder) => {
        const actualLoads = getLoadCount(order.id);
        return `${actualLoads} / ${order.scheduledLoads}`;
      },
    },
    {
      key: 'deliveryDate',
      header: 'Delivery Date',
      sortable: true,
      render: (order: SalesOrder) => new Date(order.deliveryDate).toLocaleDateString(),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (order: SalesOrder) => <StatusBadge status={order.status} />,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Sales Orders</h1>
        <Button onClick={() => setIsFormOpen(true)} size="md">
          <Plus className="w-4 h-4 mr-2" />
          New Sales Order
        </Button>
      </div>

      {/* Search Bar */}
      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search by SO number, customer, item, or PO number..."
      />

      {/* Table */}
      <Table
        data={filteredAndSortedOrders}
        columns={columns}
        onEdit={handleEdit}
        onSort={handleSort}
        emptyMessage="No sales orders found. Create your first sales order to get started."
      />

      {/* Form Modal */}
      {isFormOpen && (
        <SalesOrderForm
          isOpen={isFormOpen}
          onClose={handleFormClose}
          onSubmit={handleFormSubmit}
          initialData={editingOrder}
        />
      )}
    </div>
  );
};
