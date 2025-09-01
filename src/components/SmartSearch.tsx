'use client';

import { useState } from 'react';
import { mockAssets, mockEmployees } from '@/data/mockData';
import { formatCurrency, getAssetIcon, getAssetStatusColor } from '@/lib/utils';
import { Asset, Employee } from '@/types';
import { MagnifyingGlassIcon, SparklesIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';

interface SearchResult {
  type: 'asset' | 'employee' | 'suggestion';
  data: Asset | Employee | { title: string; description: string; actions: string[] };
  relevance: number;
}

export default function SmartSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [chatMode, setChatMode] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{role: 'user' | 'assistant', content: string}>>([]);

  // Predefined smart queries
  const smartQueries = [
    "Show unallocated laptops in Mumbai",
    "Licenses expiring next month",
    "Assets not returned by employees",
    "Duplicate monitors in storage",
    "High-value assets without QR codes",
    "Maintenance items overdue",
  ];

  // AI-powered search simulation
  const performSmartSearch = async (searchQuery: string) => {
    setIsSearching(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const searchResults: SearchResult[] = [];
    
    // Parse natural language query
    const queryLower = searchQuery.toLowerCase();
    
    // Search assets
    mockAssets.forEach(asset => {
      let relevance = 0;
      
      // Keyword matching
      if (asset.name.toLowerCase().includes(queryLower)) relevance += 3;
      if (asset.serialNumber.toLowerCase().includes(queryLower)) relevance += 3;
      if (asset.type.includes(queryLower)) relevance += 2;
      if (asset.status.includes(queryLower)) relevance += 2;
      if (asset.location.toLowerCase().includes(queryLower)) relevance += 2;
      if (asset.assignedTo && asset.assignedTo.toLowerCase().includes(queryLower)) relevance += 2;
      
      // Semantic matching
      if (queryLower.includes('laptop') && asset.type === 'laptop') relevance += 3;
      if (queryLower.includes('monitor') && asset.type === 'monitor') relevance += 3;
      if (queryLower.includes('phone') && asset.type === 'phone') relevance += 3;
      if (queryLower.includes('projector') && asset.type === 'projector') relevance += 3;
      if (queryLower.includes('software') && asset.type === 'software_license') relevance += 3;
      
      if (queryLower.includes('unallocated') || queryLower.includes('available')) {
        if (asset.status === 'available') relevance += 3;
      }
      
      if (queryLower.includes('expiring') || queryLower.includes('expire')) {
        if (asset.expirationDate && new Date(asset.expirationDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)) {
          relevance += 4;
        }
      }
      
      if (queryLower.includes('overdue') || queryLower.includes('late')) {
        if (asset.status === 'expired' || asset.status === 'lost') relevance += 4;
      }
      
      if (queryLower.includes('mumbai') && asset.location.toLowerCase().includes('mumbai')) relevance += 2;
      if (queryLower.includes('office') && asset.location.toLowerCase().includes('office')) relevance += 2;
      if (queryLower.includes('storage') && asset.location.toLowerCase().includes('storage')) relevance += 2;
      
      if (relevance > 0) {
        searchResults.push({
          type: 'asset',
          data: asset,
          relevance
        });
      }
    });
    
    // Search employees
    mockEmployees.forEach(employee => {
      let relevance = 0;
      
      if (employee.name.toLowerCase().includes(queryLower)) relevance += 3;
      if (employee.email.toLowerCase().includes(queryLower)) relevance += 3;
      if (employee.department.toLowerCase().includes(queryLower)) relevance += 2;
      if (employee.role.toLowerCase().includes(queryLower)) relevance += 2;
      
      if (relevance > 0) {
        searchResults.push({
          type: 'employee',
          data: employee,
          relevance
        });
      }
    });
    
    // Add AI suggestions
    if (queryLower.includes('recommend') || queryLower.includes('suggest')) {
      searchResults.push({
        type: 'suggestion',
        data: {
          title: 'AI Recommendation',
          description: 'Based on your query, I suggest reviewing asset allocation patterns and considering bulk renewals for expiring licenses.',
          actions: ['Review allocations', 'Schedule renewals', 'Check inventory']
        },
        relevance: 5
      });
    }
    
    // Sort by relevance
    searchResults.sort((a, b) => b.relevance - a.relevance);
    
    setResults(searchResults);
    setIsSearching(false);
  };

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    if (searchQuery.trim()) {
      performSmartSearch(searchQuery);
    } else {
      setResults([]);
    }
  };

  const handleChatMessage = async (message: string) => {
    setChatMessages(prev => [...prev, { role: 'user', content: message }]);
    
    // Simulate AI response
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    let response = '';
    
    if (message.toLowerCase().includes('laptop')) {
      response = "I found several laptops in your inventory. Currently, you have 1 MacBook Pro allocated and 0 available. Would you like me to show you the details or help you find available alternatives?";
    } else if (message.toLowerCase().includes('expire')) {
      response = "I notice you have 1 software license (Adobe Creative Suite) that has already expired. This affects Mike Johnson's productivity. I recommend immediate renewal or reassignment.";
    } else if (message.toLowerCase().includes('return')) {
      response = "There are 2 assets that are overdue for return: iPhone 14 Pro (5 days overdue) and Adobe Creative Suite license. I can send automated reminders to the assigned employees.";
    } else {
      response = "I understand you're looking for asset information. Could you be more specific? For example, you can ask about specific asset types, locations, or employee assignments.";
    }
    
    setChatMessages(prev => [...prev, { role: 'assistant', content: response }]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <SparklesIcon className="w-6 h-6 text-primary-blue mr-2" />
            Smart Search
          </h2>
          <p className="text-gray-600 mt-1">Use natural language to find assets and get AI insights</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button
            onClick={() => setChatMode(!chatMode)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              chatMode ? 'bg-primary-blue text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <ChatBubbleLeftRightIcon className="w-5 h-5 inline mr-2" />
            Chat Mode
          </button>
        </div>
      </div>

      {!chatMode ? (
        <>
          {/* Search Bar */}
          <div className="card">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                type="text"
                placeholder="Try: 'Show unallocated laptops in Mumbai' or 'Licenses expiring next month'"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue"
              />
              {isSearching && (
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-blue"></div>
                </div>
              )}
            </div>
          </div>

          {/* Smart Query Suggestions */}
          {!query && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Try these smart queries:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {smartQueries.map((smartQuery, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(smartQuery)}
                    className="text-left p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200 hover:from-blue-100 hover:to-blue-200 transition-colors"
                  >
                    <SparklesIcon className="w-5 h-5 text-primary-blue mb-2" />
                    <p className="text-sm font-medium text-gray-900">{smartQuery}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Results */}
          {results.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Search Results ({results.length} found)
              </h3>
              
              {results.map((result, index) => (
                <div key={index} className="card hover:shadow-md transition-shadow cursor-pointer">
                  {result.type === 'asset' && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="text-3xl mr-4">{getAssetIcon((result.data as Asset).type)}</div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{(result.data as Asset).name}</h4>
                          <p className="text-sm text-gray-600">{(result.data as Asset).serialNumber}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getAssetStatusColor((result.data as Asset).status)}`}>
                              {(result.data as Asset).status}
                            </span>
                            <span className="text-sm text-gray-500">{(result.data as Asset).location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{formatCurrency((result.data as Asset).value)}</p>
                        <p className="text-sm text-gray-500">Relevance: {result.relevance}/5</p>
                      </div>
                    </div>
                  )}
                  
                  {result.type === 'employee' && (
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">{(result.data as Employee).name}</h4>
                        <p className="text-sm text-gray-600">{(result.data as Employee).email}</p>
                        <p className="text-sm text-gray-500">{(result.data as Employee).department} - {(result.data as Employee).role}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {(result.data as Employee).assignedAssets.length} assets assigned
                        </p>
                        <p className="text-sm text-gray-500">Relevance: {result.relevance}/5</p>
                      </div>
                    </div>
                  )}
                  
                  {result.type === 'suggestion' && (
                    <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg p-4 border border-yellow-200">
                      <div className="flex items-start">
                        <SparklesIcon className="w-6 h-6 text-primary-yellow mr-3 mt-1" />
                        <div>
                          <h4 className="font-semibold text-gray-900">{(result.data as { title: string; description: string; actions: string[] }).title}</h4>
                          <p className="text-sm text-gray-700 mt-1">{(result.data as { title: string; description: string; actions: string[] }).description}</p>
                          <div className="flex flex-wrap gap-2 mt-3">
                            {(result.data as { title: string; description: string; actions: string[] }).actions.map((action: string, actionIndex: number) => (
                              <button key={actionIndex} className="text-xs bg-primary-yellow text-black px-2 py-1 rounded">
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
          )}
        </>
      ) : (
        /* Chat Interface */
        <div className="card h-96 flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-4 border border-gray-200 rounded-lg">
            {chatMessages.length === 0 && (
              <div className="text-center text-gray-500 mt-12">
                <ChatBubbleLeftRightIcon className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>Ask me anything about your assets!</p>
                <p className="text-sm mt-2">Try: &quot;Which laptops are available?&quot; or &quot;What expires soon?&quot;</p>
              </div>
            )}
            
            {chatMessages.map((message, index) => (
              <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.role === 'user'
                    ? 'bg-primary-blue text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  {message.content}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 flex">
            <input
              type="text"
              placeholder="Ask about assets, employees, or get recommendations..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  const input = e.target as HTMLInputElement;
                  if (input.value.trim()) {
                    handleChatMessage(input.value);
                    input.value = '';
                  }
                }
              }}
            />
            <button
              onClick={() => {
                const input = document.querySelector('input[placeholder*="Ask about assets"]') as HTMLInputElement;
                if (input && input.value.trim()) {
                  handleChatMessage(input.value);
                  input.value = '';
                }
              }}
              className="btn-primary rounded-l-none"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
