'use client';

import React, { useState, useEffect } from 'react';
import DashboardOverview from '@/components/DashboardOverview';
import AssetTracker from '@/components/AssetTracker';
import AIInsights from '@/components/AIInsights';
import EmployeeView from '@/components/EmployeeView';
import { QrCodeIcon, ChartBarIcon, CubeIcon, LightBulbIcon, ClipboardDocumentListIcon, UserIcon, CogIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import logo from './../../kokok.png'
import AssetRequirements from '@/components/AssetRequirements';
import QRScanner from '@/components/QRScanner';
import { mockEmployees } from '@/data/mockData';

type TabType = 'overview' | 'assets' | 'insights' | 'qr' | 'requirements';
type ViewMode = 'admin' | 'employee';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [viewMode, setViewMode] = useState<ViewMode>('admin');
  const [selectedEmployee, setSelectedEmployee] = useState('john.doe@company.com'); // Default employee
  const [showModeModal, setShowModeModal] = useState(true); // Show modal on first load

  // Listen for navigation events from child components
  useEffect(() => {
    const handleNavigateToTab = (event: CustomEvent<{ tab: string }>) => {
      setActiveTab(event.detail.tab as TabType);
    };

    window.addEventListener('navigate-to-tab', handleNavigateToTab as EventListener);
    
    return () => {
      window.removeEventListener('navigate-to-tab', handleNavigateToTab as EventListener);
    };
  }, []);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: ChartBarIcon, component: DashboardOverview },
    { id: 'assets', name: 'Smart Assets', icon: CubeIcon, component: AssetTracker },
    { id: 'insights', name: 'AI Insights', icon: LightBulbIcon, component: AIInsights },
    { id: 'qr', name: 'QR Scanner', icon: QrCodeIcon, component: QRScanner },
    { id: 'requirements', name: 'Requirements', icon: ClipboardDocumentListIcon, component: AssetRequirements },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || DashboardOverview;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
               <Image src={logo} alt="Warehouse.AI" width={60} height={80} className="mr-2 mt-4 mb-4" />
               <h1 className="text-2xl mt-5 font-bold text-blue-600">AI</h1>
            </div>
            <div className="flex items-center space-x-4">
              {viewMode === 'employee' && (
                <select
                  value={selectedEmployee}
                  onChange={(e) => setSelectedEmployee(e.target.value)}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-blue"
                >
                  {mockEmployees.map((employee) => (
                    <option key={employee.email} value={employee.email}>
                      {employee.name}
                    </option>
                  ))}
                </select>
              )}
              <button
                onClick={() => setViewMode(viewMode === 'admin' ? 'employee' : 'admin')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  viewMode === 'admin'
                    ? 'bg-primary-blue text-white hover:bg-blue-700'
                    : 'bg-primary-yellow text-gray-900 hover:bg-yellow-400'
                }`}
              >
                {viewMode === 'admin' ? <CogIcon className="h-4 w-4" /> : <UserIcon className="h-4 w-4" />}
                <span>{viewMode === 'admin' ? 'Admin' : 'Employee'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      {viewMode === 'admin' && (
        <nav className="bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-primary-blue text-primary-blue'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {viewMode === 'employee' ? (
          <EmployeeView employeeEmail={selectedEmployee} />
        ) : (
          <ActiveComponent />
        )}
      </main>

      {/* Mode Switch Modal */}
      {showModeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4 shadow-xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserIcon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Switch Between Views
              </h3>
              <p className="text-gray-600 mb-6">
                Click the <span className="font-semibold text-blue-600">Admin</span> button in the top-right corner to switch between Admin and Employee views.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowModeModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Got it
                </button>
                <button
                  onClick={() => {
                    setViewMode('employee');
                    setShowModeModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-primary-yellow text-gray-900 rounded-lg hover:bg-yellow-400 transition-colors"
                >
                  Try Employee View
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
