import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';
import type { Load, LoadStatus, OrderType } from '../types';

interface LoadFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Load, 'id' | 'loadId'>) => void;
  initialData?: Load | null;
  availableOrders: { id: string; number: string; type: OrderType }[];
}

const statusOptions = [
  { value: 'Scheduled', label: 'Scheduled' },
  { value: 'In Transit', label: 'In Transit' },
  { value: 'Delivered', label: 'Delivered' },
  { value: 'Cancelled', label: 'Cancelled' },
];

export const LoadForm: React.FC<LoadFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  availableOrders,
}) => {
  const [formData, setFormData] = useState({
    orderId: '',
    orderType: 'Sales' as OrderType,
    loadNumber: '',
    carrierName: '',
    carrierRate: 0,
    truckTrailerInfo: '',
    driverInfo: '',
    pickupDate: '',
    deliveryDate: '',
    status: 'Scheduled' as LoadStatus,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        orderId: initialData.orderId,
        orderType: initialData.orderType,
        loadNumber: initialData.loadNumber,
        carrierName: initialData.carrierName,
        carrierRate: initialData.carrierRate,
        truckTrailerInfo: initialData.truckTrailerInfo,
        driverInfo: initialData.driverInfo,
        pickupDate: initialData.pickupDate,
        deliveryDate: initialData.deliveryDate,
        status: initialData.status,
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleOrderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOrder = availableOrders.find(o => o.id === e.target.value);
    if (selectedOrder) {
      setFormData((prev) => ({
        ...prev,
        orderId: selectedOrder.id,
        orderType: selectedOrder.type,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const orderOptions = availableOrders.map(order => ({
    value: order.id,
    label: `${order.type} - ${order.number}`,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Load' : 'New Load'}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Select
          label="Order"
          name="orderId"
          value={formData.orderId}
          onChange={handleOrderChange}
          options={orderOptions}
          required
        />

        <Input
          label="Load Number"
          name="loadNumber"
          value={formData.loadNumber}
          onChange={handleChange}
          placeholder="e.g., 1 of 150"
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Carrier Name"
            name="carrierName"
            value={formData.carrierName}
            onChange={handleChange}
            required
          />
          <Input
            label="Carrier Rate"
            name="carrierRate"
            type="number"
            value={formData.carrierRate}
            onChange={handleChange}
            min={0}
            step="0.01"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Truck/Trailer Info"
            name="truckTrailerInfo"
            value={formData.truckTrailerInfo}
            onChange={handleChange}
            placeholder="e.g., Truck #1234, Trailer #5678"
          />
          <Input
            label="Driver Info"
            name="driverInfo"
            value={formData.driverInfo}
            onChange={handleChange}
            placeholder="e.g., John Doe, (555) 123-4567"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Pickup Date"
            name="pickupDate"
            type="date"
            value={formData.pickupDate}
            onChange={handleChange}
            required
          />
          <Input
            label="Delivery Date"
            name="deliveryDate"
            type="date"
            value={formData.deliveryDate}
            onChange={handleChange}
            required
          />
        </div>

        <Select
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={statusOptions}
          required
        />

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary">{initialData ? 'Update' : 'Create'} Load</Button>
        </div>
      </form>
    </Modal>
  );
};
