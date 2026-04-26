import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { HttpDataService } from './http-data.service';
import { User, Wallet, Transaction, ApiKey, Settlement, DashboardStats, KYCDocument, Merchant, CustomerUser, LedgerEntry, FraudAlert } from '../models';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  constructor(private httpDataService: HttpDataService) { }

  // ============= User/Profile Methods =============
  getCurrentUser(): Observable<any> {
    return this.httpDataService.getCurrentUser();
  }

  getAllUsers(): Observable<User[]> {
    return this.httpDataService.getAllUsers();
  }

  getUserById(userId: string): Observable<User | null> {
    return this.httpDataService.getUserById(userId);
  }

  updateUserStatus(userId: string, isActive: boolean): Observable<any> {
    return this.httpDataService.updateUserStatus(userId, isActive);
  }

  updateProfile(data: any): Observable<any> {
    return this.httpDataService.updateProfile(data);
  }

  changePassword(data: any): Observable<any> {
    return this.httpDataService.changePassword(data);
  }

  // ============= Wallet Methods =============
  getWallet(): Observable<Wallet> {
    return this.httpDataService.getWallet();
  }

  getBalance(): Observable<any> {
    return this.httpDataService.getBalance();
  }

  getLedgerEntries(): Observable<LedgerEntry[]> {
    return this.httpDataService.getLedgerEntries();
  }

  // ============= Transaction Methods =============
  getTransactions(limit?: number): Observable<Transaction[]> {
    return this.httpDataService.getTransactions(limit);
  }

  getAllTransactions(pageNumber?: number, pageSize?: number): Observable<Transaction[]> {
    return this.httpDataService.getAllTransactions(pageNumber, pageSize);
  }

  getTransactionById(id: string): Observable<Transaction> {
    return this.httpDataService.getTransaction(id);
  }

  initiatePayment(data: any): Observable<any> {
    return this.httpDataService.initiatePayment(data);
  }

  verifyPayment(transactionId: string): Observable<any> {
    return this.httpDataService.verifyPayment(transactionId);
  }

  refundTransaction(transactionId: string, reason: string): Observable<any> {
    return this.httpDataService.refundTransaction(transactionId, reason);
  }

  // ============= API Key Methods =============
  getApiKeys(): Observable<ApiKey[]> {
    return this.httpDataService.getApiKeys();
  }

  createApiKey(data: any): Observable<any> {
    return this.httpDataService.createApiKey(data);
  }

  revokeApiKey(keyId: string | number): Observable<any> {
    return this.httpDataService.revokeApiKey(keyId);
  }

  // ============= Settlement Methods =============
  getSettlements(): Observable<Settlement[]> {
    return this.httpDataService.getSettlements();
  }

  initiateSettlement(data: any): Observable<any> {
    return this.httpDataService.initiateSettlement(data);
  }

  getSettlement(settlementId: string): Observable<Settlement> {
    return this.httpDataService.getSettlement(settlementId);
  }

  updateSettlementStatus(settlementId: string, status: string): Observable<any> {
    return this.httpDataService.updateSettlementStatus(settlementId, status);
  }

  requestPayout(amount: number, bankName: string, accountNumber: string): Observable<Settlement> {
    const data = { amount, bankName, accountNumber, currency: 'PKR' };
    return this.initiateSettlement(data) as Observable<Settlement>;
  }

  // ============= Dashboard Stats (Derived from wallet data) =============
  getDashboardStats(): Observable<DashboardStats> {
    return new Observable(observer => {
      this.getWallet().subscribe(wallet => {
        this.getTransactions(100).subscribe(transactions => {
          const now = new Date();
          const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          const todayTransactions = transactions.filter(t => new Date(t.createdAt) >= today);
          const todayRevenue = todayTransactions.reduce((sum, t) => sum + (t.amount || 0), 0);
          const monthlyTransactions = transactions.filter(t => {
            const d = new Date(t.createdAt);
            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
          }).length;
          const completed = transactions.filter(t => t.status === 'completed').length;
          const successRate = transactions.length > 0 ? (completed / transactions.length) * 100 : 98.5;

          const stats: DashboardStats = {
            totalBalance: wallet.balance || 0,
            todayRevenue: todayRevenue,
            totalRevenue: wallet.totalReceived || 0,
            pendingPayouts: wallet.pendingPayouts || 0,
            monthlyTransactions: monthlyTransactions,
            successRate: Math.round(successRate * 10) / 10
          };
          observer.next(stats);
          observer.complete();
        }, () => {
          const stats: DashboardStats = {
            totalBalance: wallet.balance || 0,
            todayRevenue: 0,
            totalRevenue: wallet.totalReceived || 0,
            pendingPayouts: wallet.pendingPayouts || 0,
            monthlyTransactions: 0,
            successRate: 98.5
          };
          observer.next(stats);
          observer.complete();
        });
      }, error => observer.error(error));
    });
  }

  // ============= Admin/Merchant Management Methods =============
  getMerchants(): Observable<Merchant[]> {
    return this.httpDataService.getUsersByRole('Merchant').pipe(
      map(users => users as unknown as Merchant[])
    );
  }

  getMerchantById(id: string): Observable<any> {
    return this.httpDataService.getUserById(id);
  }

  updateMerchantKYCStatus(merchantId: string, status: 'pending' | 'approved' | 'rejected'): Observable<any> {
    if (status === 'approved') {
      return this.httpDataService.approveKYC(merchantId);
    } else if (status === 'rejected') {
      return this.httpDataService.rejectKYC(merchantId, 'Rejected by admin');
    }
    return new Observable(observer => {
      observer.error('Invalid status');
    });
  }

  // ============= Customer Management Methods =============
  getCustomers(): Observable<User[]> {
    return this.httpDataService.getUsersByRole('Customer');
  }

  getCustomerById(id: string): Observable<any> {
    return this.httpDataService.getUserById(id);
  }

  // ============= KYC Document Methods =============
  getKYCDocuments(): Observable<KYCDocument[]> {
    return this.httpDataService.getPendingKYCDocuments();
  }

  getKYCDocumentsByUserId(userId: string): Observable<KYCDocument[]> {
    return this.httpDataService.getKYCDocuments(userId);
  }

  uploadKYCDocument(file: File, documentType: string): Observable<any> {
    return this.httpDataService.uploadKYCDocument(file, documentType);
  }

  verifyKYCDocument(docId: number, isApproved: boolean, reason?: string): Observable<any> {
    return this.httpDataService.verifyKYCDocument(docId, isApproved, reason);
  }

  // ============= Fraud Alert Methods =============
  getFraudAlerts(): Observable<FraudAlert[]> {
    return this.httpDataService.getFraudAlerts();
  }

  getActiveFraudAlerts(): Observable<FraudAlert[]> {
    return this.getFraudAlerts();
  }

  resolveFraudAlert(alertId: number, resolution: string): Observable<any> {
    return this.httpDataService.resolveFraudAlert(alertId, resolution);
  }

  // ============= Bank Details Methods =============
  getBankDetails(): Observable<any[]> {
    return this.httpDataService.getBankDetails();
  }

  getPrimaryBankDetails(): Observable<any> {
    return this.httpDataService.getPrimaryBankDetails();
  }

  addBankDetails(data: any): Observable<any> {
    return this.httpDataService.addBankDetails(data);
  }

  updateBankDetails(bankId: number, data: any): Observable<any> {
    return this.httpDataService.updateBankDetails(bankId, data);
  }

  deleteBankDetails(bankId: number): Observable<any> {
    return this.httpDataService.deleteBankDetails(bankId);
  }

  setPrimaryBank(bankId: number): Observable<any> {
    return this.httpDataService.setPrimaryBank(bankId);
  }

  // ============= Commission Methods =============
  getMyCommission(): Observable<any> {
    return this.httpDataService.getMyCommission();
  }

  getMyCommissionSummary(): Observable<any> {
    return this.httpDataService.getMyCommissionSummary();
  }

  getMyCommissionLogs(limit?: number): Observable<any[]> {
    return this.httpDataService.getMyCommissionLogs(limit || 50);
  }

  getAdminCommissionConfig(): Observable<any> {
    return this.httpDataService.getAdminCommissionConfig();
  }

  setMerchantCommission(merchantId: string, commissionPercentage: number): Observable<any> {
    return this.httpDataService.setMerchantCommission(merchantId, commissionPercentage);
  }

  getMerchantCommissionLogs(merchantId: string, limit?: number): Observable<any[]> {
    return this.httpDataService.getMerchantCommissionLogs(merchantId, limit || 50);
  }

  calculateCommission(amount: number, commissionPercentage: number): Observable<number> {
    return this.httpDataService.calculateCommission(amount, commissionPercentage);
  }
}

