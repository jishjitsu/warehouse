'use client';

import { useState } from 'react';
import { mockInsights } from '@/data/mockData';
import { formatDate } from '@/lib/utils';
import { AIInsight } from '@/types';
import { LightBulbIcon, CheckIcon, XMarkIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

export default function AIInsights() {
  const [selectedInsight, setSelectedInsight] = useState<AIInsight | null>(null);
  const [filter, setFilter] = useState<'all' | 'unresolved' | 'resolved'>('unresolved');

  const filteredInsights = mockInsights.filter(insight => {
    if (filter === 'unresolved') return !insight.resolved;
    if (filter === 'resolved') return insight.resolved;
    return true;
  });

  const criticalCount = mockInsights.filter(i => i.severity === 'critical' && !i.resolved).length;
  const highCount = mockInsights.filter(i => i.severity === 'high' && !i.resolved).length;
  const totalUnresolved = mockInsights.filter(i => !i.resolved).length;

  const handleResolveInsight = (insightId: string) => {
    // In a real app, this would update the backend
    console.log(`Resolving insight ${insightId}`);
  };

  const getInsightIcon = (type: AIInsight['type']) => {
    switch (type) {
      case 'expiration':
        return '⏰';
      case 'unreturned':
        return '📤';
      case 'maintenance':
        return '🔧';
      case 'duplicate':
        return '👥';
      case 'optimization':
        return '📊';
      default:
        return '🔍';
    }
  };

  const getSeverityBadge = (severity: AIInsight['severity']) => {
    const colors = {
      critical: 'bg-red-100 text-red-800 border-red-200',
      high: 'bg-orange-100 text-orange-800 border-orange-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      low: 'bg-blue-100 text-blue-800 border-blue-200'
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${colors[severity]}`}>
        {severity.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <LightBulbIcon className="w-6 h-6 text-primary-yellow mr-2" />
            AI Insights & Alerts
          </h2>
          <p className="text-gray-600 mt-1">Automated analysis and recommendations for asset management</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="w-8 h-8 text-primary-red mr-3" />
            <div>
              <p className="text-2xl font-bold text-red-900">{criticalCount}</p>
              <p className="text-sm text-red-700">Critical Issues</p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="w-8 h-8 text-orange-600 mr-3" />
            <div>
              <p className="text-2xl font-bold text-orange-900">{highCount}</p>
              <p className="text-sm text-orange-700">High Priority</p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center">
            <LightBulbIcon className="w-8 h-8 text-primary-blue mr-3" />
            <div>
              <p className="text-2xl font-bold text-blue-900">{totalUnresolved}</p>
              <p className="text-sm text-blue-700">Total Unresolved</p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center">
            <CheckIcon className="w-8 h-8 text-green-600 mr-3" />
            <div>
              <p className="text-2xl font-bold text-green-900">{mockInsights.filter(i => i.resolved).length}</p>
              <p className="text-sm text-green-700">Resolved</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="card p-0 overflow-hidden">
        <div className="flex border-b border-gray-200">
          {[
            { key: 'unresolved', label: 'Unresolved', count: totalUnresolved },
            { key: 'all', label: 'All Insights', count: mockInsights.length },
            { key: 'resolved', label: 'Resolved', count: mockInsights.filter(i => i.resolved).length }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key as 'all' | 'unresolved' | 'resolved')}
              className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                filter === tab.key
                  ? 'border-primary-blue text-primary-blue bg-blue-50'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Insights List */}
      <div className="space-y-4">
        {filteredInsights.map((insight) => (
          <div key={insight.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <div className="text-2xl">{getInsightIcon(insight.type)}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{insight.title}</h3>
                    {getSeverityBadge(insight.severity)}
                    {insight.resolved && (
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 border border-green-200">
                        RESOLVED
                      </span>
                    )}
                  </div>
                  <p className="text-gray-700 mb-3">{insight.description}</p>
                  
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-3">
                    <p className="text-sm text-yellow-800">
                      <strong>Recommended Action:</strong> {insight.recommendedAction}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span>Created: {formatDate(insight.createdAt)}</span>
                      <span>Affects {insight.affectedAssets.length} asset(s)</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2 ml-4">
                <button
                  onClick={() => setSelectedInsight(insight)}
                  className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
                >
                  Details
                </button>
                {!insight.resolved && (
                  <button
                    onClick={() => handleResolveInsight(insight.id)}
                    className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded hover:bg-green-200"
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Recommendations */}
      <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
        <div className="flex items-start space-x-4">
          <div className="text-2xl">🤖</div>
          <div>
            <h3 className="text-lg font-semibold text-purple-900 mb-2">AI Recommendations</h3>
            <div className="space-y-3 text-sm text-purple-800">
              <div className="flex items-start space-x-2">
                <span className="text-purple-600">•</span>
                <span>Consider implementing a proactive license renewal system to avoid disruptions</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-purple-600">•</span>
                <span>Schedule quarterly asset audits to identify unreturned items early</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-purple-600">•</span>
                <span>Implement QR code scanning for all checkout/return processes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Insight Detail Modal */}
      {selectedInsight && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{getInsightIcon(selectedInsight.type)}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{selectedInsight.title}</h3>
                    {getSeverityBadge(selectedInsight.severity)}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedInsight(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Description</h4>
                  <p className="text-gray-700">{selectedInsight.description}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Recommended Action</h4>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <p className="text-yellow-800">{selectedInsight.recommendedAction}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Affected Assets</h4>
                  <div className="bg-gray-50 rounded-lg p-3">
                    {selectedInsight.affectedAssets.map((assetId, index) => (
                      <span key={assetId} className="text-sm text-gray-600">
                        {assetId}{index < selectedInsight.affectedAssets.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Type:</span>
                    <span className="ml-2 text-gray-600 capitalize">{selectedInsight.type}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Severity:</span>
                    <span className="ml-2">{getSeverityBadge(selectedInsight.severity)}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Created:</span>
                    <span className="ml-2 text-gray-600">{formatDate(selectedInsight.createdAt)}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Status:</span>
                    <span className={`ml-2 px-2 py-1 text-xs rounded ${
                      selectedInsight.resolved 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {selectedInsight.resolved ? 'Resolved' : 'Open'}
                    </span>
                  </div>
                </div>

                {!selectedInsight.resolved && (
                  <div className="flex space-x-3 pt-4 border-t">
                    <button
                      onClick={() => {
                        handleResolveInsight(selectedInsight.id);
                        setSelectedInsight(null);
                      }}
                      className="btn-primary"
                    >
                      Mark as Resolved
                    </button>
                    <button className="btn-warning">
                      Take Action
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
