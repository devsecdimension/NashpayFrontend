import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../../shared/services/data.service';
import { Transaction } from '../../../../shared/models';

interface RefundDisplay {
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

@Component({
  selector: 'app-refunds',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './refunds.component.html',
  styleUrls: ['./refunds.component.css']
})
export class RefundsComponent implements OnInit {
  refunds: RefundDisplay[] = [];
  filteredRefunds: RefundDisplay[] = [];
  filterStatus: string = 'all';
  searchQuery: string = '';
  selectedRefund: RefundDisplay | null = null;
  showRefundModal: boolean = false;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.loadRefunds();
  }

  loadRefunds() {
    // Load transactions with refund status to build refund list
    this.dataService.getTransactions().subscribe((transactions: Transaction[]) => {
      // Filter refunded transactions and build refund display
      const refundedTxns = transactions.filter(t => t.type === 'refund' || t.status === 'refunded');
      
      this.refunds = refundedTxns.map((t, index) => ({
        id: `REF-${(index + 1).toString().padStart(3, '0')}`,
        transactionId: t.id,
        originalAmount: t.amount,
        refundAmount: t.netAmount || t.amount,
        status: t.status === 'completed' ? 'completed' : 'pending',
        initiatedDate: new Date(t.createdAt),
        completedDate: t.status === 'completed' ? new Date(t.updatedAt || t.createdAt) : undefined,
        reason: t.description || 'Customer Request',
        customerName: t.customerId || 'Unknown',
        customerEmail: '',
notes: t.metadata ? t.metadata['reason'] : undefined
      }));

      this.applyFilters();
    });
  }

  applyFilters() {
    this.filteredRefunds = this.refunds.filter(refund => {
      const matchesStatus = this.filterStatus === 'all' || refund.status === this.filterStatus;
      const matchesSearch = !this.searchQuery.trim() || 
        refund.id.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        refund.transactionId.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }

  onFilterChange() {
    this.applyFilters();
  }

  onSearch(value: string) {
    this.searchQuery = value;
    this.applyFilters();
  }

  viewRefundDetails(refund: RefundDisplay) {
    this.selectedRefund = refund;
    this.showRefundModal = true;
  }

  closeRefundModal() {
    this.showRefundModal = false;
    this.selectedRefund = null;
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'completed': return '#10B981';
      case 'processing': return '#3B82F6';
      case 'pending': return '#F59E0B';
      case 'rejected': return '#EF4444';
      default: return '#6B7280';
    }
  }

  getStatusBgClass(status: string): string {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getTotalRefundAmount(): number {
    return this.filteredRefunds.reduce((sum, r) => sum + (r.refundAmount || 0), 0);
  }

  getCompletedCount(): number {
    return this.filteredRefunds.filter(r => r.status === 'completed').length;
  }

  getPendingCount(): number {
    return this.filteredRefunds.filter(r => r.status === 'pending').length;
  }

  formatCurrency(value: number | undefined | null, currency: string = 'PKR'): string {
    if (value === undefined || value === null || isNaN(value)) return `${currency} 0.00`;
    return `${currency} ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
}
