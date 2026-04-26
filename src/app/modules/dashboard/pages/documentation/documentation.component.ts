import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-documentation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './documentation.component.html',
  styleUrl: './documentation.component.css',
})
export class DocumentationComponent {
  activeTab = 'getting-started';

  docs = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: '🚀',
      content: `
        <h3 class="text-xl font-bold mb-4">Welcome to NashPay Dashboard</h3>
        <p class="mb-4">NashPay is a complete payment gateway solution for merchants in Pakistan. Follow these steps to get started:</p>
        <ol class="list-decimal list-inside space-y-2 mb-4">
          <li><strong>Sign Up:</strong> Create your merchant account at registration</li>
          <li><strong>Verify Account:</strong> Complete KYC verification to unlock all features</li>
          <li><strong>Generate API Keys:</strong> Get your API credentials from Developer Settings</li>
          <li><strong>Integrate Payment:</strong> Use our SDKs to integrate payments into your application</li>
          <li><strong>Monitor Transactions:</strong> Track all payments from the Dashboard</li>
          <li><strong>Request Payouts:</strong> Withdraw your earnings via bank transfer</li>
        </ol>
      `
    },
    {
      id: 'dashboard-overview',
      title: 'Dashboard Overview',
      icon: '📊',
      content: `
        <h3 class="text-xl font-bold mb-4">Dashboard Components</h3>
        
        <div class="space-y-4">
          <div>
            <h4 class="font-bold text-blue-600 mb-2">📊 Quick Stats</h4>
            <p class="text-sm mb-2">The top cards display your key metrics:</p>
            <ul class="list-disc list-inside text-sm space-y-1">
              <li><strong>Total Balance:</strong> Your current account balance</li>
              <li><strong>Today's Revenue:</strong> Payments received today</li>
              <li><strong>Total Revenue:</strong> Cumulative payments received</li>
              <li><strong>Pending Payouts:</strong> Amount waiting for withdrawal</li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">📈 Monthly Revenue Chart</h4>
            <p class="text-sm">Visualize your payment trends over the last 6 months. This helps identify busy periods and plan accordingly.</p>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">💳 Recent Transactions</h4>
            <p class="text-sm mb-2">See your latest payment activities with details:</p>
            <ul class="list-disc list-inside text-sm space-y-1">
              <li><strong>Type:</strong> Payment received, withdrawal, or refund</li>
              <li><strong>Reference:</strong> Transaction ID for tracking</li>
              <li><strong>Amount:</strong> Transaction value</li>
              <li><strong>Status:</strong> Completed, pending, or failed</li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: 'transactions',
      title: 'Managing Transactions',
      icon: '💰',
      content: `
        <h3 class="text-xl font-bold mb-4">Transaction Management</h3>
        
        <div class="space-y-4">
          <div>
            <h4 class="font-bold text-blue-600 mb-2">Finding Transactions</h4>
            <p class="text-sm mb-2">Navigate to <strong>Transactions</strong> in the sidebar to see complete transaction history.</p>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">Filtering Options</h4>
            <ul class="list-disc list-inside text-sm space-y-1">
              <li>Filter by <strong>Status:</strong> View completed, pending, or failed transactions</li>
              <li>Filter by <strong>Type:</strong> See payments, withdrawals, or refunds separately</li>
              <li>Use <strong>Search:</strong> Find transactions by reference ID or amount</li>
              <li><strong>Date Range:</strong> View transactions for specific periods</li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">Transaction Status</h4>
            <div class="space-y-2 text-sm">
              <div>✅ <strong>Completed:</strong> Payment successfully processed and settled</div>
              <div>⏳ <strong>Pending:</strong> Payment initiated but not yet confirmed</div>
              <div>❌ <strong>Failed:</strong> Payment attempt unsuccessful - check details</div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'api-integration',
      title: 'API Integration',
      icon: '⚙️',
      content: `
        <h3 class="text-xl font-bold mb-4">Integrating NashPay API</h3>
        
        <div class="space-y-4">
          <div>
            <h4 class="font-bold text-blue-600 mb-2">Getting Your API Keys</h4>
            <p class="text-sm mb-2">Navigate to <strong>Developer Settings</strong> in the sidebar to:</p>
            <ul class="list-disc list-inside text-sm space-y-1">
              <li>Generate new <strong>API Keys</strong></li>
              <li>View and copy your <strong>Public Key</strong></li>
              <li>View and copy your <strong>Secret Key</strong> (never share this!)</li>
              <li>Revoke compromised keys immediately</li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">API Endpoints</h4>
            <p class="text-sm mb-2">Base URL: <code class="bg-gray-100 px-2 py-1">https://api.nashpay.com/v1</code></p>
            <ul class="list-disc list-inside text-sm space-y-1">
              <li><code>POST /payments</code> - Create a new payment request</li>
              <li><code>GET /payments/:id</code> - Retrieve payment details</li>
              <li><code>GET /transactions</code> - List all transactions</li>
              <li><code>POST /payouts</code> - Request a payout (withdrawal)</li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">Authentication</h4>
            <p class="text-sm">Use Bearer token authentication with your Secret API Key:</p>
            <p class="text-xs bg-gray-100 p-2 rounded mt-2">Authorization: Bearer YOUR_SECRET_API_KEY</p>
          </div>
        </div>
      `
    },
    {
      id: 'settlements',
      title: 'Withdrawals & Settlements',
      icon: '🏦',
      content: `
        <h3 class="text-xl font-bold mb-4">Managing Your Payouts</h3>
        
        <div class="space-y-4">
          <div>
            <h4 class="font-bold text-blue-600 mb-2">How Settlements Work</h4>
            <p class="text-sm mb-2">Settlements are automated payouts of your earnings:</p>
            <ol class="list-decimal list-inside text-sm space-y-1">
              <li>Customers complete payments on your checkout</li>
              <li>Transaction fees are deducted automatically</li>
              <li>Net amount is added to your account balance</li>
              <li>Request settlement to transfer funds to your bank</li>
            </ol>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">Requesting a Withdrawal</h4>
            <p class="text-sm mb-2">In <strong>Settlements</strong> page:</p>
            <ol class="list-decimal list-inside text-sm space-y-1">
              <li>Enter desired <strong>Withdrawal Amount</strong> (Minimum: PKR 1,000)</li>
              <li>Select your <strong>Bank Account</strong></li>
              <li>Review settlement details</li>
              <li>Click <strong>"Request Withdrawal"</strong></li>
              <li>Track status in settlement history</li>
            </ol>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">Settlement Timeline</h4>
            <div class="space-y-2 text-sm">
              <div>⏳ <strong>Pending:</strong> Withdrawal request submitted (1-2 hours)</div>
              <div>🔄 <strong>Processing:</strong> Bank confirmation in progress (1-2 days)</div>
              <div>✅ <strong>Completed:</strong> Funds transferred to your account</div>
              <div>❌ <strong>Failed:</strong> Check bank details and resubmit</div>
            </div>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">Supported Banks</h4>
            <p class="text-sm">We support all major Pakistani banks including HBL, MCB, UBL, ABL, AuBL, FCCI, and more.</p>
          </div>
        </div>
      `
    },
    {
      id: 'faqs',
      title: 'Frequently Asked Questions',
      icon: '❓',
      content: `
        <h3 class="text-xl font-bold mb-4">Common Questions</h3>
        
        <div class="space-y-4">
          <div>
            <h4 class="font-bold text-blue-600 mb-2">How long does settlement take?</h4>
            <p class="text-sm">Usually 1-2 business days after submitting a withdrawal request. Bank holidays may cause delays.</p>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">What are the transaction fees?</h4>
            <p class="text-sm">Fees vary by payment method and merchant tier. Check with our support for your specific rates.</p>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">Can I integrate multiple sites?</h4>
            <p class="text-sm">Yes! Generate separate API keys for each site in Developer Settings for better tracking.</p>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">What if a payment fails?</h4>
            <p class="text-sm">Failed payments remain in your transaction history marked as "Failed". No funds are deducted for failed payments.</p>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">How do I contact support?</h4>
            <p class="text-sm">Email us at <strong>support@nashpay.com</strong> or use the live chat in your dashboard.</p>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">Is my data secure?</h4>
            <p class="text-sm">Yes! We use industry-standard encryption and comply with all PCI-DSS security standards.</p>
          </div>
        </div>
      `
    }
  ];

  setTab(tabId: string): void {
    this.activeTab = tabId;
  }

  getCurrentDoc() {
    return this.docs.find(doc => doc.id === this.activeTab);
  }
}
