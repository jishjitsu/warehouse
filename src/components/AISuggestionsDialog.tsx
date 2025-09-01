'use client';

import { XMarkIcon, CpuChipIcon, ChartBarIcon, CogIcon, TrophyIcon } from '@heroicons/react/24/outline';

interface AISuggestionsDialogProps {
  isOpen: boolean;
  onCloseAction: () => void;
}

export default function AISuggestionsDialog({ isOpen, onCloseAction }: AISuggestionsDialogProps) {
  if (!isOpen) return null;

  const aiWorkflow = {
    productivityEngine: {
      name: "Adaptive Performance Analytics Engine (APAE)",
      description: "Multi-layered AI system combining behavioral analytics, productivity metrics, and predictive modeling",
      components: [
        {
          name: "Performance Correlation Matrix",
          description: "Real-time analysis linking device specifications to employee output metrics",
          metrics: ["Task completion rate", "Code commits/day", "Client interaction time", "Project delivery speed"]
        },
        {
          name: "Behavioral Pattern Recognition",
          description: "ML models tracking device usage patterns, application performance, and workflow optimization",
          algorithms: ["Random Forest", "LSTM Networks", "Gradient Boosting", "Reinforcement Learning"]
        },
        {
          name: "Predictive Asset Optimization",
          description: "Anticipates hardware needs based on project timelines, role changes, and performance trends",
          features: ["3-month performance forecasting", "Auto-provisioning triggers", "Capacity planning"]
        }
      ]
    },
    deviceAllocation: {
      tiers: [
        {
          name: "Tier 1 - High Performance",
          criteria: "Productivity score >85%, consistent output >6 months",
          devices: ["MacBook Pro M3 Max", "Dell XPS 15", "ThinkPad X1 Extreme"],
          benefits: "Latest hardware, premium accessories, priority support"
        },
        {
          name: "Tier 2 - Standard Performance", 
          criteria: "Productivity score 65-85%, stable performance",
          devices: ["MacBook Air M2", "Dell Inspiron 15", "ThinkPad E Series"],
          benefits: "Current-gen hardware, standard accessories"
        },
        {
          name: "Tier 3 - Development Track",
          criteria: "New hires, productivity <65%, improvement trajectory",
          devices: ["MacBook Air M1", "Dell Latitude 5000", "Refurbished Premium"],
          benefits: "Reliable hardware, mentorship programs, upgrade path"
        }
      ]
    },
    aiFeatures: [
      {
        feature: "Dynamic Device Matching",
        description: "AI matches optimal hardware to individual work patterns and role requirements",
        implementation: "Graph Neural Networks analyze user-device-task relationships"
      },
      {
        feature: "Productivity-Based Auto-Upgrade",
        description: "Automatic device upgrade recommendations based on sustained high performance",
        triggers: ["6-month avg productivity >90%", "Device bottleneck detection", "Role promotion"]
      },
      {
        feature: "Performance Decline Protection",
        description: "Early intervention system for productivity drops before device downgrade",
        actions: ["Performance coaching", "Workflow analysis", "Training recommendations", "30-day improvement plan"]
      },
      {
        feature: "Predictive Maintenance & Replacement",
        description: "AI predicts device failures and performance degradation before they impact productivity",
        algorithms: "Time-series analysis of device metrics, usage patterns, and failure indicators"
      },
      {
        feature: "Team Optimization Engine", 
        description: "Optimizes device allocation across teams for maximum collective productivity",
        benefits: "Project-based asset pools, cross-functional device sharing, resource load balancing"
      },
      {
        feature: "ROI Analytics & Justification",
        description: "Quantifies productivity gains from device upgrades to justify investments",
        metrics: "Cost per productivity unit, upgrade ROI tracking, budget optimization"
      }
    ]
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center space-x-3">
            <CpuChipIcon className="w-8 h-8 text-blue-600" />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Intelligent Asset Management AI</h2>
              <p className="text-sm text-gray-600">Productivity-Driven Device Allocation System</p>
            </div>
          </div>
          <button 
            onClick={onCloseAction}
            className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* AI Engine Overview */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-6 border border-blue-200">
            <div className="flex items-center space-x-3 mb-4">
              <CpuChipIcon className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-900">{aiWorkflow.productivityEngine.name}</h3>
            </div>
            <p className="text-gray-700 mb-6">{aiWorkflow.productivityEngine.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {aiWorkflow.productivityEngine.components.map((component, index) => (
                <div key={index} className="bg-white rounded-lg p-4 border border-blue-200">
                  <h4 className="font-semibold text-gray-900 mb-2">{component.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{component.description}</p>
                  {'metrics' in component && component.metrics && (
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">Key Metrics:</p>
                      {component.metrics.map((metric, i) => (
                        <div key={i} className="text-xs text-gray-500">• {metric}</div>
                      ))}
                    </div>
                  )}
                  {'algorithms' in component && component.algorithms && (
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">ML Algorithms:</p>
                      {component.algorithms.map((algo, i) => (
                        <div key={i} className="text-xs text-gray-500">• {algo}</div>
                      ))}
                    </div>
                  )}
                  {'features' in component && component.features && (
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">Features:</p>
                      {component.features.map((feature, i) => (
                        <div key={i} className="text-xs text-gray-500">• {feature}</div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Device Allocation Tiers */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl p-6 border border-green-200">
            <div className="flex items-center space-x-3 mb-4">
              <TrophyIcon className="w-6 h-6 text-green-600" />
              <h3 className="text-xl font-bold text-gray-900">Performance-Based Device Tiers</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {aiWorkflow.deviceAllocation.tiers.map((tier, index) => (
                <div key={index} className="bg-white rounded-lg p-5 border-2 border-green-200 hover:border-green-400 transition-colors">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className={`w-3 h-3 rounded-full ${
                      index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-blue-500' : 'bg-green-500'
                    }`}></div>
                    <h4 className="font-bold text-gray-900">{tier.name}</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{tier.criteria}</p>
                  
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-medium text-green-600 uppercase tracking-wide mb-1">Available Devices:</p>
                      {tier.devices.map((device, i) => (
                        <div key={i} className="text-sm text-gray-700">• {device}</div>
                      ))}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-green-600 uppercase tracking-wide mb-1">Benefits:</p>
                      <p className="text-sm text-gray-700">{tier.benefits}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Features */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-xl p-6 border border-purple-200">
            <div className="flex items-center space-x-3 mb-6">
              <CogIcon className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl font-bold text-gray-900">Advanced AI Features</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {aiWorkflow.aiFeatures.map((feature, index) => (
                <div key={index} className="bg-white rounded-lg p-5 border border-purple-200">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                    <span className="text-purple-600 mr-2">🤖</span>
                    {feature.feature}
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">{feature.description}</p>
                  
                  {'implementation' in feature && (
                    <div className="bg-purple-50 rounded-lg p-3">
                      <p className="text-xs font-medium text-purple-600 uppercase tracking-wide mb-1">Implementation:</p>
                      <p className="text-sm text-purple-800">{feature.implementation}</p>
                    </div>
                  )}
                  
                  {'triggers' in feature && feature.triggers && (
                    <div className="bg-purple-50 rounded-lg p-3">
                      <p className="text-xs font-medium text-purple-600 uppercase tracking-wide mb-1">Triggers:</p>
                      {feature.triggers.map((trigger, i) => (
                        <div key={i} className="text-sm text-purple-800">• {trigger}</div>
                      ))}
                    </div>
                  )}
                  
                  {'actions' in feature && feature.actions && (
                    <div className="bg-purple-50 rounded-lg p-3">
                      <p className="text-xs font-medium text-purple-600 uppercase tracking-wide mb-1">Actions:</p>
                      {feature.actions.map((action, i) => (
                        <div key={i} className="text-sm text-purple-800">• {action}</div>
                      ))}
                    </div>
                  )}
                  
                  {'algorithms' in feature && (
                    <div className="bg-purple-50 rounded-lg p-3">
                      <p className="text-xs font-medium text-purple-600 uppercase tracking-wide mb-1">Technology:</p>
                      <p className="text-sm text-purple-800">{feature.algorithms}</p>
                    </div>
                  )}
                  
                  {'benefits' in feature && (
                    <div className="bg-purple-50 rounded-lg p-3">
                      <p className="text-xs font-medium text-purple-600 uppercase tracking-wide mb-1">Benefits:</p>
                      <p className="text-sm text-purple-800">{feature.benefits}</p>
                    </div>
                  )}
                  
                  {'metrics' in feature && (
                    <div className="bg-purple-50 rounded-lg p-3">
                      <p className="text-xs font-medium text-purple-600 uppercase tracking-wide mb-1">Success Metrics:</p>
                      <p className="text-sm text-purple-800">{feature.metrics}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Implementation Roadmap */}
          <div className="bg-gradient-to-br from-orange-50 to-red-100 rounded-xl p-6 border border-orange-200">
            <div className="flex items-center space-x-3 mb-4">
              <ChartBarIcon className="w-6 h-6 text-orange-600" />
              <h3 className="text-xl font-bold text-gray-900">Implementation Roadmap</h3>
            </div>
            
            <div className="space-y-4">
              {[
                { phase: "Phase 1: Data Collection & Baseline", timeline: "Months 1-2", description: "Deploy monitoring agents, establish productivity baselines, integrate existing HR/project management systems" },
                { phase: "Phase 2: ML Model Training", timeline: "Months 3-4", description: "Train predictive models on historical data, validate performance correlation algorithms, establish tier thresholds" },
                { phase: "Phase 3: Pilot Program", timeline: "Months 5-6", description: "Deploy with select teams, A/B test allocation strategies, refine algorithms based on real-world feedback" },
                { phase: "Phase 4: Full Deployment", timeline: "Months 7-12", description: "Company-wide rollout, continuous learning integration, ROI measurement and optimization" }
              ].map((phase, index) => (
                <div key={index} className="flex items-start space-x-4 bg-white rounded-lg p-4 border border-orange-200">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{phase.phase}</h4>
                    <p className="text-sm text-orange-600 font-medium">{phase.timeline}</p>
                    <p className="text-sm text-gray-600 mt-1">{phase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Expected ROI:</span> 25-40% productivity increase, 20% reduction in IT costs
            </div>
            <button
              onClick={onCloseAction}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Begin Implementation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}