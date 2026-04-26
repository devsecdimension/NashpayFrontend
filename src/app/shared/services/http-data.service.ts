import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { User, Wallet, Transaction, ApiKey, Settlement, DashboardStats, KYCDocument, Merchant, CustomerUser, LedgerEntry, FraudAlert } from '../models';

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: { [key: string]: string };
}

@Injectable({
  providedIn: 'root'
})
export class HttpDataService {
  private apiBaseUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('nashpay_token');
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  // ============= AUTHENTICATION APIs =============
  login(email: string, password: string): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/auth/login`,
      { email, password }
    ).pipe(
      catchError(error => {
        console.error('Login error:', error);
        throw error;
      })
    );
  }

  register(data: any): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/auth/register`,
      data
    ).pipe(
      catchError(error => {
        console.error('Register error:', error);
        throw error;
      })
    );
  }

  getCurrentUser(): Observable<any> {
    return this.http.get<ApiResponse<User>>(
      `${this.apiBaseUrl}/auth/me`
    ).pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Get current user error:', error);
        throw error;
      })
    );
  }

  updateProfile(data: any): Observable<any> {
    return this.http.put<ApiResponse<any>>(
      `${this.apiBaseUrl}/auth/profile`,
      data
    ).pipe(
      catchError(error => {
        console.error('Update profile error:', error);
        throw error;
      })
    );
  }

  changePassword(data: any): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/auth/change-password`,
      data
    ).pipe(
      catchError(error => {
        console.error('Change password error:', error);
        throw error;
      })
    );
  }

  // ============= WALLET APIs =============
  getWallet(): Observable<Wallet> {
    return this.http.get<ApiResponse<Wallet>>(
      `${this.apiBaseUrl}/wallet`
    ).pipe(
      map(response => response.data || {} as Wallet),
      catchError(error => {
        console.error('Get wallet error:', error);
        return of({} as Wallet);
      })
    );
  }

  getBalance(): Observable<any> {
    return this.http.get<ApiResponse<any>>(
      `${this.apiBaseUrl}/wallet/balance`
    ).pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Get balance error:', error);
        throw error;
      })
    );
  }

  getLedgerEntries(): Observable<LedgerEntry[]> {
    return this.http.get<ApiResponse<LedgerEntry[]>>(
      `${this.apiBaseUrl}/wallet/ledger`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get ledger error:', error);
        return of([]);
      })
    );
  }

  // ============= PAYMENT APIs =============
  initiatePayment(data: any): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/payment/initiate`,
      data
    ).pipe(
      catchError(error => {
        console.error('Initiate payment error:', error);
        throw error;
      })
    );
  }

  getTransaction(transactionId: string): Observable<Transaction> {
    return this.http.get<ApiResponse<Transaction>>(
      `${this.apiBaseUrl}/payment/${transactionId}`
    ).pipe(
      map(response => response.data || {} as Transaction),
      catchError(error => {
        console.error('Get transaction error:', error);
        return of({} as Transaction);
      })
    );
  }

  getTransactions(limit?: number): Observable<Transaction[]> {
    const pageSize = limit || 10;
    return this.http.get<ApiResponse<Transaction[]>>(
      `${this.apiBaseUrl}/payment/user/transactions?pageSize=${pageSize}`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get transactions error:', error);
        return of([]);
      })
    );
  }

  getAllTransactions(pageNumber: number = 1, pageSize: number = 50): Observable<Transaction[]> {
    return this.http.get<ApiResponse<Transaction[]>>(
      `${this.apiBaseUrl}/admin/transactions?pageNumber=${pageNumber}&pageSize=${pageSize}`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get all transactions error:', error);
        return of([]);
      })
    );
  }

  verifyPayment(transactionId: string): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/payment/${transactionId}/verify`,
      {}
    ).pipe(
      catchError(error => {
        console.error('Verify payment error:', error);
        throw error;
      })
    );
  }

  refundTransaction(transactionId: string, reason: string): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/payment/${transactionId}/refund`,
      JSON.stringify(reason),
      { headers: this.getHeaders() }
    ).pipe(
      catchError(error => {
        console.error('Refund payment error:', error);
        throw error;
      })
    );
  }

  // ============= SETTLEMENT APIs =============
  initiateSettlement(data: any): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/settlement/initiate`,
      data
    ).pipe(
      catchError(error => {
        console.error('Initiate settlement error:', error);
        throw error;
      })
    );
  }

  getSettlement(settlementId: string): Observable<Settlement> {
    return this.http.get<ApiResponse<Settlement>>(
      `${this.apiBaseUrl}/settlement/${settlementId}`
    ).pipe(
      map(response => response.data || {} as Settlement),
      catchError(error => {
        console.error('Get settlement error:', error);
        return of({} as Settlement);
      })
    );
  }

  getSettlements(): Observable<Settlement[]> {
    return this.http.get<ApiResponse<Settlement[]>>(
      `${this.apiBaseUrl}/settlement/user/settlements`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get settlements error:', error);
        return of([]);
      })
    );
  }

  updateSettlementStatus(settlementId: string, status: string): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/settlement/${settlementId}/status`,
      JSON.stringify(status),
      { headers: this.getHeaders() }
    ).pipe(
      catchError(error => {
        console.error('Update settlement status error:', error);
        throw error;
      })
    );
  }

  // ============= API KEY APIs =============
  createApiKey(data: any): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/apikey/create`,
      data
    ).pipe(
      catchError(error => {
        console.error('Create API key error:', error);
        throw error;
      })
    );
  }

  getApiKeys(): Observable<ApiKey[]> {
    return this.http.get<ApiResponse<ApiKey[]>>(
      `${this.apiBaseUrl}/apikey/list`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get API keys error:', error);
        return of([]);
      })
    );
  }

  revokeApiKey(keyId: string | number): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/apikey/${keyId}/revoke`,
      {}
    ).pipe(
      catchError(error => {
        console.error('Revoke API key error:', error);
        throw error;
      })
    );
  }

  // ============= KYC APIs =============
  uploadKYCDocument(file: File, documentType: string): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentType', documentType);

    const token = localStorage.getItem('nashpay_token');
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/kyc/upload`,
      formData,
      { headers: new HttpHeaders({ 'Authorization': `Bearer ${token || ''}` }) }
    ).pipe(
      catchError(error => {
        console.error('Upload KYC document error:', error);
        throw error;
      })
    );
  }

  getKYCDocuments(userId: string): Observable<KYCDocument[]> {
    return this.http.get<ApiResponse<KYCDocument[]>>(
      `${this.apiBaseUrl}/kyc/user/${userId}`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get KYC documents error:', error);
        return of([]);
      })
    );
  }

  verifyKYCDocument(documentId: number, isApproved: boolean, reason?: string): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/kyc/${documentId}/verify`,
      { isApproved, rejectionReason: reason }
    ).pipe(
      catchError(error => {
        console.error('Verify KYC document error:', error);
        throw error;
      })
    );
  }

  getPendingKYCDocuments(): Observable<KYCDocument[]> {
    return this.http.get<ApiResponse<KYCDocument[]>>(
      `${this.apiBaseUrl}/kyc/pending/list`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get pending KYC documents error:', error);
        return of([]);
      })
    );
  }

  // ============= ADMIN APIs =============
  getAllUsers(): Observable<User[]> {
    return this.http.get<ApiResponse<User[]>>(
      `${this.apiBaseUrl}/admin/users`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get all users error:', error);
        return of([]);
      })
    );
  }

  getUserById(userId: string): Observable<User | null> {
    return this.http.get<ApiResponse<User>>(
      `${this.apiBaseUrl}/admin/users/${userId}`
    ).pipe(
      map(response => response.data || null),
      catchError(error => {
        console.error('Get user error:', error);
        return of(null);
      })
    );
  }

  getUsersByRole(role: string): Observable<User[]> {
    return this.http.get<ApiResponse<User[]>>(
      `${this.apiBaseUrl}/admin/users/role/${role}`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get users by role error:', error);
        return of([]);
      })
    );
  }

  updateUserStatus(userId: string, isActive: boolean): Observable<any> {
    return this.http.put<ApiResponse<any>>(
      `${this.apiBaseUrl}/admin/users/${userId}/status`,
      isActive
    ).pipe(
      catchError(error => {
        console.error('Update user status error:', error);
        throw error;
      })
    );
  }

  getFraudAlerts(): Observable<FraudAlert[]> {
    return this.http.get<ApiResponse<FraudAlert[]>>(
      `${this.apiBaseUrl}/admin/fraud-alerts`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get fraud alerts error:', error);
        return of([]);
      })
    );
  }

  resolveFraudAlert(alertId: number, resolution: string): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/admin/fraud-alerts/${alertId}/resolve`,
      JSON.stringify(resolution),
      { headers: this.getHeaders() }
    ).pipe(
      catchError(error => {
        console.error('Resolve fraud alert error:', error);
        throw error;
      })
    );
  }

  approveKYC(userId: string): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/admin/kyc/${userId}/approve`,
      {}
    ).pipe(
      catchError(error => {
        console.error('Approve KYC error:', error);
        throw error;
      })
    );
  }

  rejectKYC(userId: string, reason: string): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/admin/kyc/${userId}/reject`,
      JSON.stringify(reason),
      { headers: this.getHeaders() }
    ).pipe(
      catchError(error => {
        console.error('Reject KYC error:', error);
        throw error;
      })
    );
  }

  // ============= BANK DETAILS APIs =============
  getBankDetails(): Observable<any[]> {
    return this.http.get<ApiResponse<any[]>>(
      `${this.apiBaseUrl}/bankdetails`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get bank details error:', error);
        return of([]);
      })
    );
  }

  getPrimaryBankDetails(): Observable<any> {
    return this.http.get<ApiResponse<any>>(
      `${this.apiBaseUrl}/bankdetails/primary`
    ).pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Get primary bank details error:', error);
        throw error;
      })
    );
  }

  addBankDetails(data: any): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/bankdetails/add`,
      data
    ).pipe(
      catchError(error => {
        console.error('Add bank details error:', error);
        throw error;
      })
    );
  }

  updateBankDetails(bankId: number, data: any): Observable<any> {
    return this.http.put<ApiResponse<any>>(
      `${this.apiBaseUrl}/bankdetails/${bankId}`,
      data
    ).pipe(
      catchError(error => {
        console.error('Update bank details error:', error);
        throw error;
      })
    );
  }

  deleteBankDetails(bankId: number): Observable<any> {
    return this.http.delete<ApiResponse<any>>(
      `${this.apiBaseUrl}/bankdetails/${bankId}`
    ).pipe(
      catchError(error => {
        console.error('Delete bank details error:', error);
        throw error;
      })
    );
  }

  setPrimaryBank(bankId: number): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/bankdetails/${bankId}/set-primary`,
      {}
    ).pipe(
      catchError(error => {
        console.error('Set primary bank error:', error);
        throw error;
      })
    );
  }

  // ============= COMMISSION APIs =============
  getMyCommission(): Observable<any> {
    return this.http.get<ApiResponse<any>>(
      `${this.apiBaseUrl}/commission/my-commission`
    ).pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Get my commission error:', error);
        return of(null);
      })
    );
  }

  getMyCommissionSummary(): Observable<any> {
    return this.http.get<ApiResponse<any>>(
      `${this.apiBaseUrl}/commission/my-summary`
    ).pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Get commission summary error:', error);
        return of(null);
      })
    );
  }

  getMyCommissionLogs(limit: number = 50): Observable<any[]> {
    return this.http.get<ApiResponse<any[]>>(
      `${this.apiBaseUrl}/commission/my-logs?limit=${limit}`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get commission logs error:', error);
        return of([]);
      })
    );
  }

  getAdminCommissionConfig(): Observable<any> {
    return this.http.get<ApiResponse<any>>(
      `${this.apiBaseUrl}/commission/admin/config`
    ).pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Get admin config error:', error);
        return of(null);
      })
    );
  }

  setMerchantCommission(merchantId: string, commissionPercentage: number): Observable<any> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiBaseUrl}/commission/admin/merchant/${merchantId}/set-commission`,
      { commissionPercentage }
    ).pipe(
      catchError(error => {
        console.error('Set merchant commission error:', error);
        throw error;
      })
    );
  }

  getMerchantCommissionLogs(merchantId: string, limit: number = 50): Observable<any[]> {
    return this.http.get<ApiResponse<any[]>>(
      `${this.apiBaseUrl}/commission/admin/merchant/${merchantId}/logs?limit=${limit}`
    ).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Get merchant logs error:', error);
        return of([]);
      })
    );
  }

  calculateCommission(amount: number, commissionPercentage: number): Observable<number> {
    return this.http.post<ApiResponse<number>>(
      `${this.apiBaseUrl}/commission/calculate`,
      { amount, commissionPercentage }
    ).pipe(
      map(response => response.data || 0),
      catchError(error => {
        console.error('Calculate commission error:', error);
        return of(0);
      })
    );
  }
}

