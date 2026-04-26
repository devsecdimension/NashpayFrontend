import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../shared/services/data.service';
import { Wallet, Transaction } from '../../../shared/models';

@Component({
  selector: 'app-wallet-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './wallet-view.html',
  styleUrls: ['./wallet-view.css']
})
export class WalletViewComponent implements OnInit {
  wallet: Wallet | null = null;
  recentTransactions: Transaction[] = [];
  loading = true;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getWallet().subscribe((data: Wallet) => {
      this.wallet = data;
      this.loading = false;
    });

    this.dataService.getTransactions(5).subscribe((data: Transaction[]) => {
      this.recentTransactions = data;
    });
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'completed': 'bg-green-100 text-green-800',
      'pending': 'bg-yellow-100 text-yellow-800',
      'failed': 'bg-red-100 text-red-800',
      'refunded': 'bg-blue-100 text-blue-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  }

  formatCurrency(value: number | undefined | null, currency: string = 'PKR'): string {
    if (value === undefined || value === null || isNaN(value)) return `${currency} 0.00`;
    return `${currency} ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
}
