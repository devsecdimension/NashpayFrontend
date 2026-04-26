import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface AuditLog {
  id: string;
  timestamp: Date;
  userId: string;
  userName: string;
  userRole: string;
  action: string;
  actionType: 'create' | 'update' | 'delete' | 'approve' | 'reject' | 'login' | 'logout' | 'access';
  entity: string;
  entityId: string;
  changes: string;
  ipAddress: string;
  status: 'success' | 'failed' | 'warning';
  description: string;
}

@Component({
  selector: 'app-audit-logs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './audit-logs.component.html',
  styleUrls: ['./audit-logs.component.css']
})
export class AuditLogsComponent implements OnInit {
  auditLogs: AuditLog[] = [];
  filteredLogs: AuditLog[] = [];

  filterActionType: string = 'all';
  filterEntity: string = 'all';
  filterStatus: string = 'all';
  filterDate: string = 'all';
  searchQuery: string = '';
  selectedLog: AuditLog | null = null;
  showLogModal: boolean = false;

  actionTypes = [
    { value: 'create', label: 'Create' },
    { value: 'update', label: 'Update' },
    { value: 'delete', label: 'Delete' },
    { value: 'approve', label: 'Approve' },
    { value: 'reject', label: 'Reject' },
    { value: 'login', label: 'Login' },
    { value: 'logout', label: 'Logout' },
    { value: 'access', label: 'Access' }
  ];

  entities = [
    'User',
    'Transaction',
    'Settlement',
    'KYC Document',
    'API Key',
    'Wallet',
    'Refund',
    'Dispute',
    'System Settings'
  ];

  statuses = [
    { value: 'success', label: 'Success' },
    { value: 'failed', label: 'Failed' },
    { value: 'warning', label: 'Warning' }
  ];

  constructor() {}

  ngOnInit() {
    this.loadAuditLogs();
  }

  loadAuditLogs() {
    this.auditLogs = [
      {
        id: 'AUD-001',
        timestamp: new Date('2024-04-06 14:30:00'),
        userId: 'USR-101',
        userName: 'admin@nashpay.com',
        userRole: 'Admin',
        action: 'Approved KYC Document',
        actionType: 'approve',
        entity: 'KYC Document',
        entityId: 'KYC-45',
        changes: 'Status: pending → approved',
        ipAddress: '192.168.1.100',
        status: 'success',
        description: 'KYC verification approved for user Fahad Ahmed'
      },
      {
        id: 'AUD-002',
        timestamp: new Date('2024-04-06 13:15:00'),
        userId: 'USR-102',
        userName: 'merchant@nashpay.com',
        userRole: 'Merchant',
        action: 'Created Refund Request',
        actionType: 'create',
        entity: 'Refund',
        entityId: 'REF-001',
        changes: 'New refund: PKR 5000',
        ipAddress: '203.0.113.50',
        status: 'success',
        description: 'Refund initiated by merchant for duplicate transaction'
      },
      {
        id: 'AUD-003',
        timestamp: new Date('2024-04-06 12:45:00'),
        userId: 'USR-103',
        userName: 'support@nashpay.com',
        userRole: 'Support',
        action: 'Updated Settlement Status',
        actionType: 'update',
        entity: 'Settlement',
        entityId: 'SET-89',
        changes: 'Status: pending → processing',
        ipAddress: '198.51.100.23',
        status: 'success',
        description: 'Settlement processed and initiated transfer'
      },
      {
        id: 'AUD-004',
        timestamp: new Date('2024-04-06 11:20:00'),
        userId: 'USR-101',
        userName: 'admin@nashpay.com',
        userRole: 'Admin',
        action: 'Failed Login Attempt',
        actionType: 'login',
        entity: 'User',
        entityId: 'USR-105',
        changes: 'Invalid credentials',
        ipAddress: '203.0.113.75',
        status: 'failed',
        description: 'Failed login attempt with incorrect password'
      },
      {
        id: 'AUD-005',
        timestamp: new Date('2024-04-06 10:00:00'),
        userId: 'USR-104',
        userName: 'compliance@nashpay.com',
        userRole: 'Compliance',
        action: 'Resolved Fraud Alert',
        actionType: 'approve',
        entity: 'Dispute',
        entityId: 'DSP-2024-002',
        changes: 'Fraud alert marked as resolved',
        ipAddress: '198.51.100.45',
        status: 'success',
        description: 'Fraud alert investigation completed - false positive'
      },
      {
        id: 'AUD-006',
        timestamp: new Date('2024-04-05 16:30:00'),
        userId: 'USR-102',
        userName: 'merchant@nashpay.com',
        userRole: 'Merchant',
        action: 'Created API Key',
        actionType: 'create',
        entity: 'API Key',
        entityId: 'KEY-456',
        changes: 'New API key generated for production',
        ipAddress: '203.0.113.50',
        status: 'success',
        description: 'New production API key created'
      },
      {
        id: 'AUD-007',
        timestamp: new Date('2024-04-05 15:45:00'),
        userId: 'USR-101',
        userName: 'admin@nashpay.com',
        userRole: 'Admin',
        action: 'Revoked API Key',
        actionType: 'delete',
        entity: 'API Key',
        entityId: 'KEY-123',
        changes: 'API key revoked due to security concerns',
        ipAddress: '192.168.1.100',
        status: 'warning',
        description: 'API key revoked - suspicious activity detected'
      },
      {
        id: 'AUD-008',
        timestamp: new Date('2024-04-05 14:20:00'),
        userId: 'USR-105',
        userName: 'customer@nashpay.com',
        userRole: 'Customer',
        action: 'Logged In',
        actionType: 'login',
        entity: 'User',
        entityId: 'USR-105',
        changes: 'User session created',
        ipAddress: '203.0.113.100',
        status: 'success',
        description: 'Customer login successful'
      }
    ];

    this.applyFilters();
  }

  applyFilters() {
    this.filteredLogs = this.auditLogs.filter(log => {
      const matchActionType = this.filterActionType === 'all' || log.actionType === this.filterActionType;
      const matchEntity = this.filterEntity === 'all' || log.entity === this.filterEntity;
      const matchStatus = this.filterStatus === 'all' || log.status === this.filterStatus;
      const matchDate = this.filterDate === 'all' || this.isDateInRange(log.timestamp);
      const matchSearch =
        log.id.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        log.userName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        log.action.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        log.entityId.toLowerCase().includes(this.searchQuery.toLowerCase());

      return matchActionType && matchEntity && matchStatus && matchDate && matchSearch;
    });
  }

  isDateInRange(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const logDate = new Date(date);
    logDate.setHours(0, 0, 0, 0);

    switch (this.filterDate) {
      case 'today':
        return logDate.getTime() === today.getTime();
      case 'week':
        const weekAgo = new Date(today);
        weekAgo.setDate(weekAgo.getDate() - 7);
        return logDate >= weekAgo;
      case 'month':
        const monthAgo = new Date(today);
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return logDate >= monthAgo;
      default:
        return true;
    }
  }

  onFilterChange() {
    this.applyFilters();
  }

  onSearch() {
    this.applyFilters();
  }

  viewLogDetails(log: AuditLog) {
    this.selectedLog = log;
    this.showLogModal = true;
  }

  closeLogModal() {
    this.showLogModal = false;
    this.selectedLog = null;
  }

  exportLogs() {
    const csvContent = this.filteredLogs.map(log =>
      [log.id, log.timestamp, log.userName, log.action, log.entity, log.status].join(',')
    ).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-logs-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  }

  getActionTypeColor(actionType: string): string {
    const colors: { [key: string]: string } = {
      create: '#3B82F6',
      update: '#8B5CF6',
      delete: '#EF4444',
      approve: '#10B981',
      reject: '#F59E0B',
      login: '#06B6D4',
      logout: '#6B7280',
      access: '#3B82F6'
    };
    return colors[actionType] || '#6B7280';
  }

  getActionTypeBgClass(actionType: string): string {
    const classes: { [key: string]: string } = {
      create: 'bg-blue-100 text-blue-800',
      update: 'bg-purple-100 text-purple-800',
      delete: 'bg-red-100 text-red-800',
      approve: 'bg-green-100 text-green-800',
      reject: 'bg-amber-100 text-amber-800',
      login: 'bg-cyan-100 text-cyan-800',
      logout: 'bg-gray-100 text-gray-800',
      access: 'bg-blue-100 text-blue-800'
    };
    return classes[actionType] || 'bg-gray-100 text-gray-800';
  }

  getStatusBgClass(status: string): string {
    const classes: { [key: string]: string } = {
      success: 'bg-green-100 text-green-800',
      failed: 'bg-red-100 text-red-800',
      warning: 'bg-amber-100 text-amber-800'
    };
    return classes[status] || 'bg-gray-100 text-gray-800';
  }

  getTotalLogs(): number {
    return this.filteredLogs.length;
  }

  getSuccessCount(): number {
    return this.filteredLogs.filter(log => log.status === 'success').length;
  }

  getFailedCount(): number {
    return this.filteredLogs.filter(log => log.status === 'failed').length;
  }

  getWarningCount(): number {
    return this.filteredLogs.filter(log => log.status === 'warning').length;
  }
}
