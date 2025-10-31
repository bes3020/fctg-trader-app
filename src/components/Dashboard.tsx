import React from 'react';
import {
  ShoppingCart,
  Package,
  Home,
  Truck,
  Archive,
  AlertTriangle,
} from 'lucide-react';
import { useDashboard } from '../hooks/useStorage';
import { StatCard } from './StatCard';

export const Dashboard: React.FC = () => {
  const { stats, alerts } = useDashboard();

  const criticalAlerts = alerts.filter((a) => a.severity === 'critical');
  const warningAlerts = alerts.filter((a) => a.severity === 'warning');

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Purchase Orders"
          value={stats.totalPurchaseOrders}
          icon={ShoppingCart}
          color="blue"
        />
        <StatCard
          title="Sales Orders"
          value={stats.totalSalesOrders}
          icon={Package}
          color="green"
        />
        <StatCard
          title="Rental Orders"
          value={stats.totalRentalOrders}
          icon={Home}
          color="purple"
        />
        <StatCard
          title="Active Loads"
          value={stats.activeLoads}
          icon={Truck}
          color="orange"
        />
        <StatCard
          title="Inventory Items"
          value={stats.inventoryItems}
          icon={Archive}
          color="pink"
        />
      </div>

      {/* Action Items Panel */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            <h2 className="text-lg font-semibold text-gray-900">Action Items</h2>
            {alerts.length > 0 && (
              <span className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
                {alerts.length}
              </span>
            )}
          </div>
        </div>

        <div className="p-6">
          {alerts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No action items - everything looks good!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Critical Alerts */}
              {criticalAlerts.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-red-700 mb-2">
                    Critical ({criticalAlerts.length})
                  </h3>
                  <div className="space-y-2">
                    {criticalAlerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg"
                      >
                        <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-red-900">{alert.message}</p>
                          <p className="text-xs text-red-700 mt-1">
                            {alert.reference} - {alert.type}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Warning Alerts */}
              {warningAlerts.length > 0 && (
                <div className={criticalAlerts.length > 0 ? 'mt-4' : ''}>
                  <h3 className="text-sm font-semibold text-yellow-700 mb-2">
                    Warnings ({warningAlerts.length})
                  </h3>
                  <div className="space-y-2">
                    {warningAlerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
                      >
                        <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-yellow-900">{alert.message}</p>
                          <p className="text-xs text-yellow-700 mt-1">
                            {alert.reference} - {alert.type}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
