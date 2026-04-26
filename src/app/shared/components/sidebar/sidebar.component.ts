import { Component, signal, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService, UserRole } from '../../../shared/services/auth.service';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
  roles: UserRole[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  @Input() isExpanded = true;
  currentRole: UserRole | null = null;
  filteredMenuItems: MenuItem[] = [];

  allMenuItems: MenuItem[] = [
    // Merchant Routes
    { label: 'Dashboard', icon: 'dashboard', route: '/merchant/dashboard', roles: ['Merchant'] },
    { label: 'Transactions', icon: 'payments', route: '/merchant/transactions', roles: ['Merchant'] },
    { label: 'Developer Settings', icon: 'code', route: '/merchant/developer-settings', roles: ['Merchant'] },
    { label: 'Settlements', icon: 'account_balance', route: '/merchant/settlements', roles: ['Merchant'] },
    
    // Admin Routes
    { label: 'Dashboard', icon: 'dashboard', route: '/admin/dashboard', roles: ['Admin'] },
    { label: 'Users', icon: 'people', route: '/admin/users', roles: ['Admin'] },
    { label: 'Analytics', icon: 'analytics', route: '/admin/analytics', roles: ['Admin'] },
    { label: 'Transactions', icon: 'payments', route: '/admin/transactions', roles: ['Admin'] },
    { label: 'Settlements', icon: 'account_balance', route: '/admin/settlements', roles: ['Admin'] },
    
    // Customer Routes
    { label: 'Dashboard', icon: 'dashboard', route: '/customer/dashboard', roles: ['Customer'] },
    { label: 'Transactions', icon: 'payments', route: '/customer/transactions', roles: ['Customer'] },
    { label: 'Wallet', icon: 'account_balance_wallet', route: '/customer/wallet', roles: ['Customer'] },
    { label: 'Pay', icon: 'send', route: '/customer/pay', roles: ['Customer'] },
    { label: 'Settings', icon: 'settings', route: '/customer/settings', roles: ['Customer'] }
  ];

  constructor(public authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.currentRole = this.authService.getCurrentRole();
    this.filterMenuItems();
  }

  filterMenuItems() {
    if (!this.currentRole) {
      this.filteredMenuItems = [];
      return;
    }
    this.filteredMenuItems = this.allMenuItems.filter(item => 
      item.roles.includes(this.currentRole as UserRole)
    );
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  isActive(route: string): boolean {
    return this.router.url.startsWith(route);
  }
}
