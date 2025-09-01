'use client';

import { mockAssets, mockEmployees } from '@/data/mockData';
import { formatDate } from '@/lib/utils';
import { QrCodeIcon, UserIcon } from '@heroicons/react/24/outline';

interface EmployeeViewProps {
  employeeEmail: string;
}

export default function EmployeeView({ employeeEmail }: EmployeeViewProps) {
  // Find the employee
  const employee = mockEmployees.find(emp => emp.email === employeeEmail);
  
  if (!employee) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <UserIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Employee Not Found</h2>
          <p className="text-gray-600">No employee found with email: {employeeEmail}</p>
        </div>
      </div>
    );
  }

  // Get assigned assets
  const assignedAssets = mockAssets.filter(asset => 
    employee.assignedAssets.includes(asset.id)
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Employee Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <UserIcon className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{employee.name}</h1>
              <p className="text-gray-600">{employee.department} • {employee.role}</p>
              <p className="text-sm text-gray-500">{employee.email}</p>
            </div>
          </div>
        </div>

        {/* Assigned Devices */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <QrCodeIcon className="w-6 h-6 text-blue-600 mr-2" />
            My Assigned Devices
          </h2>

          {assignedAssets.length === 0 ? (
            <div className="text-center py-12">
              <QrCodeIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Devices Assigned</h3>
              <p className="text-gray-600">You currently have no devices assigned to you.</p>
            </div>
          ) : (
            <div className={`${assignedAssets.length === 1 ? 'flex justify-center' : 'grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center'}`}>
              {assignedAssets.map((asset) => (
                <div key={asset.id} className={`border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow ${assignedAssets.length === 1 ? 'max-w-sm w-full' : 'w-full max-w-sm'}`}>
                  <div className="text-center">
                    {/* Device Name */}
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{asset.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{asset.serialNumber}</p>
                    
                    {/* QR Code Display */}
                    <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 mb-4">
                      <div className="text-center">
                        <QrCodeIcon className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm font-medium text-gray-700">QR Code</p>
                        <p className="text-xs text-gray-500 mt-1">{asset.qrCode}</p>
                      </div>
                    </div>

                    {/* Device Info */}
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          asset.status === 'allocated' ? 'bg-green-100 text-green-800' :
                          asset.status === 'available' ? 'bg-blue-100 text-blue-800' :
                          asset.status === 'maintenance' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {asset.status}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Scanned:</span>
                        <span className="text-gray-900">
                          {asset.lastScanned ? formatDate(asset.lastScanned) : 'Never'}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-gray-600">Condition:</span>
                        <span className="text-gray-900 capitalize">{asset.condition}</span>
                      </div>
                    </div>

                    {/* Action Note */}
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                      <p className="text-xs text-blue-700">
                        <strong>📱 Scan this QR code</strong> when returning or checking out this device
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Instructions */}
          <div className="mt-8 bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">📋 Instructions:</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Use the QR codes above to check in/out your devices</li>
              <li>• Scan the QR code during logout to update device status</li>
              <li>• Contact IT support if you need additional devices</li>
              <li>• Report any issues or damages immediately</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
