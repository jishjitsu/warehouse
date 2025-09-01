'use client';

import { useState } from 'react';
import { mockAssets, mockInsights, mockNotifications, mockRequirements } from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';
import { CubeIcon, ExclamationTriangleIcon, BellIcon, CheckCircleIcon, ClipboardDocumentListIcon, LightBulbIcon } from '@heroicons/react/24/outline';
import IssuesDialog from './IssuesDialog';
import AISuggestionsDialog from './AISuggestionsDialog';

export default function DashboardOverview() {
  const [showIssuesDialog, setShowIssuesDialog] = useState(false);
  const [showAISuggestionsDialog, setShowAISuggestionsDialog] = useState(false);

  const totalAssets = mockAssets.length;
  const allocatedAssets = mockAssets.filter(asset => asset.status === 'allocated').length;
  const availableAssets = mockAssets.filter(asset => asset.status === 'available').length;
  const totalValue = mockAssets.reduce((sum, asset) => sum + asset.value, 0);
  
  const allIssues = mockInsights.filter(insight => !insight.resolved);
  const pendingNotifications = mockNotifications.filter(notification => !notification.read);
  const pendingRequirements = mockRequirements.filter(req => !req.fulfilled);

  const stats = [
    {
      name: 'Total Assets',
      value: totalAssets.toString(),
      icon: CubeIcon,
      color: 'text-primary-blue',
      bgColor: 'bg-blue-50',
    },
    {
      name: 'Allocated',
      value: allocatedAssets.toString(),
      icon: CheckCircleIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      name: 'Available',
      value: availableAssets.toString(),
      icon: CubeIcon,
      color: 'text-primary-blue',
      bgColor: 'bg-blue-50',
    },
    {
      name: 'Issues',
      value: allIssues.length.toString(),
      icon: ExclamationTriangleIcon,
      color: 'text-primary-red',
      bgColor: 'bg-red-50',
    },
  ];

  const handleNavigateToRequirements = () => {
    // This will be handled by the parent component's tab navigation
    if (typeof window !== 'undefined') {
      const event = new CustomEvent('navigate-to-tab', { detail: { tab: 'requirements' } });
      window.dispatchEvent(event);
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-blue to-blue-600 text-white rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-4">Welcome to Warehouse.AI</h2>
        <p className="text-lg text-blue-100 mb-6">
          Your AI-powered assistant for efficient asset management and allocation
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold">{formatCurrency(totalValue)}</div>
            <div className="text-sm text-blue-100">Total Asset Value</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold">{allIssues.length}</div>
            <div className="text-sm text-blue-100">Critical Alerts</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold">{pendingNotifications.length}</div>
            <div className="text-sm text-blue-100">Pending Actions</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center">
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Issues */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <ExclamationTriangleIcon className="w-5 h-5 text-primary-red mr-2" />
                Issues
              </h3>
              <button 
                onClick={() => setShowIssuesDialog(true)}
                className="text-sm text-primary-blue hover:text-blue-700 font-medium"
              >
                View All ({allIssues.length})
              </button>
            </div>
            <div className="space-y-3">
              {allIssues.slice(0, 3).map((issue) => (
                <div key={issue.id} className={`p-3 rounded-lg border ${
                  issue.severity === 'critical' ? 'bg-red-50 border-red-200' :
                  issue.severity === 'high' ? 'bg-orange-50 border-orange-200' :
                  'bg-yellow-50 border-yellow-200'
                }`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-sm">{issue.title}</h4>
                      <p className="text-xs text-gray-600 mt-1">{issue.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          issue.severity === 'critical' ? 'bg-red-100 text-red-800' :
                          issue.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {issue.severity.toUpperCase()}
                        </span>
                        <span className="text-xs text-gray-500">
                          {issue.affectedAssets.length} asset{issue.affectedAssets.length !== 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {allIssues.length === 0 && (
                <div className="text-center py-6 text-gray-500">
                  <CheckCircleIcon className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <p className="text-sm">No active issues</p>
                </div>
              )}
            </div>
        </div>

        {/* Requirements */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <ClipboardDocumentListIcon className="w-5 h-5 text-primary-blue mr-2" />
                Requirements
              </h3>
              <button 
                onClick={handleNavigateToRequirements}
                className="text-sm text-primary-blue hover:text-blue-700 font-medium"
              >
                View All ({pendingRequirements.length})
              </button>
            </div>
            <div className="space-y-3">
              {pendingRequirements.slice(0, 3).map((req) => (
                <div key={req.id} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-sm">{req.type.replace('_', ' ').toUpperCase()}</h4>
                      <p className="text-xs text-gray-600 mt-1">
                        Requested by {req.requestedBy} • {req.requestDate}
                      </p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          req.priority === 'high' ? 'bg-red-100 text-red-800' :
                          req.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {req.priority.toUpperCase()} PRIORITY
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {pendingRequirements.length === 0 && (
                <div className="text-center py-6 text-gray-500">
                  <CheckCircleIcon className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <p className="text-sm">No pending requirements</p>
                </div>
              )}
            </div>
        </div>
      </div>


      {/* AI Insights Section */}
      <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <BellIcon className="w-6 h-6 text-purple-600 mr-2" />
            AI-Powered Insights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
              <div className="text-3xl font-bold text-primary-blue">{mockAssets.filter(a => a.status === 'available').length}</div>
              <p className="text-sm text-gray-600 mt-1">Assets Ready for Assignment</p>
              <p className="text-xs text-blue-600 mt-2">Based on current inventory</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg border border-yellow-200">
              <div className="text-3xl font-bold text-primary-yellow">${Math.round(totalValue / totalAssets).toLocaleString()}</div>
              <p className="text-sm text-gray-600 mt-1">Average Asset Value</p>
              <p className="text-xs text-yellow-600 mt-2">Optimizing cost efficiency</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
              <div className="text-3xl font-bold text-green-600">{Math.round((allocatedAssets / totalAssets) * 100)}%</div>
              <p className="text-sm text-gray-600 mt-1">Asset Utilization Rate</p>
              <p className="text-xs text-green-600 mt-2">Maximizing resource usage</p>
            </div>
          </div>
          <div className="mt-6 flex justify-center">
            <button 
              onClick={() => setShowAISuggestionsDialog(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
            >
              <LightBulbIcon className="w-5 h-5" />
              <span>AI Model Roadmap</span>
            </button>
          </div>
      </div>

      {/* Issues Dialog */}
      <IssuesDialog 
        isOpen={showIssuesDialog} 
        onCloseAction={() => setShowIssuesDialog(false)} 
      />

      {/* AI Suggestions Dialog */}
      <AISuggestionsDialog 
        isOpen={showAISuggestionsDialog} 
        onCloseAction={() => setShowAISuggestionsDialog(false)} 
      />
    </div>
  );
}
