import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';
import type { SalesOrder, OrderStatus } from '../types';

interface SalesOrderFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<SalesOrder, 'id' | 'soNumber' | 'createdDate' | 'orderType'>) => void;
  initialData?: SalesOrder | null;
}

const statusOptions = [
  { value: 'Draft', label: 'Draft' },
  { value: 'Confirmed', label: 'Confirmed' },
  { value: 'Ready to Ship', label: 'Ready to Ship' },
  { value: 'Partially Shipped', label: 'Partially Shipped' },
  { value: 'In Transit', label: 'In Transit' },
  { value: 'Delivered', label: 'Delivered' },
];

export const SalesOrderForm: React.FC<SalesOrderFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const [formData, setFormData] = useState({
    customerId: '',
    customerName: '',
    itemNumber: '',
    itemDescription: '',
    quantity: 0,
    unitOfMeasure: '',
    unitPrice: 0,
    freightCost: 0,
    deliveryDate: '',
    deliveryAddress: '',
    scheduledLoads: 0,
    customerPONumber: '',
    paymentTerms: '',
    shippingMethod: '',
    status: 'Draft' as OrderStatus,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        customerId: initialData.customerId,
        customerName: initialData.customerName,
        itemNumber: initialData.itemNumber,
        itemDescription: initialData.itemDescription,
        quantity: initialData.quantity,
        unitOfMeasure: initialData.unitOfMeasure,
        unitPrice: initialData.unitPrice,
        freightCost: initialData.freightCost,
        deliveryDate: initialData.deliveryDate,
        deliveryAddress: initialData.deliveryAddress,
        scheduledLoads: initialData.scheduledLoads,
        customerPONumber: initialData.customerPONumber,
        paymentTerms: initialData.paymentTerms,
        shippingMethod: initialData.shippingMethod,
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
      title={initialData ? 'Edit Sales Order' : 'New Sales Order'}
      size="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Customer ID"
            name="customerId"
            value={formData.customerId}
            onChange={handleChange}
            required
          />
          <Input
            label="Customer Name"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Item Number"
            name="itemNumber"
            value={formData.itemNumber}
            onChange={handleChange}
            required
          />
          <Input
            label="Customer PO Number"
            name="customerPONumber"
            value={formData.customerPONumber}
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
          <Input
            label="Scheduled Loads"
            name="scheduledLoads"
            type="number"
            value={formData.scheduledLoads}
            onChange={handleChange}
            min={0}
            step="1"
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Payment Terms"
            name="paymentTerms"
            value={formData.paymentTerms}
            onChange={handleChange}
            placeholder="e.g., Net 30, COD"
            required
          />
          <Input
            label="Shipping Method"
            name="shippingMethod"
            value={formData.shippingMethod}
            onChange={handleChange}
            placeholder="e.g., FedEx, UPS, Freight"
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
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {initialData ? 'Update' : 'Create'} Sales Order
          </Button>
        </div>
      </form>
    </Modal>
  );
};
