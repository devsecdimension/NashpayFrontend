import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  currentStep = 1;
  isLoading = false;
  errorMessage = '';

  // Form fields
  fullName = '';
  businessName = '';
  businessType = '';
  otherBusinessType = '';
  email = '';
  phone = '';
  password = '';
  confirmPassword = '';
  acceptTerms = false;

  businessTypeOptions = [
    { value: 'sole_proprietor', label: 'Sole Proprietor' },
    { value: 'partnership', label: 'Partnership' },
    { value: 'corporation', label: 'Corporation' },
    { value: 'other', label: 'Other' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  goToNextStep(): void {
    this.errorMessage = '';
    if (!this.fullName.trim() || !this.businessName.trim() || !this.businessType) {
      this.errorMessage = 'Please fill in all required fields';
      return;
    }
    if (this.businessType === 'other' && !this.otherBusinessType.trim()) {
      this.errorMessage = 'Please describe your business type';
      return;
    }
    this.currentStep = 2;
  }

  goToPreviousStep(): void {
    this.errorMessage = '';
    this.currentStep = 1;
  }

  submitRegistration(): void {
    this.errorMessage = '';

    if (!this.email.trim() || !this.phone.trim() || !this.password || !this.confirmPassword) {
      this.errorMessage = 'Please fill in all required fields';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    if (this.password.length < 8) {
      this.errorMessage = 'Password must be at least 8 characters';
      return;
    }

    if (!this.acceptTerms) {
      this.errorMessage = 'Please accept the Terms of Service';
      return;
    }

    this.isLoading = true;

    const payload = {
      fullName: this.fullName,
      email: this.email,
      password: this.password,
      businessName: this.businessName,
      businessType: this.businessType === 'other' ? this.otherBusinessType : this.businessType,
      phoneNumber: this.phone,
      role: 'Merchant'
    };

    this.authService.registerMerchant(payload).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Registration failed. Please try again.';
      }
    });
  }
}

