import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../shared/services/auth.service';
import { AuthUser } from '../../../shared/models';

@Component({
  selector: 'app-customer-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-settings.html',
  styleUrls: ['./customer-settings.css']
})
export class CustomerSettingsComponent implements OnInit {
  currentUser: AuthUser | null = null;
  showPassword = false;
  currentPassword = '';
  newPassword = '';
  confirmPassword = '';
  saveMessage = '';
  passwordMessage = '';
  isSaving = false;
  isChangingPassword = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
  }

  saveProfile(): void {
    if (!this.currentUser) return;
    this.isSaving = true;
    this.authService.updateProfile({
      name: this.currentUser.name,
      fullName: this.currentUser.name,
      phone: this.currentUser.phone
    }).subscribe({
      next: () => {
        this.saveMessage = 'Profile updated successfully!';
        this.isSaving = false;
        setTimeout(() => this.saveMessage = '', 3000);
      },
      error: (err) => {
        this.saveMessage = err.error?.message || 'Failed to update profile';
        this.isSaving = false;
      }
    });
  }

  changePassword(): void {
    if (this.newPassword !== this.confirmPassword) {
      this.passwordMessage = 'Passwords do not match!';
      return;
    }
    if (this.newPassword.length < 8) {
      this.passwordMessage = 'Password must be at least 8 characters!';
      return;
    }

    this.isChangingPassword = true;
    this.authService.changePassword({
      currentPassword: this.currentPassword,
      newPassword: this.newPassword
    }).subscribe({
      next: () => {
        this.passwordMessage = 'Password changed successfully!';
        this.resetPasswordForm();
        this.isChangingPassword = false;
        setTimeout(() => this.passwordMessage = '', 3000);
      },
      error: (err) => {
        this.passwordMessage = err.error?.message || 'Failed to change password';
        this.isChangingPassword = false;
      }
    });
  }

  resetPasswordForm(): void {
    this.currentPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';
  }
}
