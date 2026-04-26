import { Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { CustomerLayout } from './layouts/customer-layout/customer-layout';
import { OverviewComponent } from './modules/dashboard/pages/overview/overview';
import { TransactionsComponent } from './modules/dashboard/pages/transactions/transactions.component';
import { DeveloperSettingsComponent } from './modules/dashboard/pages/developer-settings/developer-settings.component';
import { SettlementsComponent } from './modules/dashboard/pages/settlements/settlements.component';
import { AdminUsersComponent } from './modules/dashboard/pages/admin-users/admin-users.component';
import { AdminAnalyticsComponent } from './modules/dashboard/pages/admin-analytics/admin-analytics.component';
import { AdminSystemSettingsComponent } from './modules/dashboard/pages/admin-system-settings/admin-system-settings.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { LandingComponent } from './modules/landing/landing.component';
import { CheckoutComponent } from './modules/checkout/checkout.component';
import { CustomerDashboardComponent } from './modules/customer/dashboard/customer-dashboard';
import { WalletViewComponent } from './modules/customer/wallet-view/wallet-view';
import { PayWithNashpayComponent } from './modules/customer/pay-with-nashpay/pay-with-nashpay';
import { CustomerSettingsComponent } from './modules/customer/settings/customer-settings';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  // Landing Page (Public)
  {
    path: '',
    component: LandingComponent
  },

  // Auth Routes (Public)
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },

  // Checkout Route (Public)
  {
    path: 'checkout',
    component: CheckoutComponent
  },

  // Merchant Routes (Protected)
  {
    path: 'merchant',
    component: AdminLayout,
    canActivate: [authGuard, roleGuard(['Merchant'])],
    children: [
      { path: 'dashboard', component: OverviewComponent },
      { path: 'overview', component: OverviewComponent },
      { path: 'transactions', component: TransactionsComponent },
      { path: 'developer-settings', component: DeveloperSettingsComponent },
      { path: 'settlements', component: SettlementsComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Customer Routes (Protected)
  {
    path: 'customer',
    component: CustomerLayout,
    canActivate: [authGuard, roleGuard(['Customer'])],
    children: [
      { path: 'dashboard', component: CustomerDashboardComponent },
      { path: 'transactions', component: TransactionsComponent },
      { path: 'wallet', component: WalletViewComponent },
      { path: 'pay', component: PayWithNashpayComponent },
      { path: 'settings', component: CustomerSettingsComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Admin Routes (Protected)
  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [authGuard, roleGuard(['Admin'])],
    children: [
      { path: 'dashboard', component: OverviewComponent },
      { path: 'overview', component: OverviewComponent },
      { path: 'users', component: AdminUsersComponent },
      { path: 'analytics', component: AdminAnalyticsComponent },
      { path: 'transactions', component: TransactionsComponent },
      { path: 'settlements', component: SettlementsComponent },
      { path: 'system-settings', component: AdminSystemSettingsComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Alias routes for backward compatibility
  {
    path: 'dashboard',
    redirectTo: 'merchant/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'transactions',
    redirectTo: 'merchant/transactions',
    pathMatch: 'full'
  },
  {
    path: 'developer-settings',
    redirectTo: 'merchant/developer-settings',
    pathMatch: 'full'
  },

  // Wildcard route
  {
    path: '**',
    redirectTo: ''
  }
];

