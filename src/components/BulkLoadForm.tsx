import React, { useState } from 'react';
import { Modal } from './Modal';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';
import { AlertCircle } from 'lucide-react';
import type { Load, OrderType } from '../types';

interface BulkLoadFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (loadsData: Omit<Load, 'id' | 'loadId'>[]) => void;
  availableOrders: { id: string; number: string; type: OrderType }[];
}

export const BulkLoadForm: React.FC<BulkLoadFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  availableOrders,
}) => {
  const [formData, setFormData] = useState({
    orderId: '',
    orderType: 'Sales' as OrderType,
    numberOfLoads: 1,
    startLoadNumber: 1,
    carrierName: '',
    carrierRate: 0,
    truckTrailerInfo: '',
    driverInfo: '',
    startPickupDate: '',
    startDeliveryDate: '',
    daysBetweenLoads: 1,
  });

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

    const loadsData: Omit<Load, 'id' | 'loadId'>[] = [];
    const startPickup = new Date(formData.startPickupDate);
    const startDelivery = new Date(formData.startDeliveryDate);

    for (let i = 0; i < formData.numberOfLoads; i++) {
      const pickupDate = new Date(startPickup);
      pickupDate.setDate(pickupDate.getDate() + i * formData.daysBetweenLoads);

      const deliveryDate = new Date(startDelivery);
      deliveryDate.setDate(deliveryDate.getDate() + i * formData.daysBetweenLoads);

      loadsData.push({
        orderId: formData.orderId,
        orderType: formData.orderType,
        loadNumber: `${formData.startLoadNumber + i} of ${formData.numberOfLoads}`,
        carrierName: formData.carrierName,
        carrierRate: formData.carrierRate,
        truckTrailerInfo: formData.truckTrailerInfo,
        driverInfo: formData.driverInfo,
        pickupDate: pickupDate.toISOString().split('T')[0],
        deliveryDate: deliveryDate.toISOString().split('T')[0],
        status: 'Scheduled',
      });
    }

    onSubmit(loadsData);
  };

  const orderOptions = availableOrders.map(order => ({
    value: order.id,
    label: `${order.type} - ${order.number}`,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Bulk Create Loads"
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-blue-900 font-medium">Bulk Load Creation</p>
            <p className="text-xs text-blue-800 mt-1">
              Create multiple loads at once for large orders. Pickup and delivery dates will be automatically staggered.
            </p>
          </div>
        </div>

        <Select
          label="Order"
          name="orderId"
          value={formData.orderId}
          onChange={handleOrderChange}
          options={orderOptions}
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Number of Loads"
            name="numberOfLoads"
            type="number"
            value={formData.numberOfLoads}
            onChange={handleChange}
            min={1}
            max={1000}
            step="1"
            required
          />
          <Input
            label="Start Load Number"
            name="startLoadNumber"
            type="number"
            value={formData.startLoadNumber}
            onChange={handleChange}
            min={1}
            step="1"
            required
          />
          <Input
            label="Days Between Loads"
            name="daysBetweenLoads"
            type="number"
            value={formData.daysBetweenLoads}
            onChange={handleChange}
            min={0}
            step="1"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Carrier Name"
            name="carrierName"
            value={formData.carrierName}
            onChange={handleChange}
            required
          />
          <Input
            label="Carrier Rate (per load)"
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
            label="Truck/Trailer Info (Optional)"
            name="truckTrailerInfo"
            value={formData.truckTrailerInfo}
            onChange={handleChange}
          />
          <Input
            label="Driver Info (Optional)"
            name="driverInfo"
            value={formData.driverInfo}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="First Pickup Date"
            name="startPickupDate"
            type="date"
            value={formData.startPickupDate}
            onChange={handleChange}
            required
          />
          <Input
            label="First Delivery Date"
            name="startDeliveryDate"
            type="date"
            value={formData.startDeliveryDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <p className="text-sm text-gray-700">
            <strong>Preview:</strong> Creating {formData.numberOfLoads} loads numbered from{' '}
            {formData.startLoadNumber} to {formData.startLoadNumber + formData.numberOfLoads - 1}
          </p>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="success">Create {formData.numberOfLoads} Loads</Button>
        </div>
      </form>
    </Modal>
  );
};
