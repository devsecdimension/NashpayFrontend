// Auth Models
export interface AuthUser {
  id: string;
  name: string;
  fullName?: string;
  email: string;
  role: 'Admin' | 'Merchant' | 'Customer';
  businessName?: string;
  businessType?: string;
  phone?: string;
  kycStatus?: 'pending' | 'approved' | 'rejected';
  isActive?: boolean;
  createdAt?: string;
}

// User/Merchant Model
export interface User {
  id: string;
  name: string;
  fullName?: string;
  email: string;
  businessName: string;
  phone: string;
  kycStatus: 'pending' | 'approved' | 'rejected';
  status?: 'active' | 'inactive' | 'suspended';
  isActive?: boolean;
  role?: string;
  createdAt: Date;
}

// Wallet Model
export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  currency: string;
  totalReceived: number;
  totalWithdrawn: number;
  pendingPayouts: number;
}

// Transaction Model
export interface Transaction {
  id: string;
  merchantId: string;
  customerId?: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  type: 'payment' | 'payout' | 'refund';
  paymentMethod?: string;
  reference: string;
  description: string;
  fee: number;
  netAmount: number;
  createdAt: Date;
  updatedAt: Date;
  metadata?: Record<string, any>;
}

// API Key Model
export interface ApiKey {
  id: string;
  merchantId: string;
  name: string;
  publicKey: string;
  secretKey?: string;
  isActive: boolean;
  lastUsed?: Date;
  createdAt: Date;
}

// Settlement Model
export interface Settlement {
  id: string;
  merchantId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  createdAt: Date;
  completedAt?: Date;
}

// Dashboard Stats Model
export interface DashboardStats {
  totalBalance: number;
  todayRevenue: number;
  totalRevenue: number;
  pendingPayouts: number;
  monthlyTransactions: number;
  successRate: number;
}

// KYC Document Model
export interface KYCDocument {
  id: string;
  userId: string;
  type: 'national_id' | 'passport' | 'business_registration' | 'tax_certificate' | 'utility_bill';
  documentNumber: string;
  issueDate: Date;
  expiryDate: Date;
  issuedBy: string;
  fileUrl: string;
  status: 'pending' | 'verified' | 'rejected';
  rejectionReason?: string;
  uploadedAt: Date;
  verifiedAt?: Date;
}

// Merchant Model (Extended)
export interface Merchant {
  id: string;
  userId: string;
  businessName: string;
  businessType: 'sole_proprietor' | 'partnership' | 'corporation' | 'other';
  businessRegistration: string;
  taxId: string;
  website?: string;
  description?: string;
  kycStatus: 'pending' | 'approved' | 'rejected';
  kycDocuments: KYCDocument[];
  bankAccount: {
    bankName: string;
    accountNumber: string;
    accountHolder: string;
    accountType: string;
  };
  phoneNumber: string;
  address: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
  };
  status: 'active' | 'inactive' | 'suspended';
  monthlyTransactionVolume: number;
  monthlyTransactionCount: number;
  successRate: number;
  createdAt: Date;
  updatedAt: Date;
}

// Customer User Model
export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer';
  status: 'active' | 'inactive' | 'suspended';
  walletId: string;
  kycStatus: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
  updatedAt: Date;
  lastLogin?: Date;
  address?: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
  };
}

// Ledger Entry Model
export interface LedgerEntry {
  id: string;
  userId?: string;
  merchantId?: string;
  transactionId?: string;
  type: 'credit' | 'debit';
  amount: number;
  currency: string;
  balance: number;
  description: string;
  reference: string;
  category: 'payment' | 'payout' | 'refund' | 'fee' | 'interest' | 'adjustment';
  metadata?: Record<string, any>;
  createdAt: Date;
}

// Fraud Alert Model
export interface FraudAlert {
  id: string;
  merchantId?: string;
  customerId?: string;
  amount: number;
  reason: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'investigating' | 'resolved' | 'dismissed';
  transactionId?: string;
  detectedAt: Date;
  resolvedAt?: Date;
}

// Refund Model
export interface Refund {
  id: string;
  transactionId: string;
  originalAmount: number;
  refundAmount: number;
  status: 'pending' | 'processing' | 'completed' | 'rejected';
  initiatedDate: Date;
  completedDate?: Date;
  reason: string;
  customerName: string;
  customerEmail: string;
  notes?: string;
}

// Dispute Model
export interface Dispute {
  id: string;
  transactionId: string;
  customerId: string;
  merchantId: string;
  amount: number;
  reason: string;
  status: 'open' | 'under_review' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  resolvedAt?: Date;
  resolution?: string;
}

// Audit Log Model
export interface AuditLog {
  id: string;
  userId?: string;
  action: string;
  entityType: string;
  entityId?: string;
  oldValue?: string;
  newValue?: string;
  ipAddress?: string;
  createdAt: Date;
}

// Webhook Endpoint Model
export interface WebhookEndpoint {
  id: string;
  merchantId: string;
  url: string;
  events: string[];
  isActive: boolean;
  secret?: string;
  createdAt: Date;
  updatedAt?: Date;
}

// Webhook Log Model
export interface WebhookLog {
  id: string;
  endpointId: string;
  event: string;
  payload: string;
  responseStatus: number;
  responseBody?: string;
  success: boolean;
  createdAt: Date;
}

// Bank Details Model
export interface BankDetails {
  id: number;
  userId: string;
  bankName: string;
  accountNumber: string;
  accountHolderName: string;
  accountType: string;
  isPrimary: boolean;
  branchCode?: string;
  createdAt: Date;
}

// Commission Config Model
export interface CommissionConfig {
  id: string;
  defaultPercentage: number;
  minAmount: number;
  maxAmount: number;
  updatedAt: Date;
}

// Commission Log Model
export interface CommissionLog {
  id: string;
  merchantId: string;
  transactionId: string;
  amount: number;
  commissionPercentage: number;
  commissionAmount: number;
  createdAt: Date;
}
