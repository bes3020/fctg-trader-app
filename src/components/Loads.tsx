import React, { useState, useMemo } from 'react';
import { Plus, Layers } from 'lucide-react';
import { useLoads, useSalesOrders, useRentalOrders } from '../hooks/useStorage';
import { Table } from './Table';
import { Button } from './Button';
import { SearchBar } from './SearchBar';
import { StatusBadge } from './StatusBadge';
import { LoadForm } from './LoadForm';
import { BulkLoadForm } from './BulkLoadForm';
import { searchItems, sortItems } from '../utils/helpers';
import type { Load } from '../types';

export const Loads: React.FC = () => {
  const { loads, addLoad, bulkAddLoads, updateLoad } = useLoads();
  const { salesOrders } = useSalesOrders();
  const { rentalOrders } = useRentalOrders();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof Load>('pickupDate');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isBulkFormOpen, setIsBulkFormOpen] = useState(false);
  const [editingLoad, setEditingLoad] = useState<Load | null>(null);

  const allOrders = useMemo(() => {
    return [
      ...salesOrders.map(o => ({ id: o.id, number: o.soNumber, type: 'Sales' as const })),
      ...rentalOrders.map(o => ({ id: o.id, number: o.roNumber, type: 'Rental' as const })),
    ];
  }, [salesOrders, rentalOrders]);

  const filteredAndSortedLoads = useMemo(() => {
    const filtered = searchItems(
      loads,
      searchTerm,
      ['loadNumber', 'carrierName', 'orderId', 'truckTrailerInfo', 'driverInfo']
    );
    return sortItems(filtered, sortField, sortDirection);
  }, [loads, searchTerm, sortField, sortDirection]);

  const getOrderNumber = (orderId: string, orderType: string) => {
    const order = allOrders.find(o => o.id === orderId && o.type === orderType);
    return order?.number || orderId;
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field as keyof Load);
      setSortDirection('asc');
    }
  };

  const handleEdit = (load: Load) => {
    setEditingLoad(load);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingLoad(null);
  };

  const handleBulkFormClose = () => {
    setIsBulkFormOpen(false);
  };

  const handleFormSubmit = (data: Omit<Load, 'id' | 'loadId'>) => {
    if (editingLoad) {
      updateLoad(editingLoad.id, data);
    } else {
      addLoad(data);
    }
    handleFormClose();
  };

  const handleBulkSubmit = (loadsData: Omit<Load, 'id' | 'loadId'>[]) => {
    bulkAddLoads(loadsData);
    handleBulkFormClose();
  };

  const columns = [
    { key: 'loadNumber', header: 'Load Number', sortable: true },
    {
      key: 'orderId',
      header: 'Order',
      sortable: true,
      render: (load: Load) => `${load.orderType} - ${getOrderNumber(load.orderId, load.orderType)}`,
    },
    { key: 'carrierName', header: 'Carrier', sortable: true },
    {
      key: 'carrierRate',
      header: 'Rate',
      sortable: true,
      render: (load: Load) => load.carrierRate ? `$${load.carrierRate.toFixed(2)}` : 'N/A',
    },
    {
      key: 'pickupDate',
      header: 'Pickup Date',
      sortable: true,
      render: (load: Load) => new Date(load.pickupDate).toLocaleDateString(),
    },
    {
      key: 'deliveryDate',
      header: 'Delivery Date',
      sortable: true,
      render: (load: Load) => new Date(load.deliveryDate).toLocaleDateString(),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (load: Load) => <StatusBadge status={load.status} />,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Load Management</h1>
        <div className="flex gap-2">
          <Button onClick={() => setIsBulkFormOpen(true)} size="md" variant="secondary">
            <Layers className="w-4 h-4 mr-2" />
            Bulk Create
          </Button>
          <Button onClick={() => setIsFormOpen(true)} size="md">
            <Plus className="w-4 h-4 mr-2" />
            New Load
          </Button>
        </div>
      </div>

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search by load number, carrier, or order..."
      />

      <Table
        data={filteredAndSortedLoads}
        columns={columns}
        onEdit={handleEdit}
        onSort={handleSort}
        emptyMessage="No loads found. Create your first load to get started."
      />

      {isFormOpen && (
        <LoadForm
          isOpen={isFormOpen}
          onClose={handleFormClose}
          onSubmit={handleFormSubmit}
          initialData={editingLoad}
          availableOrders={allOrders}
        />
      )}

      {isBulkFormOpen && (
        <BulkLoadForm
          isOpen={isBulkFormOpen}
          onClose={handleBulkFormClose}
          onSubmit={handleBulkSubmit}
          availableOrders={allOrders}
        />
      )}
    </div>
  );
};
