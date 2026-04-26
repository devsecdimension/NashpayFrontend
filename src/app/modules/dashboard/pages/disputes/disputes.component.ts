import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Dispute {
  id: string;
  transactionId: string;
  amount: number;
  status: 'open' | 'under_review' | 'resolved' | 'escalated';
  priority: 'low' | 'medium' | 'high' | 'critical';
  type: 'chargeback' | 'fraud' | 'quality_issue' | 'non_delivery' | 'other';
  openedDate: Date;
  lastUpdated: Date;
  dueDate: Date;
  customerName: string;
  merchantName: string;
  description: string;
  evidence?: string;
  resolution?: string;
  assignedTo?: string;
}

@Component({
  selector: 'app-disputes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './disputes.component.html',
  styleUrls: ['./disputes.component.css']
})
export class DisputesComponent implements OnInit {
  disputes: Dispute[] = [];
  filteredDisputes: Dispute[] = [];

  filterStatus: string = 'all';
  filterPriority: string = 'all';
  searchQuery: string = '';
  selectedDispute: Dispute | null = null;
  showDisputeModal: boolean = false;

  disputeTypes = [
    { value: 'chargeback', label: 'Chargeback' },
    { value: 'fraud', label: 'Fraud' },
    { value: 'quality_issue', label: 'Quality Issue' },
    { value: 'non_delivery', label: 'Non-Delivery' },
    { value: 'other', label: 'Other' }
  ];

  priorities = ['low', 'medium', 'high', 'critical'];
  adminUsers = ['admin@nashpay.com', 'support@nashpay.com', 'compliance@nashpay.com'];

  constructor() {}

  ngOnInit() {
    this.loadDisputes();
  }

  loadDisputes() {
    this.disputes = [
      {
        id: 'DSP-2024-001',
        transactionId: 'TXN-2024-045',
        amount: 25000,
        status: 'under_review',
        priority: 'high',
        type: 'chargeback',
        openedDate: new Date('2024-04-02'),
        lastUpdated: new Date('2024-04-05'),
        dueDate: new Date('2024-04-12'),
        customerName: 'Ali Hassan',
        merchantName: 'TechStore Pakistan',
        description: 'Customer claims unauthorized transaction',
        evidence: 'Chargeback initiated by bank',
        assignedTo: 'admin@nashpay.com'
      },
      {
        id: 'DSP-2024-002',
        transactionId: 'TXN-2024-067',
        amount: 12500,
        status: 'open',
        priority: 'critical',
        type: 'fraud',
        openedDate: new Date('2024-04-05'),
        lastUpdated: new Date('2024-04-05'),
        dueDate: new Date('2024-04-08'),
        customerName: 'Fatima Khan',
        merchantName: 'Online Store XYZ',
        description: 'Suspicious activity detected - multiple transactions in short time',
        evidence: 'Fraud alert triggered by system',
        assignedTo: 'compliance@nashpay.com'
      },
      {
        id: 'DSP-2024-003',
        transactionId: 'TXN-2024-089',
        amount: 5500,
        status: 'resolved',
        priority: 'medium',
        type: 'non_delivery',
        openedDate: new Date('2024-03-28'),
        lastUpdated: new Date('2024-04-03'),
        dueDate: new Date('2024-04-05'),
        customerName: 'Ahmed Khan',
        merchantName: 'E-commerce Hub',
        description: 'Product not delivered as promised',
        evidence: 'Tracking shows delivery attempted but no receipt',
        resolution: 'Refund issued to customer, merchant warned',
        assignedTo: 'support@nashpay.com'
      },
      {
        id: 'DSP-2024-004',
        transactionId: 'TXN-2024-102',
        amount: 8000,
        status: 'escalated',
        priority: 'critical',
        type: 'chargeback',
        openedDate: new Date('2024-04-01'),
        lastUpdated: new Date('2024-04-04'),
        dueDate: new Date('2024-04-10'),
        customerName: 'Sara Ahmed',
        merchantName: 'Digital Services Ltd',
        description: 'Dispute escalated - requires legal review',
        evidence: 'Multiple chargebacks from same customer',
        assignedTo: 'admin@nashpay.com'
      }
    ];

    this.applyFilters();
  }

  applyFilters() {
    this.filteredDisputes = this.disputes.filter(dispute => {
      const matchStatus = this.filterStatus === 'all' || dispute.status === this.filterStatus;
      const matchPriority = this.filterPriority === 'all' || dispute.priority === this.filterPriority;
      const matchSearch =
        dispute.id.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        dispute.transactionId.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        dispute.customerName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        dispute.merchantName.toLowerCase().includes(this.searchQuery.toLowerCase());

      return matchStatus && matchPriority && matchSearch;
    });
  }

  onFilterChange() {
    this.applyFilters();
  }

  onSearch() {
    this.applyFilters();
  }

  viewDisputeDetails(dispute: Dispute) {
    this.selectedDispute = dispute;
    this.showDisputeModal = true;
  }

  closeDisputeModal() {
    this.showDisputeModal = false;
    this.selectedDispute = null;
  }

  updateDispute(change: any) {
    if (this.selectedDispute) {
      this.selectedDispute.lastUpdated = new Date();
      alert('Dispute updated successfully');
    }
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      open: '#3B82F6',
      under_review: '#8B5CF6',
      resolved: '#10B981',
      escalated: '#EF4444'
    };
    return colors[status] || '#6B7280';
  }

  getStatusBgClass(status: string): string {
    const classes: { [key: string]: string } = {
      open: 'bg-blue-100 text-blue-800',
      under_review: 'bg-purple-100 text-purple-800',
      resolved: 'bg-green-100 text-green-800',
      escalated: 'bg-red-100 text-red-800'
    };
    return classes[status] || 'bg-gray-100 text-gray-800';
  }

  getPriorityBgClass(priority: string): string {
    const classes: { [key: string]: string } = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-amber-100 text-amber-800',
      high: 'bg-orange-100 text-orange-800',
      critical: 'bg-red-100 text-red-800'
    };
    return classes[priority] || 'bg-gray-100 text-gray-800';
  }

  getTypeLabel(type: string): string {
    const typeMap: { [key: string]: string } = {
      chargeback: 'Chargeback',
      fraud: 'Fraud',
      quality_issue: 'Quality Issue',
      non_delivery: 'Non-Delivery',
      other: 'Other'
    };
    return typeMap[type] || type;
  }

  getDaysRemaining(dueDate: Date): number {
    const today = new Date();
    const diffMs = new Date(dueDate).getTime() - today.getTime();
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  }

  getOpenCount(): number {
    return this.filteredDisputes.filter(d => d.status === 'open').length;
  }

  getCriticalCount(): number {
    return this.filteredDisputes.filter(d => d.priority === 'critical').length;
  }

  getTotalAmount(): number {
    return this.filteredDisputes.reduce((sum, d) => sum + d.amount, 0);
  }
}
