import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';
import type { RentalOrder, OrderStatus } from '../types';

interface RentalOrderFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<RentalOrder, 'id' | 'roNumber' | 'createdDate' | 'orderType'>) => void;
  initialData?: RentalOrder | null;
}

const statusOptions = [
  { value: 'Draft', label: 'Draft' },
  { value: 'Confirmed', label: 'Confirmed' },
  { value: 'Active', label: 'Active' },
  { value: 'Returned', label: 'Returned' },
  { value: 'Completed', label: 'Completed' },
];

export const RentalOrderForm: React.FC<RentalOrderFormProps> = ({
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
    rentalRate: 0,
    freightCost: 0,
    rentalStartDate: '',
    rentalEndDate: '',
    minimumRentalPeriod: 0,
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
        rentalRate: initialData.rentalRate,
        freightCost: initialData.freightCost,
        rentalStartDate: initialData.rentalStartDate,
        rentalEndDate: initialData.rentalEndDate,
        minimumRentalPeriod: initialData.minimumRentalPeriod,
        deliveryAddress: initialData.deliveryAddress,
        scheduledLoads: initialData.scheduledLoads,
        customerPONumber: initialData.customerPONumber,
        paymentTerms: initialData.paymentTerms,
        shippingMethod: initialData.shippingMethod,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Rental Order' : 'New Rental Order'}
      size="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Customer ID" name="customerId" value={formData.customerId} onChange={handleChange} required />
          <Input label="Customer Name" name="customerName" value={formData.customerName} onChange={handleChange} required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Item Number" name="itemNumber" value={formData.itemNumber} onChange={handleChange} required />
          <Input label="Customer PO Number" name="customerPONumber" value={formData.customerPONumber} onChange={handleChange} required />
        </div>

        <Input label="Item Description" name="itemDescription" value={formData.itemDescription} onChange={handleChange} required />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="Quantity" name="quantity" type="number" value={formData.quantity} onChange={handleChange} min={0} step="1" required />
          <Input label="Unit of Measure" name="unitOfMeasure" value={formData.unitOfMeasure} onChange={handleChange} required />
          <Input label="Rental Rate (per day)" name="rentalRate" type="number" value={formData.rentalRate} onChange={handleChange} min={0} step="0.01" required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="Start Date" name="rentalStartDate" type="date" value={formData.rentalStartDate} onChange={handleChange} required />
          <Input label="End Date" name="rentalEndDate" type="date" value={formData.rentalEndDate} onChange={handleChange} required />
          <Input label="Minimum Days" name="minimumRentalPeriod" type="number" value={formData.minimumRentalPeriod} onChange={handleChange} min={0} step="1" required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Freight Cost" name="freightCost" type="number" value={formData.freightCost} onChange={handleChange} min={0} step="0.01" required />
          <Input label="Scheduled Loads" name="scheduledLoads" type="number" value={formData.scheduledLoads} onChange={handleChange} min={0} step="1" required />
        </div>

        <Input label="Delivery Address" name="deliveryAddress" value={formData.deliveryAddress} onChange={handleChange} required />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Payment Terms" name="paymentTerms" value={formData.paymentTerms} onChange={handleChange} required />
          <Input label="Shipping Method" name="shippingMethod" value={formData.shippingMethod} onChange={handleChange} required />
        </div>

        <Select label="Status" name="status" value={formData.status} onChange={handleChange} options={statusOptions} required />

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary">{initialData ? 'Update' : 'Create'} Rental Order</Button>
        </div>
      </form>
    </Modal>
  );
};
