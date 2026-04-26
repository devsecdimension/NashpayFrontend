import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { startWith, map } from 'rxjs/operators';
import { DataService } from '../../../../shared/services/data.service';
import { Transaction, DashboardStats, Wallet } from '../../../../shared/models';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overview.html',
  styleUrl: './overview.css',
})
export class OverviewComponent implements OnInit {
  isLoading = true;
  stats$!: Observable<DashboardStats>;
  wallet$!: Observable<Wallet>;
  recentTransactions$!: Observable<Transaction[]>;
  monthlyChartData: { labels: string[]; values: number[] } = { labels: [], values: [] };

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.stats$ = this.dataService.getDashboardStats().pipe(
      startWith({} as DashboardStats)
    );
    this.wallet$ = this.dataService.getWallet().pipe(
      startWith({} as Wallet)
    );
    this.recentTransactions$ = this.dataService.getTransactions(5).pipe(
      startWith([] as Transaction[]),
      map(transactions => {
        this.processMonthlyData(transactions);
        this.isLoading = false;
        return transactions;
      })
    );
  }

  processMonthlyData(transactions: Transaction[]): void {
    const months: { [key: string]: number } = {};
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      months[key] = 0;
    }

    transactions.forEach(t => {
      const d = new Date(t.createdAt);
      const key = d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      if (months[key] !== undefined && t.status === 'completed') {
        months[key] += t.amount || 0;
      }
    });

    this.monthlyChartData = {
      labels: Object.keys(months),
      values: Object.values(months)
    };
  }

  getMaxChartValue(): number {
    const max = Math.max(...this.monthlyChartData.values, 1);
    return max * 1.2;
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

  getTypeIcon(type: string): string {
    switch (type) {
      case 'payment': return '↓';
      case 'payout': return '↑';
      case 'refund': return '⟲';
      default: return '•';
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
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
}
