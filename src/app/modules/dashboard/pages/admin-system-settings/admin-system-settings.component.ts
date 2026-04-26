import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface SystemSetting {
  id: string;
  name: string;
  description: string;
  category: string;
  value: string | number | boolean;
  type: 'text' | 'number' | 'toggle' | 'select';
  options?: string[];
}

@Component({
  selector: 'app-admin-system-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-system-settings.component.html',
  styleUrl: './admin-system-settings.component.css'
})
export class AdminSystemSettingsComponent implements OnInit {
  settings: SystemSetting[] = [];
  selectedCategory = 'general';
  saveMessage = '';
  showSaveConfirmation = false;

  categories = [
    { id: 'general', label: 'General Settings', icon: '⚙️' },
    { id: 'payment', label: 'Payment Processing', icon: '💳' },
    { id: 'security', label: 'Security', icon: '🔐' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'api', label: 'API Configuration', icon: '🔌' }
  ];

  ngOnInit() {
    this.loadSettings();
  }

  loadSettings() {
    this.settings = [
      {
        id: 'platform_name',
        name: 'Platform Name',
        description: 'Name displayed across the platform',
        category: 'general',
        value: 'NashPay',
        type: 'text'
      },
      {
        id: 'platform_url',
        name: 'Platform URL',
        description: 'Main website URL',
        category: 'general',
        value: 'https://nashpay.com',
        type: 'text'
      },
      {
        id: 'time_zone',
        name: 'Time Zone',
        description: 'Default timezone for the platform',
        category: 'general',
        value: 'UTC+05:00 (Pakistan)',
        type: 'select',
        options: ['UTC+00:00', 'UTC+05:00 (Pakistan)', 'UTC+05:30 (India)', 'UTC+08:00 (Singapore)']
      },
      {
        id: 'maintenance_mode',
        name: 'Maintenance Mode',
        description: 'Put platform in maintenance mode',
        category: 'general',
        value: false,
        type: 'toggle'
      },
      {
        id: 'transaction_fee',
        name: 'Transaction Fee (%)',
        description: 'Percentage fee charged per transaction',
        category: 'payment',
        value: 2.5,
        type: 'number'
      },
      {
        id: 'min_settlement',
        name: 'Minimum Settlement Amount (₨)',
        description: 'Minimum amount for settlement requests',
        category: 'payment',
        value: 5000,
        type: 'number'
      },
      {
        id: 'max_transaction',
        name: 'Maximum Transaction Amount (₨)',
        description: 'Maximum allowed transaction amount',
        category: 'payment',
        value: 500000,
        type: 'number'
      },
      {
        id: 'settlement_frequency',
        name: 'Settlement Frequency',
        description: 'How often settlements are processed',
        category: 'payment',
        value: 'daily',
        type: 'select',
        options: ['daily', 'weekly', 'monthly']
      },
      {
        id: 'require_2fa',
        name: 'Require 2FA for Admins',
        description: 'Force two-factor authentication for admin users',
        category: 'security',
        value: true,
        type: 'toggle'
      },
      {
        id: 'api_rate_limit',
        name: 'API Rate Limit (req/hour)',
        description: 'Maximum API requests per hour',
        category: 'security',
        value: 1000,
        type: 'number'
      },
      {
        id: 'session_timeout',
        name: 'Session Timeout (minutes)',
        description: 'User session expiration time',
        category: 'security',
        value: 30,
        type: 'number'
      },
      {
        id: 'ssl_required',
        name: 'Require SSL/TLS',
        description: 'Force HTTPS for all connections',
        category: 'security',
        value: true,
        type: 'toggle'
      },
      {
        id: 'email_notifications',
        name: 'Email Notifications',
        description: 'Enable email notifications globally',
        category: 'notifications',
        value: true,
        type: 'toggle'
      },
      {
        id: 'sms_notifications',
        name: 'SMS Notifications',
        description: 'Enable SMS notifications globally',
        category: 'notifications',
        value: true,
        type: 'toggle'
      },
      {
        id: 'notification_email',
        name: 'Admin Notification Email',
        description: 'Email address for admin alerts',
        category: 'notifications',
        value: 'admin@nashpay.com',
        type: 'text'
      },
      {
        id: 'api_enabled',
        name: 'API Enabled',
        description: 'Enable/disable public API access',
        category: 'api',
        value: true,
        type: 'toggle'
      },
      {
        id: 'api_base_url',
        name: 'API Base URL',
        description: 'Base URL for API endpoints',
        category: 'api',
        value: 'https://api.nashpay.com/v1',
        type: 'text'
      },
      {
        id: 'webhook_timeout',
        name: 'Webhook Timeout (seconds)',
        description: 'Timeout for webhook delivery attempts',
        category: 'api',
        value: 30,
        type: 'number'
      }
    ];
  }

  getFilteredSettings() {
    return this.settings.filter(s => s.category === this.selectedCategory);
  }

  saveSetting(setting: SystemSetting) {
    this.saveMessage = `${setting.name} updated successfully!`;
    this.showSaveConfirmation = true;
    setTimeout(() => {
      this.showSaveConfirmation = false;
    }, 3000);
  }

  saveAllSettings() {
    this.saveMessage = 'All settings saved successfully!';
    this.showSaveConfirmation = true;
    setTimeout(() => {
      this.showSaveConfirmation = false;
    }, 3000);
  }

  resetToDefault() {
    if (confirm('Are you sure you want to reset all settings to default values?')) {
      this.loadSettings();
      this.saveMessage = 'All settings reset to default!';
      this.showSaveConfirmation = true;
      setTimeout(() => {
        this.showSaveConfirmation = false;
      }, 3000);
    }
  }

  getSettingInput(setting: SystemSetting): boolean {
    return setting.type !== 'toggle';
  }
}
