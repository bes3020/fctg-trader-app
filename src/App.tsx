import { useState } from 'react';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Home,
  Archive,
  Truck,
  Database,
} from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { PurchaseOrders } from './components/PurchaseOrders';
import { SalesOrders } from './components/SalesOrders';
import { RentalOrders } from './components/RentalOrders';
import { Inventory } from './components/Inventory';
import { Loads } from './components/Loads';
import { Button } from './components/Button';
import { generateSampleData } from './utils/sampleData';

type TabType = 'dashboard' | 'purchase-orders' | 'sales-orders' | 'rental-orders' | 'inventory' | 'loads';

const tabs = [
  { id: 'dashboard' as TabType, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'purchase-orders' as TabType, label: 'Purchase Orders', icon: ShoppingCart },
  { id: 'sales-orders' as TabType, label: 'Sales Orders', icon: Package },
  { id: 'rental-orders' as TabType, label: 'Rental Orders', icon: Home },
  { id: 'inventory' as TabType, label: 'Inventory', icon: Archive },
  { id: 'loads' as TabType, label: 'Loads', icon: Truck },
];

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'purchase-orders':
        return <PurchaseOrders />;
      case 'sales-orders':
        return <SalesOrders />;
      case 'rental-orders':
        return <RentalOrders />;
      case 'inventory':
        return <Inventory />;
      case 'loads':
        return <Loads />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Package className="w-8 h-8 text-blue-600" />
              <h1 className="ml-3 text-xl font-bold text-gray-900">
                Commodity Trading System
              </h1>
            </div>
            <Button
              onClick={() => {
                generateSampleData();
                window.location.reload();
              }}
              variant="secondary"
              size="sm"
            >
              <Database className="w-4 h-4 mr-2" />
              Load Sample Data
            </Button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-4 py-3 text-sm font-medium
                    border-b-2 whitespace-nowrap transition-colors
                    ${
                      isActive
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-500">
            Commodity Trading System - Built for lumber and crane mat traders
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
