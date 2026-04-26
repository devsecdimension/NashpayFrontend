import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../../shared/services/data.service';
import { Settlement } from '../../../../shared/models';

@Component({
  selector: 'app-settlements',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settlements.component.html',
  styleUrls: ['./settlements.component.css']
})
export class SettlementsComponent implements OnInit {
  settlements: Settlement[] = [];
  showPayoutForm = false;
  bankName = '';
  accountNumber = '';
  amount = 0;
  isProcessing = false;

  banks = [
    { code: 'HBL', name: 'Habib Bank Limited' },
    { code: 'MCB', name: 'MCB Bank Limited' },
    { code: 'UBL', name: 'United Bank Limited' },
    { code: 'NBP', name: 'National Bank of Pakistan' },
    { code: 'ASKARI', name: 'Askari Bank Limited' },
    { code: 'ABL', name: 'Allied Bank Limited' },
    { code: 'FAYSAL', name: 'Faysal Bank Limited' }
  ];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadSettlements();
  }

  loadSettlements(): void {
    this.dataService.getSettlements().subscribe(data => {
      this.settlements = data;
    });
  }

  requestPayout(): void {
    if (!this.bankName || !this.accountNumber || this.amount <= 0) {
      alert('Please fill in all fields');
      return;
    }

    this.isProcessing = true;
    this.dataService.requestPayout(this.amount, this.bankName, this.accountNumber).subscribe({
      next: (settlement) => {
        this.settlements.unshift(settlement);
        this.resetForm();
        this.isProcessing = false;
        alert('Payout request submitted successfully!');
      },
      error: (err) => {
        this.isProcessing = false;
        alert(err.error?.message || 'Failed to request payout');
      }
    });
  }

  resetForm(): void {
    this.bankName = '';
    this.accountNumber = '';
    this.amount = 0;
    this.showPayoutForm = false;
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'completed': return '✅';
      case 'processing': return '⏳';
      case 'pending': return '⏱️';
      case 'failed': return '❌';
      default: return '•';
    }
  }

  formatCurrency(value: number | undefined | null, currency: string = 'PKR'): string {
    if (value === undefined || value === null || isNaN(value)) return `${currency} 0.00`;
    return `${currency} ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  getBankName(code: string): string {
    const bank = this.banks.find(b => b.code === code);
    return bank ? bank.name : code;
  }

  getSettlementExpectedDate(settlement: Settlement): string {
    if (settlement.status === 'completed' || settlement.completedAt) {
      return this.formatDate(settlement.completedAt);
    }
    const createdDate = new Date(settlement.createdAt);
    let settlementDate = new Date(createdDate);
    let businessDaysAdded = 0;
    while (businessDaysAdded < 3) {
      settlementDate.setDate(settlementDate.getDate() + 1);
      const dayOfWeek = settlementDate.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        businessDaysAdded++;
      }
    }
    return this.formatDate(settlementDate);
  }
}
