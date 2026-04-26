import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../../shared/services/data.service';
import { KYCDocument } from '../../../../shared/models';

@Component({
  selector: 'app-kyc-onboarding',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './kyc-onboarding.html',
  styleUrls: ['./kyc-onboarding.css']
})
export class KycOnboardingComponent implements OnInit {
  currentStep = 1;
  totalSteps = 4;
  submittedDocuments: KYCDocument[] = [];
  isSubmitting = false;
  showSuccess = false;

  // Form Data
  personalInfo = {
    firstName: '',
    lastName: '',
    nationalIdNumber: '',
    dateOfBirth: '',
    nationality: ''
  };

  businessInfo = {
    businessName: '',
    businessType: 'sole_proprietor',
    registrationNumber: '',
    taxId: '',
    website: '',
    businessDescription: ''
  };

  documents = {
    nationalId: null as File | null,
    businessRegistration: null as File | null,
    taxCertificate: null as File | null,
    addressProof: null as File | null
  };

  bankInfo = {
    bankName: '',
    accountNumber: '',
    accountHolderName: '',
    accountType: 'business_current'
  };

  businessTypes = [
    { id: 'sole_proprietor', name: 'Sole Proprietor' },
    { id: 'partnership', name: 'Partnership' },
    { id: 'corporation', name: 'Corporation' },
    { id: 'other', name: 'Other' }
  ];

  bankNames = [
    'HBL',
    'MCB',
    'Habib Bank',
    'United Bank',
    'Bank Alfalah',
    'Islamic Bank',
    'JS Bank',
    'Faysal Bank'
  ];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {}

  nextStep(): void {
    if (this.validateCurrentStep()) {
      this.currentStep++;
    }
  }

  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  validateCurrentStep(): boolean {
    switch (this.currentStep) {
      case 1:
        return this.personalInfo.firstName.length > 0 &&
               this.personalInfo.lastName.length > 0 &&
               this.personalInfo.nationalIdNumber.length > 0 &&
               this.personalInfo.dateOfBirth.length > 0;
      case 2:
        return this.businessInfo.businessName.length > 0 &&
               this.businessInfo.registrationNumber.length > 0 &&
               this.businessInfo.taxId.length > 0;
      case 3:
        return !!this.documents.nationalId &&
               !!this.documents.businessRegistration;
      case 4:
        return this.bankInfo.bankName.length > 0 &&
               this.bankInfo.accountNumber.length > 0 &&
               this.bankInfo.accountHolderName.length > 0;
      default:
        return true;
    }
  }

  onFileSelected(event: any, documentType: string): void {
    const file = event.target.files[0];
    if (file) {
      (this.documents as any)[documentType] = file;
    }
  }

  getFileName(file: File | null): string {
    return file ? file.name : 'No file selected';
  }

  submitKyc(): void {
    if (!this.validateCurrentStep()) {
      alert('Please complete all required fields');
      return;
    }

    this.isSubmitting = true;

    // Simulate API call
    setTimeout(() => {
      this.isSubmitting = false;
      this.showSuccess = true;
      
      // Reset form after 3 seconds
      setTimeout(() => {
        this.resetForm();
      }, 3000);
    }, 2000);
  }

  resetForm(): void {
    this.currentStep = 1;
    this.personalInfo = {
      firstName: '',
      lastName: '',
      nationalIdNumber: '',
      dateOfBirth: '',
      nationality: ''
    };
    this.businessInfo = {
      businessName: '',
      businessType: 'sole_proprietor',
      registrationNumber: '',
      taxId: '',
      website: '',
      businessDescription: ''
    };
    this.documents = {
      nationalId: null,
      businessRegistration: null,
      taxCertificate: null,
      addressProof: null
    };
    this.bankInfo = {
      bankName: '',
      accountNumber: '',
      accountHolderName: '',
      accountType: 'business_current'
    };
    this.showSuccess = false;
  }

  getStepTitle(step: number): string {
    const titles = [
      'Personal Information',
      'Business Information',
      'Document Upload',
      'Bank Details'
    ];
    return titles[step - 1];
  }

  getStepDescription(step: number): string {
    const descriptions = [
      'Tell us about yourself',
      'Tell us about your business',
      'Upload required documents',
      'Provide your bank details'
    ];
    return descriptions[step - 1];
  }
}
