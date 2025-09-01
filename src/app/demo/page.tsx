'use client';

import { useState } from 'react';
import { CubeIcon, SparklesIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export default function CardEffectDemo() {
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  const demoCards = [
    {
      id: 1,
      title: 'iOS Development',
      subtitle: 'Active Session',
      time: '8 hrs',
      timeLabel: 'ALL TIME',
      icon: '📱',
      borderColor: 'border-blue-500',
      shadowColor: 'bg-blue-500',
      bgColor: 'bg-white',
      textColor: 'text-blue-600'
    },
    {
      id: 2,
      title: 'Cycling',
      subtitle: 'Workout Complete',
      time: '3 hrs',
      timeLabel: 'ALL TIME',
      icon: '🚴‍♀️',
      borderColor: 'border-red-500',
      shadowColor: 'bg-red-500',
      bgColor: 'bg-white',
      textColor: 'text-red-600'
    },
    {
      id: 3,
      title: 'Spanish Practice',
      subtitle: 'Today at 11:48',
      time: '3 min',
      timeLabel: 'SESSION',
      icon: '🇪🇸',
      borderColor: 'border-yellow-500',
      shadowColor: 'bg-yellow-500',
      bgColor: 'bg-white',
      textColor: 'text-yellow-600'
    },
    {
      id: 4,
      title: 'Asset Management',
      subtitle: 'Smart Analytics',
      time: '247',
      timeLabel: 'ASSETS',
      icon: '📊',
      borderColor: 'border-purple-500',
      shadowColor: 'bg-purple-500',
      bgColor: 'bg-white',
      textColor: 'text-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Card Effect Demo</h1>
          <p className="text-gray-600">Layered offset effect with solid shadow backgrounds</p>
        </div>

        {/* Demo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {demoCards.map((card) => (
            <div
              key={card.id}
              className="relative cursor-pointer transform transition-transform duration-200 hover:scale-105"
              onClick={() => setSelectedCard(selectedCard === card.id ? null : card.id)}
            >
              {/* Shadow Card (Back Layer) */}
              <div 
                className={`absolute top-2 left-2 w-full h-full ${card.shadowColor} rounded-2xl border-4 border-transparent`}
              ></div>
              
              {/* Main Card (Front Layer) */}
              <div 
                className={`relative ${card.bgColor} ${card.borderColor} border-4 rounded-2xl p-6 min-h-[200px] flex flex-col justify-between`}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{card.icon}</div>
                  <div className="text-xs text-gray-400 font-medium">1 OF 1</div>
                </div>

                {/* Card Content */}
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className={`font-bold text-lg ${card.textColor} mb-1`}>
                    {card.title}
                  </h3>
                  {card.subtitle && (
                    <p className="text-sm text-gray-500 mb-3">{card.subtitle}</p>
                  )}
                </div>

                {/* Card Footer */}
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {card.time}
                  </div>
                  <div className="text-xs text-gray-400 font-medium">
                    {card.timeLabel}
                  </div>
                </div>

                {/* Selection Indicator */}
                {selectedCard === card.id && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircleIcon className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Asset Management Cards Demo */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Asset Management Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Total Assets Card */}
            <div className="relative">
              {/* Shadow */}
              <div className="absolute top-2 left-2 w-full h-full bg-blue-600 rounded-xl border-4 border-transparent"></div>
              {/* Main Card */}
              <div className="relative bg-white border-4 border-blue-600 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <CubeIcon className="w-8 h-8 text-blue-600" />
                  <span className="text-xs text-gray-400 font-medium">ASSETS</span>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">247</div>
                  <div className="text-sm font-medium text-blue-600">Total Assets</div>
                </div>
              </div>
            </div>

            {/* AI Insights Card */}
            <div className="relative">
              {/* Shadow */}
              <div className="absolute top-2 left-2 w-full h-full bg-yellow-500 rounded-xl border-4 border-transparent"></div>
              {/* Main Card */}
              <div className="relative bg-white border-4 border-yellow-500 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <SparklesIcon className="w-8 h-8 text-yellow-600" />
                  <span className="text-xs text-gray-400 font-medium">AI</span>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">12</div>
                  <div className="text-sm font-medium text-yellow-600">Smart Insights</div>
                </div>
              </div>
            </div>

            {/* Pending Actions Card */}
            <div className="relative">
              {/* Shadow */}
              <div className="absolute top-2 left-2 w-full h-full bg-red-600 rounded-xl border-4 border-transparent"></div>
              {/* Main Card */}
              <div className="relative bg-white border-4 border-red-600 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <ClockIcon className="w-8 h-8 text-red-600" />
                  <span className="text-xs text-gray-400 font-medium">URGENT</span>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">5</div>
                  <div className="text-sm font-medium text-red-600">Pending Actions</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">How to Create This Effect</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">HTML Structure:</h4>
              <div className="bg-gray-100 p-3 rounded text-sm font-mono">
                {`<div className="relative">
  <!-- Shadow Card -->
  <div className="absolute top-2 left-2 
                  w-full h-full 
                  bg-blue-500 rounded-xl"></div>
  
  <!-- Main Card -->
  <div className="relative bg-white 
                  border-4 border-blue-500 
                  rounded-xl p-6">
    Content here
  </div>
</div>`}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Key Points:</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Use <code className="bg-gray-200 px-1 rounded">relative</code> container</li>
                <li>• Shadow card: <code className="bg-gray-200 px-1 rounded">absolute</code> positioned</li>
                <li>• Offset: <code className="bg-gray-200 px-1 rounded">top-2 left-2</code> (8px offset)</li>
                <li>• Same border radius for both layers</li>
                <li>• Main card sits on top with higher z-index</li>
                <li>• Use matching colors for border and shadow</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CSS Classes Demo */}
        <div className="mt-8 bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">CSS Classes for Different Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-blue-600 mb-1">Blue Theme</div>
              <div className="space-y-1 text-xs">
                <div>border-blue-500</div>
                <div>bg-blue-500</div>
                <div>text-blue-600</div>
              </div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-red-600 mb-1">Red Theme</div>
              <div className="space-y-1 text-xs">
                <div>border-red-500</div>
                <div>bg-red-500</div>
                <div>text-red-600</div>
              </div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-yellow-600 mb-1">Yellow Theme</div>
              <div className="space-y-1 text-xs">
                <div>border-yellow-500</div>
                <div>bg-yellow-500</div>
                <div>text-yellow-600</div>
              </div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-purple-600 mb-1">Purple Theme</div>
              <div className="space-y-1 text-xs">
                <div>border-purple-500</div>
                <div>bg-purple-500</div>
                <div>text-purple-600</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
