import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  currentDate: Date = new Date();

  // Payment data - will be received from router or API
  paymentData = {
    orderId: '',
    amount: 0,
    currency: 'PKR',
    description: '',
    customerEmail: '',
    customerName: ''
  };

  // Payment method selection
  paymentMethod = 'card';
  currentStep = 1;

  // Card details
  cardNumber = '';
  cardName = '';
  expiry = '';
  cvv = '';

  // Bank transfer details
  selectedBank = '';
  banks = [
    { code: 'HBL', name: 'Habib Bank Limited' },
    { code: 'MCB', name: 'MCB Bank Limited' },
    { code: 'UBL', name: 'United Bank Limited' },
    { code: 'NBP', name: 'National Bank of Pakistan' },
    { code: 'ASKARI', name: 'Askari Bank Limited' }
  ];

  // Processing state
  isProcessing = false;
  transactionStatus: 'pending' | 'success' | 'failed' | null = null;
  transactionId = '';

  constructor() {}

  ngOnInit(): void {
    // TODO: Load payment details from route params or API call
    // this.loadPaymentDetails();
  }

  selectPaymentMethod(method: string): void {
    this.paymentMethod = method;
    this.currentStep = 1;
  }

  proceedToPayment(): void {
    if (this.paymentMethod === 'card') {
      if (!this.validateCardDetails()) {
        alert('Please fill in valid card details');
        return;
      }
      this.currentStep = 2;
    } else if (this.paymentMethod === 'bank') {
      if (!this.selectedBank) {
        alert('Please select a bank');
        return;
      }
      this.currentStep = 2;
    }
  }

  validateCardDetails(): boolean {
    return this.cardNumber.length >= 16 &&
           this.cardName.trim().length > 0 &&
           this.expiry.length === 5 &&
           this.cvv.length >= 3;
  }

  processPayment(): void {
    if (!confirm('Please review your payment details before confirming.')) {
      return;
    }

    this.isProcessing = true;

    // Simulate API call
    setTimeout(() => {
      // Randomly decide success or failure (90% success for demo)
      const isSuccess = Math.random() > 0.1;

      if (isSuccess) {
        this.transactionStatus = 'success';
        this.transactionId = this.generateTransactionId();
        this.currentStep = 3;
      } else {
        this.transactionStatus = 'failed';
        this.currentStep = 3;
      }

      this.isProcessing = false;
    }, 2000);
  }

  generateTransactionId(): string {
    return 'TXN-' + Date.now() + '-' + Math.random().toString(36).substring(7).toUpperCase();
  }

  formatCardNumber(value: string): string {
    return value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
  }

  onCardNumberInput(event: any): void {
    let value = event.target.value.replace(/\s/g, '');
    if (!/^\d*$/.test(value)) {
      event.target.value = value.replace(/\D/g, '');
      this.cardNumber = event.target.value;
      return;
    }
    if (value.length > 16) {
      value = value.substring(0, 16);
    }
    event.target.value = this.formatCardNumber(value);
    this.cardNumber = value;
  }

  onExpiryInput(event: any): void {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    event.target.value = value;
    this.expiry = value;
  }

  onCVVInput(event: any): void {
    let value = event.target.value;
    if (!/^\d*$/.test(value)) {
      event.target.value = value.replace(/\D/g, '');
      this.cvv = event.target.value;
      return;
    }
    if (value.length > 4) {
      value = value.substring(0, 4);
    }
    event.target.value = value;
    this.cvv = value;
  }

  goBack(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  closeCheckout(): void {
    window.close();
  }
}
