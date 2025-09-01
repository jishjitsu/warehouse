export interface Asset {
  id: string;
  name: string;
  type: 'laptop' | 'monitor' | 'phone' | 'projector' | 'office_furniture' | 'software_license';
  serialNumber: string;
  status: 'allocated' | 'available' | 'maintenance' | 'expired' | 'lost';
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  assignedTo?: string;
  location: string;
  purchaseDate: string;
  expirationDate?: string;
  warrantyExpiry?: string;
  value: number;
  lastUpdated: string;
  lastScanned?: string;
  qrCode?: string;
  requirements?: AssetRequirement[];
}

export interface AssetRequirement {
  id: string;
  type: string;
  specifications: string[];
  priority: 'high' | 'medium' | 'low';
  requestedBy: string;
  requestDate: string;
  fulfilled: boolean;
  assignedAssetId?: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  assignedAssets: string[];
  lastCheckout?: string;
  pendingReturns: string[];
}

export interface CheckoutLog {
  id: string;
  employeeId: string;
  assetId: string;
  checkoutDate: string;
  expectedReturnDate: string;
  actualReturnDate?: string;
  status: 'checked_out' | 'returned' | 'overdue';
  qrScanned: boolean;
  notes?: string;
}

export interface AIInsight {
  id: string;
  type: 'duplicate' | 'unreturned' | 'expiration' | 'maintenance' | 'optimization' | 'security' | 'compliance' | 'utilization' | 'budget';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  affectedAssets: string[];
  recommendedAction: string;
  createdAt: string;
  resolved: boolean;
}

export interface Notification {
  id: string;
  employeeId: string;
  type: 'reminder' | 'warning' | 'expiration' | 'assignment';
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  actionRequired: boolean;
}
