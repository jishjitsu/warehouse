'use client';

import ActivityCard, { RecentActivityCard } from '@/components/ui/ActivityCard';
import { mockAssets, mockInsights, mockNotifications } from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function ActivityDashboard() {
  const totalAssets = mockAssets.length;
  const allocatedAssets = mockAssets.filter(asset => asset.status === 'allocated').length;
  const availableAssets = mockAssets.filter(asset => asset.status === 'available').length;
  const criticalInsights = mockInsights.filter(insight => insight.severity === 'critical' && !insight.resolved);
  const pendingNotifications = mockNotifications.filter(notification => !notification.read);
  const totalValue = mockAssets.reduce((sum, asset) => sum + asset.value, 0);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Activities</h1>
          <p className="text-gray-600 mt-1">Asset Management Dashboard</p>
        </div>
        <button className="bg-primary-blue text-white px-4 py-2 rounded-xl flex items-center space-x-2 hover:bg-blue-700 transition-colors">
          <span>New Activity</span>
          <PlusIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Main Activity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Asset Management Activity */}
        <ActivityCard
          icon="💻"
          title="Asset Management"
          subtitle={`Managing ${totalAssets} total assets`}
          duration={`${formatCurrency(totalValue)} value`}
          color="blue"
          size="large"
          onClick={() => console.log('Asset management clicked')}
        />
        
        {/* Alerts & Issues Activity */}
        <ActivityCard
          icon="⚠️"
          title="Critical Alerts"
          subtitle={`${criticalInsights.length} urgent issues`}
          duration={`${pendingNotifications.length} notifications`}
          color="red"
          size="large"
          onClick={() => console.log('Alerts clicked')}
        />
      </div>

      {/* Secondary Activity Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <ActivityCard
          icon="📱"
          title="Mobile"
          subtitle="Devices"
          duration={`${mockAssets.filter(a => a.type === 'phone').length} active`}
          color="blue"
          onClick={() => console.log('Mobile clicked')}
        />
        
        <ActivityCard
          icon="🖥️"
          title="Monitors"
          subtitle="Displays"
          duration={`${mockAssets.filter(a => a.type === 'monitor').length} units`}
          color="yellow"
          onClick={() => console.log('Monitors clicked')}
        />
        
        <ActivityCard
          icon="💿"
          title="Software"
          subtitle="Licenses"
          duration={`${mockAssets.filter(a => a.type === 'software_license').length} active`}
          color="purple"
          onClick={() => console.log('Software clicked')}
        />
        
        <ActivityCard
          icon="✅"
          title="Available"
          subtitle="Ready to assign"
          duration={`${availableAssets} assets`}
          color="green"
          onClick={() => console.log('Available clicked')}
        />
      </div>

      {/* Recent Section */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent</h2>
        <div className="space-y-3">
          <RecentActivityCard
            title="Asset Checkout"
            time="Today at 11:48"
            duration="MacBook Pro 14&quot;"
            color="blue"
            onClick={() => console.log('Asset checkout clicked')}
          />
          
          <RecentActivityCard
            title="License Renewal"
            time="Today at 11:47"
            duration="Adobe Creative Suite"
            color="yellow"
            onClick={() => console.log('License renewal clicked')}
          />
          
          <RecentActivityCard
            title="Return Completed"
            time="Today at 10:32"
            duration="iPhone 14 Pro"
            color="green"
            onClick={() => console.log('Return completed clicked')}
          />
          
          <RecentActivityCard
            title="QR Code Generated"
            time="Yesterday at 15:20"
            duration="Dell Monitor 27&quot;"
            color="purple"
            onClick={() => console.log('QR generated clicked')}
          />
          
          <RecentActivityCard
            title="Asset Added"
            time="Yesterday at 14:15"
            duration="Epson Projector"
            color="blue"
            onClick={() => console.log('Asset added clicked')}
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{allocatedAssets}</p>
            <p className="text-sm text-gray-600">Allocated</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{availableAssets}</p>
            <p className="text-sm text-gray-600">Available</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">{criticalInsights.length}</p>
            <p className="text-sm text-gray-600">Critical</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">{pendingNotifications.length}</p>
            <p className="text-sm text-gray-600">Pending</p>
          </div>
        </div>
      </div>
    </div>
  );
}
