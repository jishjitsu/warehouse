'use client';

import { useState } from 'react';
import { mockRequirements, mockAssets } from '@/data/mockData';
import { formatDate, getAssetIcon } from '@/lib/utils';
import { AssetRequirement, Asset } from '@/types';
import { ClipboardDocumentListIcon, PlusIcon, CheckCircleIcon, ClockIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

export default function AssetRequirements() {
  const [showNewForm, setShowNewForm] = useState(false);
  const [filter, setFilter] = useState<'all' | 'fulfilled' | 'pending'>('pending');
  
  const [newRequirement, setNewRequirement] = useState({
    type: '',
    specifications: [''],
    priority: 'medium' as AssetRequirement['priority'],
    requestedBy: '',
    notes: ''
  });

  const filteredRequirements = mockRequirements.filter(req => {
    if (filter === 'fulfilled') return req.fulfilled;
    if (filter === 'pending') return !req.fulfilled;
    return true;
  });

  const availableAssets = mockAssets.filter(asset => asset.status === 'available');
  
  // Find matching assets for a requirement
  const findMatchingAssets = (requirement: AssetRequirement): Asset[] => {
    return availableAssets.filter(asset => {
      // Basic type matching
      if (asset.type !== requirement.type) return false;
      
      // For demonstration, we'll match based on some criteria
      const specs = requirement.specifications.join(' ').toLowerCase();
      const assetName = asset.name.toLowerCase();
      
      // Simple keyword matching
      if (requirement.type === 'laptop') {
        if (specs.includes('16gb') && assetName.includes('pro')) return true;
        if (specs.includes('intel') || specs.includes('amd')) return true;
      }
      
      if (requirement.type === 'monitor') {
        if (specs.includes('27') && assetName.includes('27')) return true;
        if (specs.includes('4k') && assetName.includes('4k')) return true;
      }
      
      return false;
    });
  };

  const assignAsset = (requirementId: string, assetId: string) => {
    // In a real app, this would update the backend
    console.log(`Assigning asset ${assetId} to requirement ${requirementId}`);
    alert(`Asset assigned successfully! The system will update the allocation.`);
  };

  const addSpecification = () => {
    setNewRequirement(prev => ({
      ...prev,
      specifications: [...prev.specifications, '']
    }));
  };

  const updateSpecification = (index: number, value: string) => {
    setNewRequirement(prev => ({
      ...prev,
      specifications: prev.specifications.map((spec, i) => i === index ? value : spec)
    }));
  };

  const removeSpecification = (index: number) => {
    setNewRequirement(prev => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== index)
    }));
  };

  const submitNewRequirement = () => {
    // In a real app, this would submit to the backend
    console.log('New requirement:', newRequirement);
    alert('Requirement submitted successfully! The system will find matching assets.');
    setShowNewForm(false);
    setNewRequirement({
      type: '',
      specifications: [''],
      priority: 'medium' as AssetRequirement['priority'],
      requestedBy: '',
      notes: ''
    });
  };

  const getPriorityColor = (priority: AssetRequirement['priority']) => {
    switch (priority) {
      case 'high': return 'text-red-800 bg-red-100 border-red-200';
      case 'medium': return 'text-yellow-800 bg-yellow-100 border-yellow-200';
      case 'low': return 'text-blue-800 bg-blue-100 border-blue-200';
      default: return 'text-gray-800 bg-gray-100 border-gray-200';
    }
  };

  const getPriorityIcon = (priority: AssetRequirement['priority']) => {
    switch (priority) {
      case 'high': return <ExclamationTriangleIcon className="w-4 h-4" />;
      case 'medium': return <ClockIcon className="w-4 h-4" />;
      case 'low': return <ClipboardDocumentListIcon className="w-4 h-4" />;
      default: return <ClipboardDocumentListIcon className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <ClipboardDocumentListIcon className="w-6 h-6 text-primary-blue mr-2" />
            Asset Requirements
          </h2>
          <p className="text-gray-600 mt-1">Manage asset requests and automatic assignment system</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button
            onClick={() => setShowNewForm(!showNewForm)}
            className="btn-primary flex items-center"
          >
            <PlusIcon className="w-5 h-5 mr-2" />
            New Requirement
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center">
            <ClipboardDocumentListIcon className="w-8 h-8 text-primary-blue mr-3" />
            <div>
              <p className="text-2xl font-bold text-blue-900">{mockRequirements.length}</p>
              <p className="text-sm text-blue-700">Total Requirements</p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <div className="flex items-center">
            <ClockIcon className="w-8 h-8 text-primary-yellow mr-3" />
            <div>
              <p className="text-2xl font-bold text-yellow-900">
                {mockRequirements.filter(r => !r.fulfilled).length}
              </p>
              <p className="text-sm text-yellow-700">Pending</p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center">
            <CheckCircleIcon className="w-8 h-8 text-green-600 mr-3" />
            <div>
              <p className="text-2xl font-bold text-green-900">
                {mockRequirements.filter(r => r.fulfilled).length}
              </p>
              <p className="text-sm text-green-700">Fulfilled</p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="w-8 h-8 text-purple-600 mr-3" />
            <div>
              <p className="text-2xl font-bold text-purple-900">
                {mockRequirements.filter(r => r.priority === 'high' && !r.fulfilled).length}
              </p>
              <p className="text-sm text-purple-700">High Priority</p>
            </div>
          </div>
        </div>
      </div>

      {/* New Requirement Form */}
      {showNewForm && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Requirement</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Asset Type</label>
              <select
                value={newRequirement.type}
                onChange={(e) => setNewRequirement(prev => ({ ...prev, type: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue"
              >
                <option value="">Select type...</option>
                <option value="laptop">Laptop</option>
                <option value="monitor">Monitor</option>
                <option value="phone">Phone</option>
                <option value="projector">Projector</option>
                <option value="office_furniture">Office Furniture</option>
                <option value="software_license">Software License</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
              <select
                value={newRequirement.priority}
                onChange={(e) => setNewRequirement(prev => ({ ...prev, priority: e.target.value as AssetRequirement['priority'] }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Requested By</label>
              <input
                type="email"
                value={newRequirement.requestedBy}
                onChange={(e) => setNewRequirement(prev => ({ ...prev, requestedBy: e.target.value }))}
                placeholder="employee@company.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <input
                type="text"
                value={newRequirement.notes}
                onChange={(e) => setNewRequirement(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Additional requirements..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Specifications</label>
            <div className="space-y-2">
              {newRequirement.specifications.map((spec, index) => (
                <div key={index} className="flex space-x-2">
                  <input
                    type="text"
                    value={spec}
                    onChange={(e) => updateSpecification(index, e.target.value)}
                    placeholder="e.g., 16GB RAM, Intel i7, 512GB SSD"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue"
                  />
                  {newRequirement.specifications.length > 1 && (
                    <button
                      onClick={() => removeSpecification(index)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addSpecification}
                className="text-sm text-primary-blue hover:underline"
              >
                + Add specification
              </button>
            </div>
          </div>

          <div className="flex space-x-3 mt-6">
            <button
              onClick={submitNewRequirement}
              disabled={!newRequirement.type || !newRequirement.requestedBy}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Requirement
            </button>
            <button
              onClick={() => setShowNewForm(false)}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="card p-0 overflow-hidden">
        <div className="flex border-b border-gray-200">
          {[
            { key: 'pending', label: 'Pending', count: mockRequirements.filter(r => !r.fulfilled).length },
            { key: 'all', label: 'All Requirements', count: mockRequirements.length },
            { key: 'fulfilled', label: 'Fulfilled', count: mockRequirements.filter(r => r.fulfilled).length }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key as 'all' | 'fulfilled' | 'pending')}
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

      {/* Requirements List */}
      <div className="space-y-4">
        {filteredRequirements.map((requirement) => {
          const matchingAssets = findMatchingAssets(requirement);
          
          return (
            <div key={requirement.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="text-2xl">{getAssetIcon(requirement.type as Asset['type'])}</div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 capitalize">
                        {requirement.type.replace('_', ' ')} Request
                      </h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(requirement.priority)} flex items-center space-x-1`}>
                        {getPriorityIcon(requirement.priority)}
                        <span>{requirement.priority.toUpperCase()}</span>
                      </span>
                      {requirement.fulfilled && (
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 border border-green-200">
                          FULFILLED
                        </span>
                      )}
                    </div>
                    
                    <div className="space-y-2 mb-3">
                      <p><strong>Requested by:</strong> {requirement.requestedBy}</p>
                      <p><strong>Date:</strong> {formatDate(requirement.requestDate)}</p>
                      
                      <div>
                        <strong>Specifications:</strong>
                        <ul className="list-disc list-inside mt-1 text-sm text-gray-600">
                          {requirement.specifications.map((spec, index) => (
                            <li key={index}>{spec}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Matching Assets */}
                    {!requirement.fulfilled && matchingAssets.length > 0 && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <h4 className="font-medium text-green-800 mb-2">Available Matching Assets:</h4>
                        <div className="space-y-2">
                          {matchingAssets.slice(0, 2).map((asset) => (
                            <div key={asset.id} className="flex items-center justify-between bg-white p-2 rounded border">
                              <div className="flex items-center space-x-2">
                                <span className="text-lg">{getAssetIcon(asset.type)}</span>
                                <div>
                                  <p className="font-medium text-gray-900">{asset.name}</p>
                                  <p className="text-xs text-gray-500">{asset.serialNumber} • {asset.location}</p>
                                </div>
                              </div>
                              <button
                                onClick={() => assignAsset(requirement.id, asset.id)}
                                className="px-3 py-1 text-sm bg-primary-blue text-white rounded hover:bg-blue-700"
                              >
                                Assign
                              </button>
                            </div>
                          ))}
                          {matchingAssets.length > 2 && (
                            <p className="text-sm text-green-600">
                              +{matchingAssets.length - 2} more matching assets available
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {requirement.assignedAssetId && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <p className="text-blue-800">
                          <strong>Assigned Asset:</strong> {requirement.assignedAssetId}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex space-x-2 ml-4">
                  <button
                    onClick={() => console.log('View details for:', requirement.id)}
                    className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
                  >
                    Details
                  </button>
                  {!requirement.fulfilled && (
                    <button className="px-3 py-1 text-sm bg-primary-blue text-white rounded hover:bg-blue-700">
                      Process
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* AI Suggestions */}
      <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
        <div className="flex items-start space-x-4">
          <div className="text-2xl">🤖</div>
          <div>
            <h3 className="text-lg font-semibold text-purple-900 mb-2">Smart Assignment Suggestions</h3>
            <div className="space-y-3 text-sm text-purple-800">
              <div className="flex items-start space-x-2">
                <span className="text-purple-600">•</span>
                <span>Dell Monitor 27&quot; matches high-priority monitor requirement from David Brown</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-purple-600">•</span>
                <span>Consider bulk purchasing for 3 pending laptop requirements with similar specs</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-purple-600">•</span>
                <span>Adobe Photoshop license renewal needed for Lisa Garcia&apos;s requirement</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
