import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../../shared/services/data.service';
import { Transaction } from '../../../../shared/models';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.css']
})
export class TransactionsComponent implements OnInit {
  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];

  selectedStatus = 'all';
  selectedType = 'all';
  searchQuery = '';

  statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'completed', label: 'Completed' },
    { value: 'pending', label: 'Pending' },
    { value: 'failed', label: 'Failed' },
    { value: 'refunded', label: 'Refunded' }
  ];

  typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'payment', label: 'Payments' },
    { value: 'payout', label: 'Payouts' },
    { value: 'refund', label: 'Refunds' }
  ];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadTransactions();
  }

  loadTransactions(): void {
    this.dataService.getTransactions().subscribe(data => {
      this.transactions = data;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    let filtered = this.transactions;

    if (this.selectedStatus !== 'all') {
      filtered = filtered.filter(t => t.status === this.selectedStatus);
    }

    if (this.selectedType !== 'all') {
      filtered = filtered.filter(t => t.type === this.selectedType);
    }

    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(t =>
        t.reference?.toLowerCase().includes(query) ||
        t.description?.toLowerCase().includes(query) ||
        t.id?.toLowerCase().includes(query)
      );
    }

    this.filteredTransactions = filtered;
  }

  onStatusChange(): void {
    this.applyFilters();
  }

  onTypeChange(): void {
    this.applyFilters();
  }

  onSearch(value: string): void {
    this.searchQuery = value;
    this.applyFilters();
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getTypeLabel(type: string): string {
    switch (type) {
      case 'payment': return 'Payment Received';
      case 'payout': return 'Withdrawal';
      case 'refund': return 'Refund';
      default: return type;
    }
  }

  getTypeColor(type: string): string {
    switch (type) {
      case 'payment': return 'text-green-600';
      case 'payout': return 'text-blue-600';
      case 'refund': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  }

  formatCurrency(value: number | undefined | null, currency: string = 'PKR'): string {
    if (value === undefined || value === null || isNaN(value)) return `${currency} 0.00`;
    return `${currency} ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
}
