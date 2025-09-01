'use client';

import { useState } from 'react';
import { mockAssets } from '@/data/mockData';
import { formatCurrency, formatDate, getAssetStatusColor, getAssetIcon } from '@/lib/utils';
import { Asset } from '@/types';
import { MagnifyingGlassIcon, SparklesIcon, QrCodeIcon } from '@heroicons/react/24/outline';

interface SmartSearchResult {
  type: 'asset' | 'suggestion';
  data: Asset | {
    title: string;
    description: string;
    actions: string[];
  };
  relevance: number;
  matchReason?: string;
}

export default function AssetTracker() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [smartSearchMode, setSmartSearchMode] = useState(false);
  const [smartResults, setSmartResults] = useState<SmartSearchResult[]>([]);
  const [isSmartSearching, setIsSmartSearching] = useState(false);

  // Predefined smart search suggestions
  const smartSearchSuggestions = [
    "Show available laptops",
    "Laptops assigned to employees",
    "Assets expiring next month",
    "Overdue returns",
    "High-value assets over $1000",
    "Assets in maintenance",
    "Unassigned monitors",
    "Software licenses expiring soon",
    "Assets without QR codes",
    "Duplicate serial numbers"
  ];

  const filteredAssets = mockAssets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (asset.assignedTo && asset.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || asset.status === statusFilter;
    const matchesType = typeFilter === 'all' || asset.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const uniqueStatuses = Array.from(new Set(mockAssets.map(asset => asset.status)));
  const uniqueTypes = Array.from(new Set(mockAssets.map(asset => asset.type)));

  // Smart Search functionality
  const performSmartSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setSmartResults([]);
      return;
    }

    setIsSmartSearching(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const searchResults: SmartSearchResult[] = [];
    const queryLower = searchQuery.toLowerCase();
    
    // Search assets with AI-like relevance scoring
    mockAssets.forEach(asset => {
      let relevance = 0;
      const matchReasons: string[] = [];
      
      // Keyword matching
      if (asset.name.toLowerCase().includes(queryLower)) {
        relevance += 3;
        matchReasons.push('name match');
      }
      if (asset.serialNumber.toLowerCase().includes(queryLower)) {
        relevance += 3;
        matchReasons.push('serial number match');
      }
      if (asset.type.includes(queryLower)) {
        relevance += 2;
        matchReasons.push('type match');
      }
      if (asset.status.includes(queryLower)) {
        relevance += 2;
        matchReasons.push('status match');
      }
      if (asset.lastScanned && asset.lastScanned.toLowerCase().includes(queryLower)) {
        relevance += 1;
        matchReasons.push('last scanned match');
      }
      if (asset.assignedTo && asset.assignedTo.toLowerCase().includes(queryLower)) {
        relevance += 2;
        matchReasons.push('assignee match');
      }
      
      // Semantic matching for natural language queries
      if (queryLower.includes('laptop') && asset.type === 'laptop') {
        relevance += 3;
        matchReasons.push('laptop type');
      }
      if (queryLower.includes('monitor') && asset.type === 'monitor') {
        relevance += 3;
        matchReasons.push('monitor type');
      }
      if (queryLower.includes('phone') && asset.type === 'phone') {
        relevance += 3;
        matchReasons.push('phone type');
      }
      if (queryLower.includes('available') && asset.status === 'available') {
        relevance += 3;
        matchReasons.push('available status');
      }
      if (queryLower.includes('allocated') && asset.status === 'allocated') {
        relevance += 3;
        matchReasons.push('allocated status');
      }
      if (queryLower.includes('overdue') || queryLower.includes('expired')) {
        if (asset.status === 'expired' || asset.status === 'lost') {
          relevance += 4;
          matchReasons.push('overdue/expired');
        }
      }
      if (queryLower.includes('high value') || queryLower.includes('expensive')) {
        if (asset.value > 1000) {
          relevance += 3;
          matchReasons.push('high value');
        }
      }
      
      if (relevance > 0) {
        searchResults.push({
          type: 'asset',
          data: asset,
          relevance,
          matchReason: matchReasons.join(', ')
        });
      }
    });
    
    // Add AI suggestions based on query
    if (queryLower.includes('recommend') || queryLower.includes('suggest')) {
      searchResults.push({
        type: 'suggestion',
        data: {
          title: 'AI Recommendation',
          description: `Based on "${searchQuery}", I suggest checking available assets that match your criteria.`,
          actions: ['View available assets', 'Check asset requirements', 'Review allocation patterns']
        },
        relevance: 5,
        matchReason: 'AI recommendation'
      });
    }
    
    // Sort by relevance
    searchResults.sort((a, b) => b.relevance - a.relevance);
    
    setSmartResults(searchResults.slice(0, 10)); // Limit to top 10 results
    setIsSmartSearching(false);
  };

  // Handle search input change
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    
    // Trigger smart search for more complex queries
    if (value.length > 3 && smartSearchMode) {
      performSmartSearch(value);
    } else if (value.length === 0) {
      setSmartResults([]);
    }
  };

  // Handle smart search mode toggle
  const toggleSmartSearchMode = () => {
    setSmartSearchMode(!smartSearchMode);
    setSmartResults([]);
    if (searchTerm && !smartSearchMode) {
      // If switching to smart mode with existing search term, perform smart search
      performSmartSearch(searchTerm);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Asset Tracker</h2>
        <div className="mt-4 sm:mt-0">
          <button className="btn-primary">
            Add New Asset
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col gap-4">
          {/* Search Row */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={smartSearchMode ? 
                    "Try: 'Show available laptops' or 'High-value assets overdue'" : 
                    "Search assets, serial numbers, or assignees..."
                  }
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full pl-10 pr-16 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue"
                />
                {isSmartSearching && (
                  <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-blue"></div>
                  </div>
                )}
                <button
                  onClick={toggleSmartSearchMode}
                  className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded ${
                    smartSearchMode ? 'text-primary-blue' : 'text-gray-400 hover:text-gray-600'
                  }`}
                  title={smartSearchMode ? "Switch to Basic Search" : "Enable Smart Search"}
                >
                  <SparklesIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Smart Search Toggle Button */}
            <div className="sm:w-auto">
              <button
                onClick={toggleSmartSearchMode}
                className={`w-full sm:w-auto px-4 py-2 rounded-lg border transition-colors flex items-center justify-center space-x-2 ${
                  smartSearchMode
                    ? 'bg-primary-blue text-white border-primary-blue'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                <SparklesIcon className="w-4 h-4" />
                <span className="text-sm">Smart Search</span>
              </button>
            </div>
          </div>

          {/* Filter Row */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Status Filter */}
            <div className="sm:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue"
              >
                <option value="all">All Statuses</option>
                {uniqueStatuses.map(status => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div className="sm:w-48">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue"
              >
                <option value="all">All Types</option>
                {uniqueTypes.map(type => (
                  <option key={type} value={type}>
                    {type.replace('_', ' ').charAt(0).toUpperCase() + type.replace('_', ' ').slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Results Info */}
            <div className="flex-1 flex items-center justify-end">
              <span className="text-sm text-gray-500">
                {smartSearchMode && smartResults.length > 0 
                  ? `${smartResults.length} smart results` 
                  : `${filteredAssets.length} assets found`
                }
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Smart Search Suggestions */}
      {smartSearchMode && !searchTerm && smartResults.length === 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <SparklesIcon className="w-5 h-5 text-primary-blue mr-2" />
            Smart Search Suggestions
          </h3>
          <p className="text-gray-600 mb-4">Try these intelligent queries to find assets quickly:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {smartSearchSuggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSearchChange(suggestion)}
                className="text-left p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200 hover:from-blue-100 hover:to-blue-200 transition-colors group"
              >
                <div className="flex items-start space-x-3">
                  <SparklesIcon className="w-5 h-5 text-primary-blue mt-0.5 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{suggestion}</p>
                    <p className="text-xs text-gray-500 mt-1">Click to search</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          
          {/* Quick Tips */}
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-medium text-yellow-800 mb-2">💡 Smart Search Tips:</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Use natural language: &ldquo;Show me available laptops&rdquo;</li>
              <li>• Search by status: &ldquo;expired&rdquo;, &ldquo;available&rdquo;, &ldquo;allocated&rdquo;</li>
              <li>• Find by value: &ldquo;high-value assets&rdquo;, &ldquo;expensive equipment&rdquo;</li>
              <li>• Scan-based: &ldquo;recently scanned&rdquo;, &ldquo;unscanned assets&rdquo;</li>
            </ul>
          </div>
        </div>
      )}

      {/* Smart Search Results */}
      {smartSearchMode && smartResults.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <SparklesIcon className="w-5 h-5 text-primary-blue mr-2" />
            Smart Search Results ({smartResults.length})
          </h3>
          <div className="space-y-3">
            {smartResults.map((result, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                   onClick={() => result.type === 'asset' && setSelectedAsset(result.data as Asset)}>
                {result.type === 'asset' && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{getAssetIcon((result.data as Asset).type)}</div>
                      <div>
                        <h4 className="font-medium text-gray-900">{(result.data as Asset).name}</h4>
                        <p className="text-sm text-gray-600">{(result.data as Asset).serialNumber}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getAssetStatusColor((result.data as Asset).status)}`}>
                            {(result.data as Asset).status}
                          </span>
                          <span className="text-xs text-gray-500">
                            Match: {result.matchReason}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">{formatCurrency((result.data as Asset).value)}</p>
                      <p className="text-xs text-gray-500">Relevance: {result.relevance}/5</p>
                    </div>
                  </div>
                )}
                
                {result.type === 'suggestion' && (
                  <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg p-4 border border-yellow-200">
                    <div className="flex items-start space-x-3">
                      <SparklesIcon className="w-5 h-5 text-primary-yellow mt-1" />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{(result.data as {title: string; description: string; actions: string[]}).title}</h4>
                        <p className="text-sm text-gray-700 mt-1">{(result.data as {title: string; description: string; actions: string[]}).description}</p>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {(result.data as {title: string; description: string; actions: string[]}).actions.map((action: string, actionIndex: number) => (
                            <button key={actionIndex} className="text-xs bg-primary-yellow text-black px-2 py-1 rounded hover:bg-yellow-400">
                              {action}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Assets Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Asset
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Scanned
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAssets.map((asset) => (
                <tr key={asset.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedAsset(asset)}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-2xl mr-3">{getAssetIcon(asset.type)}</div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{asset.name}</div>
                        <div className="text-sm text-gray-500">{asset.serialNumber}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getAssetStatusColor(asset.status)}`}>
                      {asset.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {asset.assignedTo || 'Unassigned'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {asset.lastScanned ? formatDate(asset.lastScanned) : 'Never'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {formatCurrency(asset.value)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Generate QR code for asset
                      }}
                      className="text-primary-blue hover:text-blue-700"
                    >
                      <QrCodeIcon className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Asset Detail Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center">
                  <div className="text-3xl mr-4">{getAssetIcon(selectedAsset.type)}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{selectedAsset.name}</h3>
                    <p className="text-gray-500">{selectedAsset.serialNumber}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedAsset(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getAssetStatusColor(selectedAsset.status)}`}>
                    {selectedAsset.status}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
                  <p className="text-sm text-gray-900 capitalize">{selectedAsset.condition}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assigned To</label>
                  <p className="text-sm text-gray-900">{selectedAsset.assignedTo || 'Unassigned'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Scanned</label>
                  <p className="text-sm text-gray-900">{selectedAsset.lastScanned ? formatDate(selectedAsset.lastScanned) : 'Never scanned'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Purchase Date</label>
                  <p className="text-sm text-gray-900">{formatDate(selectedAsset.purchaseDate)}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
                  <p className="text-sm text-gray-900">{formatCurrency(selectedAsset.value)}</p>
                </div>
              </div>

              {selectedAsset.expirationDate && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expiration Date</label>
                  <p className="text-sm text-gray-900">{formatDate(selectedAsset.expirationDate)}</p>
                </div>
              )}

              <div className="flex space-x-3">
                <button className="btn-primary">Edit Asset</button>
                <button className="btn-warning">Generate QR Code</button>
                {selectedAsset.status === 'allocated' && (
                  <button className="btn-danger">Mark for Return</button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
