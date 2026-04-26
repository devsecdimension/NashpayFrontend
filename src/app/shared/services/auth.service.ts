import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, map } from 'rxjs';
import { Router } from '@angular/router';

export type UserRole = 'Admin' | 'Merchant' | 'Customer';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  businessName?: string;
  businessType?: string;
  phone?: string;
  kycStatus?: 'pending' | 'approved' | 'rejected';
  isActive?: boolean;
  createdAt?: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: { [key: string]: string };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = 'http://localhost:5000/api';
  private currentUserSubject = new BehaviorSubject<AuthUser | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    const savedUser = localStorage.getItem('nashpay_user');
    if (savedUser) {
      try {
        this.currentUserSubject.next(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('nashpay_user');
        localStorage.removeItem('nashpay_token');
      }
    }
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/auth/login`, { email, password }).pipe(
      tap((res: any) => {
        if (res.success && res.data?.token) {
          localStorage.setItem('nashpay_token', res.data.token);
          localStorage.setItem('nashpay_user', JSON.stringify(res.data.user));
          this.currentUserSubject.next(res.data.user);
        }
      })
    );
  }

  register(data: any): Observable<any> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/auth/register`, data);
  }

  registerMerchant(data: any): Observable<any> {
    return this.register({
      fullName: data.fullName || data.name,
      email: data.email,
      password: data.password,
      businessName: data.businessName,
      businessType: data.businessType,
      phoneNumber: data.phoneNumber || data.phone,
      role: 'Merchant'
    });
  }

  registerCustomer(data: any): Observable<any> {
    return this.register({
      fullName: data.fullName || data.name,
      email: data.email,
      password: data.password,
      phoneNumber: data.phoneNumber || data.phone,
      role: 'Customer'
    });
  }

  logout(): void {
    localStorage.removeItem('nashpay_token');
    localStorage.removeItem('nashpay_user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('nashpay_token');
  }

  getToken(): string | null {
    return localStorage.getItem('nashpay_token');
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  getCurrentRole(): UserRole | null {
    const user = this.currentUserSubject.value;
    return user ? user.role : null;
  }

  updateProfile(data: any): Observable<any> {
    return this.http.put<ApiResponse<any>>(`${this.apiUrl}/auth/profile`, data);
  }

  changePassword(data: { currentPassword: string; newPassword: string }): Observable<any> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/auth/change-password`, data);
  }

  loadCurrentUser(): Observable<AuthUser | null> {
    return this.http.get<ApiResponse<AuthUser>>(`${this.apiUrl}/auth/me`).pipe(
      map(res => {
        if (res.success && res.data) {
          localStorage.setItem('nashpay_user', JSON.stringify(res.data));
          this.currentUserSubject.next(res.data);
          return res.data;
        }
        return null;
      })
    );
  }
}

