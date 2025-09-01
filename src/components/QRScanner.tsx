'use client';

import { useState, useRef, useCallback } from 'react';
import { mockAssets, mockEmployees } from '@/data/mockData';
import { generateQRData, parseQRData, formatDate, getAssetIcon } from '@/lib/utils';
import QRCode from 'react-qr-code';
import { QrCodeIcon, CameraIcon, CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/outline';

interface QRScanResult {
  success: boolean;
  message: string;
  assetId?: string;
  employeeId?: string;
  action?: 'checkout' | 'return';
  timestamp?: string;
}

export default function QRScanner() {
  const [mode, setMode] = useState<'generate' | 'scan'>('generate');
  const [selectedAssetId, setSelectedAssetId] = useState('');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
  const [qrAction, setQrAction] = useState<'checkout' | 'return'>('checkout');
  const [generatedQR, setGeneratedQR] = useState<string>('');
  const [scanResult, setScanResult] = useState<QRScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pendingReturns, setPendingReturns] = useState<Array<{
    assetId: string;
    employeeId: string;
    dueDate: string;
    overdue: boolean;
  }>>([
    {
      assetId: 'A003',
      employeeId: 'E002',
      dueDate: '2024-08-27',
      overdue: true
    },
    {
      assetId: 'A001',
      employeeId: 'E001',
      dueDate: '2024-09-15',
      overdue: false
    }
  ]);

  const generateQRCode = () => {
    if (selectedAssetId && selectedEmployeeId) {
      const qrData = generateQRData(selectedAssetId, selectedEmployeeId, qrAction);
      setGeneratedQR(qrData);
    }
  };

  const handleQRScan = useCallback((qrData: string) => {
    const parsed = parseQRData(qrData);
    
    if (!parsed) {
      setScanResult({
        success: false,
        message: 'Invalid QR code format'
      });
      return;
    }

    const asset = mockAssets.find(a => a.id === parsed.assetId);
    const employee = mockEmployees.find(e => e.id === parsed.employeeId);
    
    if (!asset || !employee) {
      setScanResult({
        success: false,
        message: 'Asset or employee not found'
      });
      return;
    }

    // Simulate processing the scan
    if (parsed.action === 'checkout') {
      setScanResult({
        success: true,
        message: `✅ Successfully checked out ${asset.name} to ${employee.name}`,
        assetId: parsed.assetId,
        employeeId: parsed.employeeId,
        action: parsed.action,
        timestamp: parsed.timestamp
      });
    } else {
      // Handle return
      const returnItem = pendingReturns.find(item => 
        item.assetId === parsed.assetId && item.employeeId === parsed.employeeId
      );
      
      if (returnItem) {
        setPendingReturns(prev => prev.filter(item => 
          !(item.assetId === parsed.assetId && item.employeeId === parsed.employeeId)
        ));
        
        setScanResult({
          success: true,
          message: `✅ Successfully returned ${asset.name} from ${employee.name}`,
          assetId: parsed.assetId,
          employeeId: parsed.employeeId,
          action: parsed.action,
          timestamp: parsed.timestamp
        });
      } else {
        setScanResult({
          success: false,
          message: 'No pending return found for this asset and employee combination'
        });
      }
    }
  }, [pendingReturns]);

  const simulateQRScan = (testData: string) => {
    setIsScanning(true);
    setTimeout(() => {
      handleQRScan(testData);
      setIsScanning(false);
    }, 2000);
  };

  const sendReturnReminder = (assetId: string, employeeId: string) => {
    const asset = mockAssets.find(a => a.id === assetId);
    const employee = mockEmployees.find(e => e.id === employeeId);
    
    if (asset && employee) {
      // Simulate sending reminder
      alert(`Reminder sent to ${employee.name} about returning ${asset.name}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <QrCodeIcon className="w-6 h-6 text-primary-blue mr-2" />
            QR Code Scanner
          </h2>
          <p className="text-gray-600 mt-1">Generate and scan QR codes for asset tracking</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button
            onClick={() => setMode('generate')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              mode === 'generate' 
                ? 'bg-primary-blue text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Generate QR
          </button>
          <button
            onClick={() => setMode('scan')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              mode === 'scan' 
                ? 'bg-primary-blue text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Scan QR
          </button>
        </div>
      </div>

      {mode === 'generate' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* QR Generator */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Generate QR Code</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Asset</label>
                <select
                  value={selectedAssetId}
                  onChange={(e) => setSelectedAssetId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue"
                >
                  <option value="">Choose an asset...</option>
                  {mockAssets.map(asset => (
                    <option key={asset.id} value={asset.id}>
                      {getAssetIcon(asset.type)} {asset.name} ({asset.serialNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee</label>
                <select
                  value={selectedEmployeeId}
                  onChange={(e) => setSelectedEmployeeId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue"
                >
                  <option value="">Choose an employee...</option>
                  {mockEmployees.map(employee => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name} ({employee.department})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Action</label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="action"
                      value="checkout"
                      checked={qrAction === 'checkout'}
                      onChange={(e) => setQrAction(e.target.value as 'checkout' | 'return')}
                      className="text-primary-blue"
                    />
                    <span className="ml-2 text-sm">Checkout</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="action"
                      value="return"
                      checked={qrAction === 'return'}
                      onChange={(e) => setQrAction(e.target.value as 'checkout' | 'return')}
                      className="text-primary-blue"
                    />
                    <span className="ml-2 text-sm">Return</span>
                  </label>
                </div>
              </div>

              <button
                onClick={generateQRCode}
                disabled={!selectedAssetId || !selectedEmployeeId}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Generate QR Code
              </button>
            </div>
          </div>

          {/* Generated QR Display */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Generated QR Code</h3>
            
            {generatedQR ? (
              <div className="text-center space-y-4">
                <div className="bg-white p-4 rounded-lg border inline-block">
                  <QRCode value={generatedQR} size={200} />
                </div>
                
                <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                  <p><strong>Asset:</strong> {mockAssets.find(a => a.id === selectedAssetId)?.name}</p>
                  <p><strong>Employee:</strong> {mockEmployees.find(e => e.id === selectedEmployeeId)?.name}</p>
                  <p><strong>Action:</strong> {qrAction}</p>
                  <p><strong>Generated:</strong> {formatDate(new Date().toISOString())}</p>
                </div>

                <div className="flex space-x-2">
                  <button className="btn-primary text-sm">Download QR</button>
                  <button className="btn-warning text-sm">Print QR</button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <QrCodeIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p>Select asset and employee to generate QR code</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* QR Scanner */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Scan QR Code</h3>
            
            <div className="space-y-4">
              <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                {isScanning ? (
                  <div className="space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto"></div>
                    <p className="text-gray-600">Scanning QR code...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <CameraIcon className="w-16 h-16 mx-auto text-gray-400" />
                    <p className="text-gray-600">Camera scanner would appear here</p>
                    <p className="text-sm text-gray-500">Point camera at QR code to scan</p>
                  </div>
                )}
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-500 mb-2">Or upload QR code image</p>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={(e) => {
                    // File upload simulation
                    if (e.target.files && e.target.files[0]) {
                      setIsScanning(true);
                      setTimeout(() => {
                        // Simulate successful scan
                        const testData = generateQRData('A001', 'E001', 'return');
                        handleQRScan(testData);
                        setIsScanning(false);
                      }, 2000);
                    }
                  }}
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-primary text-sm"
                  disabled={isScanning}
                >
                  Upload QR Image
                </button>
              </div>

              {/* Test QR Codes */}
              <div className="border-t pt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Test with Sample QR:</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => simulateQRScan(generateQRData('A003', 'E002', 'return'))}
                    className="w-full text-left text-sm bg-yellow-50 border border-yellow-200 p-2 rounded hover:bg-yellow-100"
                    disabled={isScanning}
                  >
                    📱 Return iPhone 14 Pro (Overdue)
                  </button>
                  <button
                    onClick={() => simulateQRScan(generateQRData('A001', 'E001', 'return'))}
                    className="w-full text-left text-sm bg-blue-50 border border-blue-200 p-2 rounded hover:bg-blue-100"
                    disabled={isScanning}
                  >
                    💻 Return MacBook Pro 14&quot;
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Scan Results */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Scan Results</h3>
            
            {scanResult ? (
              <div className={`p-4 rounded-lg border ${
                scanResult.success 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-red-50 border-red-200'
              }`}>
                <div className="flex items-start space-x-3">
                  {scanResult.success ? (
                    <CheckCircleIcon className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircleIcon className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className={`font-medium ${
                      scanResult.success ? 'text-green-800' : 'text-red-800'
                    }`}>
                      {scanResult.message}
                    </p>
                    {scanResult.success && scanResult.assetId && (
                      <div className="mt-2 text-sm text-gray-600">
                        <p>Asset: {mockAssets.find(a => a.id === scanResult.assetId)?.name}</p>
                        <p>Employee: {mockEmployees.find(e => e.id === scanResult.employeeId)?.name}</p>
                        <p>Action: {scanResult.action}</p>
                        <p>Time: {scanResult.timestamp ? formatDate(scanResult.timestamp) : 'Now'}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <QrCodeIcon className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>Scan a QR code to see results here</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Pending Returns & Reminders */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <ClockIcon className="w-5 h-5 text-primary-yellow mr-2" />
          Pending Returns & Reminders
        </h3>
        
        <div className="space-y-3">
          {pendingReturns.map((item) => {
            const asset = mockAssets.find(a => a.id === item.assetId);
            const employee = mockEmployees.find(e => e.id === item.employeeId);
            
            return (
              <div key={`${item.assetId}-${item.employeeId}`} className={`flex items-center justify-between p-4 rounded-lg border ${
                item.overdue 
                  ? 'bg-red-50 border-red-200' 
                  : 'bg-yellow-50 border-yellow-200'
              }`}>
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{asset ? getAssetIcon(asset.type) : '📦'}</div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {asset?.name || 'Unknown Asset'} 
                      {item.overdue && <span className="text-red-600 ml-2">(OVERDUE)</span>}
                    </p>
                    <p className="text-sm text-gray-600">
                      Assigned to: {employee?.name || 'Unknown Employee'}
                    </p>
                    <p className="text-xs text-gray-500">
                      Due: {formatDate(item.dueDate)}
                    </p>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => sendReturnReminder(item.assetId, item.employeeId)}
                    className={`px-3 py-1 text-sm rounded ${
                      item.overdue 
                        ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                        : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                    }`}
                  >
                    Send Reminder
                  </button>
                  <button
                    onClick={() => {
                      const qrData = generateQRData(item.assetId, item.employeeId, 'return');
                      setMode('generate');
                      setSelectedAssetId(item.assetId);
                      setSelectedEmployeeId(item.employeeId);
                      setQrAction('return');
                      setGeneratedQR(qrData);
                    }}
                    className="px-3 py-1 text-sm bg-blue-100 text-blue-700 hover:bg-blue-200 rounded"
                  >
                    Generate Return QR
                  </button>
                </div>
              </div>
            );
          })}
          
          {pendingReturns.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <CheckCircleIcon className="w-12 h-12 mx-auto mb-2 text-green-500" />
              <p>No pending returns</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
