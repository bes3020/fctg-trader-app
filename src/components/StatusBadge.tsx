import React from 'react';
import type { OrderStatus, LoadStatus } from '../types';

interface StatusBadgeProps {
  status: OrderStatus | LoadStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'Delivered':
      case 'Completed':
      case 'Received':
        return 'bg-green-100 text-green-800';
      case 'In Transit':
      case 'Active':
      case 'Confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'Backorder':
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      case 'Partially Shipped':
      case 'Ready to Ship':
        return 'bg-yellow-100 text-yellow-800';
      case 'Draft':
      case 'Submitted':
      case 'Scheduled':
      case 'Returned':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
        status
      )}`}
    >
      {status}
    </span>
  );
};
