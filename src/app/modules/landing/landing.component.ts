import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent {
  features = [
    {
      icon: '🔒',
      title: 'Secure Payments',
      description: 'Bank-level security with PCI DSS compliance and encrypted transactions'
    },
    {
      icon: '⚡',
      title: 'Instant Settlement',
      description: 'Get paid directly to your bank account in real-time (within 24 hours)'
    },
    {
      icon: '🌍',
      title: 'Multi-Currency',
      description: 'Accept payments in multiple currencies and reach global customers'
    },
    {
      icon: '📱',
      title: 'Easy Integration',
      description: 'Simple API and SDKs for JavaScript, PHP, Python, and more'
    },
    {
      icon: '📊',
      title: 'Analytics Dashboard',
      description: 'Real-time insights into your payment data and business metrics'
    },
    {
      icon: '🛠️',
      title: 'Developer Tools',
      description: 'Comprehensive API documentation and sandbox environment for testing'
    }
  ];

  testimonials = [
    {
      name: 'Ahmed Hassan',
      company: 'ShopCart',
      text: 'NashPay helped us increase conversion rates by 35% with their seamless checkout experience.',
      avatar: '👨‍💼'
    },
    {
      name: 'Fatima Khan',
      company: 'Digital Agency',
      text: 'The best payment gateway for Pakistani merchants. Fast support and easy integration!',
      avatar: '👩‍💼'
    },
    {
      name: 'Ali Raza',
      company: 'SaaS Startup',
      text: 'Excellent API documentation and real-time webhook support. Highly recommended!',
      avatar: '👨‍💻'
    }
  ];

  pricingPlans = [
    {
      name: 'Starter',
      price: 'Free',
      transactions: 'Up to 100/month',
      features: [
        'Dashboard',
        'API Access',
        'Email Support',
        'Basic Analytics'
      ],
      cta: 'Get Started'
    },
    {
      name: 'Professional',
      price: '2% + $0.50',
      transactions: 'Per transaction',
      features: [
        'Everything in Starter',
        'Priority Support',
        'Advanced Analytics',
        'Webhook Support',
        'Custom Branding'
      ],
      cta: 'Upgrade',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      transactions: 'Custom rates',
      features: [
        'Everything in Professional',
        'Dedicated Account Manager',
        'Custom Integrations',
        'Advanced Security',
        'White-label Solution'
      ],
      cta: 'Contact Sales'
    }
  ];
}
