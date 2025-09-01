'use client';

import { useState } from 'react';
import { mockInsights } from '@/data/mockData';
import { XMarkIcon, ExclamationTriangleIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface IssuesDialogProps {
  isOpen: boolean;
  onCloseAction: () => void;
}

export default function IssuesDialog({ isOpen, onCloseAction }: IssuesDialogProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all');
  
  if (!isOpen) return null;

  const unresolved = mockInsights.filter(insight => !insight.resolved);
  const filteredInsights = selectedFilter === 'all' 
    ? unresolved 
    : unresolved.filter(insight => insight.severity === selectedFilter);

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return '🔴';
      case 'high':
        return '🟠';
      case 'medium':
        return '🟡';
      case 'low':
        return '🟢';
      default:
        return '🔵';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'high':
        return 'bg-orange-50 border-orange-200 text-orange-800';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'low':
        return 'bg-green-50 border-green-200 text-green-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    const colors = {
      security: 'bg-red-100 text-red-800',
      compliance: 'bg-blue-100 text-blue-800',
      expiration: 'bg-orange-100 text-orange-800',
      unreturned: 'bg-purple-100 text-purple-800',
      maintenance: 'bg-yellow-100 text-yellow-800',
      duplicate: 'bg-gray-100 text-gray-800',
      utilization: 'bg-green-100 text-green-800',
      budget: 'bg-indigo-100 text-indigo-800',
      optimization: 'bg-teal-100 text-teal-800',
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <ExclamationTriangleIcon className="w-6 h-6 text-primary-red" />
            <h2 className="text-2xl font-bold text-gray-900">Issues Dashboard</h2>
            <span className="bg-primary-red text-white px-2 py-1 rounded-full text-sm font-medium">
              {filteredInsights.length}
            </span>
          </div>
          <button 
            onClick={onCloseAction}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Filters */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-wrap gap-2">
            {(['all', 'critical', 'high', 'medium', 'low'] as const).map(filter => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedFilter === filter
                    ? 'bg-primary-blue text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter === 'all' ? 'All Issues' : `${filter.charAt(0).toUpperCase() + filter.slice(1)} Priority`}
                {filter !== 'all' && (
                  <span className="ml-2 bg-white bg-opacity-20 px-1.5 py-0.5 rounded text-xs">
                    {unresolved.filter(i => i.severity === filter).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Issues List */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredInsights.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Issues Found</h3>
              <p className="text-gray-600">
                {selectedFilter === 'all' 
                  ? 'All issues have been resolved!' 
                  : `No ${selectedFilter} priority issues at this time.`}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredInsights.map((insight) => (
                <div
                  key={insight.id}
                  className={`border rounded-lg p-6 ${getSeverityColor(insight.severity)}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{getSeverityIcon(insight.severity)}</span>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{insight.title}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(insight.type)}`}>
                            {insight.type.replace('_', ' ').toUpperCase()}
                          </span>
                          <span className="text-sm text-gray-600">
                            {insight.affectedAssets.length} asset{insight.affectedAssets.length !== 1 ? 's' : ''} affected
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      {new Date(insight.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{insight.description}</p>

                  <div className="bg-white bg-opacity-60 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">💡 Recommended Solution:</h4>
                    <p className="text-gray-700">{insight.recommendedAction}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">Affected Assets:</span>
                      <div className="flex space-x-1">
                        {insight.affectedAssets.map(assetId => (
                          <span key={assetId} className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs font-mono">
                            {assetId}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="px-4 py-2 bg-primary-blue text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                        Take Action
                      </button>
                      <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                        Mark Resolved
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {filteredInsights.length} of {unresolved.length} unresolved issues
            </div>
            <button
              onClick={onCloseAction}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
