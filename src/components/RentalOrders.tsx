import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { useRentalOrders, useLoads } from '../hooks/useStorage';
import { Table } from './Table';
import { Button } from './Button';
import { SearchBar } from './SearchBar';
import { StatusBadge } from './StatusBadge';
import { RentalOrderForm } from './RentalOrderForm';
import { searchItems, sortItems } from '../utils/helpers';
import type { RentalOrder } from '../types';

export const RentalOrders: React.FC = () => {
  const { rentalOrders, addRentalOrder, updateRentalOrder } = useRentalOrders();
  const { loads } = useLoads();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof RentalOrder>('createdDate');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<RentalOrder | null>(null);

  const filteredAndSortedOrders = useMemo(() => {
    const filtered = searchItems(
      rentalOrders,
      searchTerm,
      ['roNumber', 'customerName', 'itemNumber', 'itemDescription']
    );
    return sortItems(filtered, sortField, sortDirection);
  }, [rentalOrders, searchTerm, sortField, sortDirection]);

  const getLoadCount = (orderId: string) => {
    return loads.filter(load => load.orderId === orderId && load.orderType === 'Rental').length;
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field as keyof RentalOrder);
      setSortDirection('asc');
    }
  };

  const handleEdit = (order: RentalOrder) => {
    setEditingOrder(order);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingOrder(null);
  };

  const handleFormSubmit = (data: Omit<RentalOrder, 'id' | 'roNumber' | 'createdDate' | 'orderType'>) => {
    if (editingOrder) {
      updateRentalOrder(editingOrder.id, data);
    } else {
      addRentalOrder(data);
    }
    handleFormClose();
  };

  const columns = [
    { key: 'roNumber', header: 'RO Number', sortable: true },
    { key: 'customerName', header: 'Customer', sortable: true },
    { key: 'itemDescription', header: 'Description', sortable: true },
    {
      key: 'rentalRate',
      header: 'Rental Rate',
      sortable: true,
      render: (order: RentalOrder) => `$${order.rentalRate.toFixed(2)}/day`,
    },
    {
      key: 'rentalStartDate',
      header: 'Start Date',
      sortable: true,
      render: (order: RentalOrder) => new Date(order.rentalStartDate).toLocaleDateString(),
    },
    {
      key: 'rentalEndDate',
      header: 'End Date',
      sortable: true,
      render: (order: RentalOrder) => new Date(order.rentalEndDate).toLocaleDateString(),
    },
    {
      key: 'scheduledLoads',
      header: 'Loads',
      render: (order: RentalOrder) => {
        const actualLoads = getLoadCount(order.id);
        return `${actualLoads} / ${order.scheduledLoads}`;
      },
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (order: RentalOrder) => <StatusBadge status={order.status} />,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Rental Orders</h1>
        <Button onClick={() => setIsFormOpen(true)} size="md">
          <Plus className="w-4 h-4 mr-2" />
          New Rental Order
        </Button>
      </div>

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search by RO number, customer, or item..."
      />

      <Table
        data={filteredAndSortedOrders}
        columns={columns}
        onEdit={handleEdit}
        onSort={handleSort}
        emptyMessage="No rental orders found. Create your first rental order to get started."
      />

      {isFormOpen && (
        <RentalOrderForm
          isOpen={isFormOpen}
          onClose={handleFormClose}
          onSubmit={handleFormSubmit}
          initialData={editingOrder}
        />
      )}
    </div>
  );
};
