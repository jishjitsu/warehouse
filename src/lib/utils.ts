import { type ClassValue, clsx } from "clsx";
import { Asset, AIInsight } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function getAssetStatusColor(status: Asset['status']): string {
  switch (status) {
    case 'expired':
    case 'lost':
      return 'status-overdue';
    case 'maintenance':
      return 'status-warning';
    case 'allocated':
    case 'available':
      return 'status-normal';
    default:
      return 'status-normal';
  }
}

export function getInsightSeverityColor(severity: AIInsight['severity']): string {
  switch (severity) {
    case 'critical':
    case 'high':
      return 'text-primary-red bg-red-50 border-red-200';
    case 'medium':
      return 'text-primary-yellow bg-yellow-50 border-yellow-200';
    case 'low':
      return 'text-primary-blue bg-blue-50 border-blue-200';
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200';
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function isAssetOverdue(asset: Asset): boolean {
  if (asset.status === 'allocated' && asset.expirationDate) {
    return new Date(asset.expirationDate) < new Date();
  }
  return false;
}

export function getAssetIcon(type: Asset['type']): string {
  switch (type) {
    case 'laptop':
      return '💻';
    case 'monitor':
      return '🖥️';
    case 'phone':
      return '📱';
    case 'projector':
      return '📽️';
    case 'office_furniture':
      return '🪑';
    case 'software_license':
      return '💿';
    default:
      return '📦';
  }
}

export function generateQRData(assetId: string, employeeId: string, action: 'checkout' | 'return'): string {
  return JSON.stringify({
    assetId,
    employeeId,
    action,
    timestamp: new Date().toISOString(),
  });
}

export function parseQRData(qrData: string): {
  assetId: string;
  employeeId: string;
  action: 'checkout' | 'return';
  timestamp: string;
} | null {
  try {
    return JSON.parse(qrData);
  } catch {
    return null;
  }
}
