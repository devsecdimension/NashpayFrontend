import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pay-with-nashpay',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pay-with-nashpay.html',
  styleUrls: ['./pay-with-nashpay.css']
})
export class PayWithNashpayComponent {
  amount: number = 0;
  recipientEmail: string = '';
  description: string = '';
  paymentMethod: 'card' | 'bank' | 'wallet' = 'wallet';
  isProcessing = false;
  showSuccess = false;
  transactionId = '';
  
  paymentMethods = [
    { id: 'wallet', label: 'NashPay Wallet', icon: '💳' },
    { id: 'card', label: 'Card', icon: '💳' },
    { id: 'bank', label: 'Bank Transfer', icon: '🏦' }
  ];

  banks = [
    { id: 'hbl', name: 'HBL' },
    { id: 'mcb', name: 'MCB' },
    { id: 'habib', name: 'Habib Bank' },
    { id: 'ubl', name: 'United Bank' },
    { id: 'alfalah', name: 'Bank Alfalah' }
  ];

  selectedBank = '';

  constructor() {}

  onPaymentMethodChange(method: string): void {
    this.paymentMethod = method as 'card' | 'bank' | 'wallet';
  }

  processPayment(): void {
    if (!this.validateForm()) {
      alert('Please fill in all required fields');
      return;
    }

    this.isProcessing = true;

    // Simulate payment processing
    setTimeout(() => {
      this.isProcessing = false;
      this.showSuccess = true;
      this.transactionId = `TXN-${Date.now()}`;
      
      // Reset form after showing success
      setTimeout(() => {
        this.resetForm();
      }, 3000);
    }, 2000);
  }

  validateForm(): boolean {
    return this.amount > 0 && this.recipientEmail.length > 0 && 
           (this.paymentMethod !== 'bank' || this.selectedBank.length > 0);
  }

  resetForm(): void {
    this.amount = 0;
    this.recipientEmail = '';
    this.description = '';
    this.paymentMethod = 'wallet';
    this.selectedBank = '';
    this.showSuccess = false;
    this.transactionId = '';
  }

  getPaymentMethodLabel(): string {
    const method = this.paymentMethods.find(m => m.id === this.paymentMethod);
    return method?.label || 'Payment Method';
  }
}
