import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../../shared/services/data.service';

interface PlatformAnalytics {
  totalTransactions: number;
  totalVolume: string;
  totalMerchants: number;
  totalUsers: number;
  averageTransactionValue: string;
  conversionRate: number;
  transactionGrowth: number;
  revenueGrowth: number;
}

interface TransactionByType {
  type: string;
  count: number;
  percentage: number;
}

@Component({
  selector: 'app-admin-analytics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-analytics.component.html',
  styleUrl: './admin-analytics.component.css'
})
export class AdminAnalyticsComponent implements OnInit {
  analytics: PlatformAnalytics = {
    totalTransactions: 0,
    totalVolume: '₨0',
    totalMerchants: 0,
    totalUsers: 0,
    averageTransactionValue: '₨0',
    conversionRate: 0,
    transactionGrowth: 0,
    revenueGrowth: 0
  };

  transactionsByType: TransactionByType[] = [];

  monthlyData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    transactions: [],
    revenue: []
  };

  topMerchants: any[] = [];

  selectedPeriod = 'month';
  isLoading = true;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.loadAnalyticsData();
  }

  loadAnalyticsData(): void {
    // Fetch all transactions from the API
    this.dataService.getTransactions().subscribe(
      (transactions: any[]) => {
        this.processAnalyticsData(transactions);
        this.isLoading = false;
      },
      (error: any) => {
        console.error('Error loading analytics:', error);
        this.isLoading = false;
      }
    );

    // Fetch merchants
    this.dataService.getMerchants().subscribe(
      (merchants: any[]) => {
        this.topMerchants = merchants.slice(0, 4);
      },
      (error: any) => {
        console.error('Error loading merchants:', error);
      }
    );
  }

  processAnalyticsData(transactions: any[]): void {
    // Calculate total transactions and volume
    this.analytics.totalTransactions = transactions.length;
    const totalVolume = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);
    this.analytics.totalVolume = this.formatCurrency(totalVolume);
    
    // Calculate average transaction value
    if (transactions.length > 0) {
      const avgValue = totalVolume / transactions.length;
      this.analytics.averageTransactionValue = this.formatCurrency(Math.round(avgValue));
    }

    // Group transactions by type for pie chart
    const typeGroups: any = {};
    transactions.forEach((t: any) => {
      const type = t.type || 'Other';
      typeGroups[type] = (typeGroups[type] || 0) + 1;
    });

    this.transactionsByType = Object.entries(typeGroups).map(([type, count]: [string, any]) => ({
      type,
      count,
      percentage: ((count / transactions.length) * 100)
    }));
  }

  formatCurrency(value: number): string {
    return '₨' + value.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

  getGrowthColor(value: number): string {
    return value > 0 ? 'text-green-600' : 'text-red-600';
  }
}
