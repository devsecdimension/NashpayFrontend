import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../../shared/services/data.service';
import { ApiKey } from '../../../../shared/models';

interface WebhookTest {
  id: string;
  event: string;
  url: string;
  timestamp: Date;
  statusCode: number;
  status: 'success' | 'failed' | 'pending';
  responseTime: number;
}

@Component({
  selector: 'app-developer-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './developer-settings.component.html',
  styleUrls: ['./developer-settings.component.css']
})
export class DeveloperSettingsComponent implements OnInit {
  apiKeys: ApiKey[] = [];
  showCreateForm = false;
  newKeyName = '';
  copiedKeyId: string | null = null;
  showSecretKey: { [key: string]: boolean } = {};

  // Webhook testing
  webhookUrl = '';
  webhookEvent = 'payment.completed';
  webhookTests: WebhookTest[] = [];
  isTestingWebhook = false;
  showWebhookTester = false;

  webhookEvents = [
    { id: 'payment.completed', name: 'Payment Completed' },
    { id: 'payment.failed', name: 'Payment Failed' },
    { id: 'payment.refunded', name: 'Payment Refunded' },
    { id: 'payout.processed', name: 'Payout Processed' },
    { id: 'payout.failed', name: 'Payout Failed' },
    { id: 'kyc.approved', name: 'KYC Approved' },
    { id: 'kyc.rejected', name: 'KYC Rejected' }
  ];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadApiKeys();
  }

  loadApiKeys(): void {
    this.dataService.getApiKeys().subscribe(keys => {
      this.apiKeys = keys;
    });
  }

  createNewKey(): void {
    if (!this.newKeyName.trim()) {
      alert('Please enter a name for the API key');
      return;
    }

    this.dataService.createApiKey(this.newKeyName).subscribe(newKey => {
      this.apiKeys.push(newKey);
      this.newKeyName = '';
      this.showCreateForm = false;
      alert('API Key created successfully!');
    });
  }

  revokeKey(keyId: string): void {
    if (confirm('Are you sure you want to revoke this API key? This action cannot be undone.')) {
      this.dataService.revokeApiKey(keyId).subscribe(success => {
        if (success) {
          const index = this.apiKeys.findIndex(k => k.id === keyId);
          if (index > -1) {
            this.apiKeys[index].isActive = false;
          }
          alert('API Key revoked successfully!');
        }
      });
    }
  }

  copyToClipboard(text: string, keyId: string): void {
    navigator.clipboard.writeText(text).then(() => {
      this.copiedKeyId = keyId;
      setTimeout(() => {
        this.copiedKeyId = null;
      }, 2000);
    });
  }

  toggleSecretKey(keyId: string): void {
    this.showSecretKey[keyId] = !this.showSecretKey[keyId];
  }

  maskKey(key: string, showFull: boolean = false, isSecret: boolean = false): string {
    if (showFull && isSecret) {
      return key;
    }
    const visibleChars = 12;
    if (key.length <= visibleChars) {
      return key;
    }
    return key.substring(0, visibleChars) + '...' + key.substring(key.length - 4);
  }

  formatDate(date: Date | undefined): string {
    if (!date) return 'Never';
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  // Webhook Testing Methods
  testWebhook(): void {
    if (!this.webhookUrl.trim()) {
      alert('Please enter a webhook URL');
      return;
    }

    if (!this.webhookUrl.startsWith('http')) {
      alert('Please enter a valid webhook URL');
      return;
    }

    this.isTestingWebhook = true;

    // Simulate webhook test
    setTimeout(() => {
      const test: WebhookTest = {
        id: `test-${Date.now()}`,
        event: this.webhookEvent,
        url: this.webhookUrl,
        timestamp: new Date(),
        statusCode: Math.random() > 0.2 ? 200 : 500,
        status: Math.random() > 0.2 ? 'success' : 'failed',
        responseTime: Math.floor(Math.random() * 500) + 100
      };

      this.webhookTests.unshift(test);
      this.isTestingWebhook = false;
      alert(`Webhook test sent to ${this.webhookUrl}`);
    }, 1500);
  }

  getWebhookStatusColor(status: string): string {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  }

  getEventLabel(eventId: string): string {
    const event = this.webhookEvents.find(e => e.id === eventId);
    return event?.name || eventId;
  }
}
