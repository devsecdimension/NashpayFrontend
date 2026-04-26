import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Language = 'javascript' | 'php' | 'python' | 'nodejs' | 'curl';

interface CodeSnippet {
  language: Language;
  name: string;
  code: string;
  description: string;
}

@Component({
  selector: 'app-integration-guide',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './integration-guide.component.html',
  styleUrls: ['./integration-guide.component.css']
})
export class IntegrationGuideComponent implements OnInit {
  selectedLanguage: Language = 'javascript';
  showCopiedAlert = false;
  copiedAlertTimeout: any;

  languages: Language[] = ['javascript', 'php', 'python', 'nodejs', 'curl'];

  installations = [
    { name: 'CDN (Easiest for Web)', command: '<script src="https://cdn.nashpay.com/nashpay-sdk@1.0.0.min.js"></script>' },
    { name: 'NPM (for Node.js projects)', command: 'npm install @nashpay/sdk' },
    { name: 'Composer (for PHP projects)', command: 'composer require nashpay/sdk' },
    { name: 'PIP (for Python projects)', command: 'pip install nashpay' }
  ];

  codeSnippets: { [key in Language]: CodeSnippet[] } = {
    javascript: [
      {
        language: 'javascript',
        name: 'Basic SDK Integration',
        description: 'Initialize NashPay SDK and create a payment button.',
        code: `const nashpay = new NashPay({ publicKey: 'pk_live_your_key_here', mode: 'production' });
nashpay.pay({ amount: 5000, currency: 'PKR', description: 'Product Purchase' });`
      }
    ],
    php: [
      {
        language: 'php',
        name: 'Basic Integration (PHP)',
        description: 'Server-side payment verification in PHP.',
        code: `<?php
$client = new GuzzleHttp\\Client();
$response = $client->get('https://api.nashpay.com/api/v1/payments/txn_123/verify', [
  'headers' => ['Authorization' => 'Bearer pk_live_your_key']
]);
$data = json_decode($response->getBody(), true);`
      }
    ],
    python: [
      {
        language: 'python',
        name: 'Basic Integration (Python)',
        description: 'Python implementation for payment verification.',
        code: `import requests
headers = {'Authorization': 'Bearer pk_live_your_key'}
response = requests.get('https://api.nashpay.com/api/v1/payments/txn_123/verify', headers=headers)
print(response.json())`
      }
    ],
    nodejs: [
      {
        language: 'nodejs',
        name: 'Express.js Integration',
        description: 'Express.js payment endpoint.',
        code: `const axios = require('axios');
const response = await axios.get(
  'https://api.nashpay.com/api/v1/payments/txn_123/verify',
  { headers: { Authorization: 'Bearer pk_live_your_key' } }
);`
      }
    ],
    curl: [
      {
        language: 'curl',
        name: 'API Request Examples',
        description: 'Direct API calls using cURL.',
        code: `curl -X GET https://api.nashpay.com/api/v1/payments/txn_123/verify \\
  -H "Authorization: Bearer pk_live_your_key"`
      }
    ]
  };

  steps = [
    { number: 1, title: 'Get API Keys', description: 'Get your public and secret keys from dashboard' },
    { number: 2, title: 'Install SDK', description: 'Include NashPay SDK or API client in your project' },
    { number: 3, title: 'Initialize', description: 'Initialize NashPay with your public key' },
    { number: 4, title: 'Create Payment', description: 'Implement pay button and handle callbacks' },
    { number: 5, title: 'Test Integration', description: 'Test in sandbox mode before going live' }
  ];

  ngOnInit(): void {}

  copyToClipboard(text: string): void {
    navigator.clipboard.writeText(text).then(() => {
      this.showCopiedAlert = true;
      clearTimeout(this.copiedAlertTimeout);
      this.copiedAlertTimeout = setTimeout(() => {
        this.showCopiedAlert = false;
      }, 2000);
    });
  }

  getSnippets(language: Language): CodeSnippet[] {
    return this.codeSnippets[language] || [];
  }
}
