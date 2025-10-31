import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';
import type { PurchaseOrder, OrderStatus } from '../types';

interface PurchaseOrderFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<PurchaseOrder, 'id' | 'poNumber' | 'createdDate'>) => void;
  initialData?: PurchaseOrder | null;
}

const statusOptions = [
  { value: 'Draft', label: 'Draft' },
  { value: 'Submitted', label: 'Submitted' },
  { value: 'Confirmed', label: 'Confirmed' },
  { value: 'In Transit', label: 'In Transit' },
  { value: 'Backorder', label: 'Backorder' },
  { value: 'Received', label: 'Received' },
];

export const PurchaseOrderForm: React.FC<PurchaseOrderFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const [formData, setFormData] = useState({
    supplierName: '',
    itemNumber: '',
    itemDescription: '',
    quantity: 0,
    unitOfMeasure: '',
    unitPrice: 0,
    freightCost: 0,
    deliveryDate: '',
    deliveryAddress: '',
    status: 'Draft' as OrderStatus,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        supplierName: initialData.supplierName,
        itemNumber: initialData.itemNumber,
        itemDescription: initialData.itemDescription,
        quantity: initialData.quantity,
        unitOfMeasure: initialData.unitOfMeasure,
        unitPrice: initialData.unitPrice,
        freightCost: initialData.freightCost,
        deliveryDate: initialData.deliveryDate,
        deliveryAddress: initialData.deliveryAddress,
        status: initialData.status,
      });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Purchase Order' : 'New Purchase Order'}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Supplier Name"
            name="supplierName"
            value={formData.supplierName}
            onChange={handleChange}
            required
          />
          <Input
            label="Item Number"
            name="itemNumber"
            value={formData.itemNumber}
            onChange={handleChange}
            required
          />
        </div>

        <Input
          label="Item Description"
          name="itemDescription"
          value={formData.itemDescription}
          onChange={handleChange}
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Quantity"
            name="quantity"
            type="number"
            value={formData.quantity}
            onChange={handleChange}
            min={0}
            step="1"
            required
          />
          <Input
            label="Unit of Measure"
            name="unitOfMeasure"
            value={formData.unitOfMeasure}
            onChange={handleChange}
            placeholder="e.g., pcs, tons, ft"
            required
          />
          <Input
            label="Unit Price"
            name="unitPrice"
            type="number"
            value={formData.unitPrice}
            onChange={handleChange}
            min={0}
            step="0.01"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Freight Cost"
            name="freightCost"
            type="number"
            value={formData.freightCost}
            onChange={handleChange}
            min={0}
            step="0.01"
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

        <Input
          label="Delivery Address"
          name="deliveryAddress"
          value={formData.deliveryAddress}
          onChange={handleChange}
          required
        />

        <Select
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={statusOptions}
          required
        />

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {initialData ? 'Update' : 'Create'} Purchase Order
          </Button>
        </div>
      </form>
    </Modal>
  );
};
