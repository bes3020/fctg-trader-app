import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { Input } from './Input';
import { Button } from './Button';
import type { InventoryItem } from '../types';

interface InventoryFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<InventoryItem, 'id' | 'inventoryId' | 'quantityAvailable'>) => void;
  initialData?: InventoryItem | null;
}

export const InventoryForm: React.FC<InventoryFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const [formData, setFormData] = useState({
    itemNumber: '',
    itemDescription: '',
    quantityOnHand: 0,
    quantityReserved: 0,
    unitOfMeasure: '',
    traderId: '',
    warehouseCity: '',
    warehouseState: '',
    reorderPoint: 0,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        itemNumber: initialData.itemNumber,
        itemDescription: initialData.itemDescription,
        quantityOnHand: initialData.quantityOnHand,
        quantityReserved: initialData.quantityReserved,
        unitOfMeasure: initialData.unitOfMeasure,
        traderId: initialData.traderId,
        warehouseCity: initialData.warehouseCity,
        warehouseState: initialData.warehouseState,
        reorderPoint: initialData.reorderPoint,
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      title={initialData ? 'Edit Inventory Item' : 'New Inventory Item'}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Item Number" name="itemNumber" value={formData.itemNumber} onChange={handleChange} required />
          <Input label="Trader ID" name="traderId" value={formData.traderId} onChange={handleChange} required />
        </div>

        <Input label="Item Description" name="itemDescription" value={formData.itemDescription} onChange={handleChange} required />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="Quantity On Hand" name="quantityOnHand" type="number" value={formData.quantityOnHand} onChange={handleChange} min={0} step="1" required />
          <Input label="Quantity Reserved" name="quantityReserved" type="number" value={formData.quantityReserved} onChange={handleChange} min={0} step="1" required />
          <Input label="Unit of Measure" name="unitOfMeasure" value={formData.unitOfMeasure} onChange={handleChange} required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="Warehouse City" name="warehouseCity" value={formData.warehouseCity} onChange={handleChange} required />
          <Input label="Warehouse State" name="warehouseState" value={formData.warehouseState} onChange={handleChange} placeholder="e.g., CA, TX" required />
          <Input label="Reorder Point" name="reorderPoint" type="number" value={formData.reorderPoint} onChange={handleChange} min={0} step="1" required />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary">{initialData ? 'Update' : 'Create'} Item</Button>
        </div>
      </form>
    </Modal>
  );
};
