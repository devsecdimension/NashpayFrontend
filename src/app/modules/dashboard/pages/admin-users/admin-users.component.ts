import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../../shared/services/data.service';
import { User, KYCDocument } from '../../../../shared/models';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-users.component.html',
  styleUrls: ['./admin-users.component.css']
})
export class AdminUsersComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  selectedUser: User | null = null;
  selectedUserDocuments: KYCDocument[] = [];
  filterStatus = 'all';
  filterKycStatus = 'all';
  searchQuery = '';
  showDocumentViewer = false;
  selectedDocument: KYCDocument | null = null;
  isLoading = true;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading = true;
    this.dataService.getAllUsers().subscribe(
      (response: any) => {
        this.users = response.map((apiUser: any) => ({
          id: apiUser.id,
          name: apiUser.fullName || apiUser.name,
          email: apiUser.email,
          role: apiUser.role ? apiUser.role.toLowerCase() : 'user',
          businessName: apiUser.businessName || '',
          status: apiUser.isActive ? 'active' : 'inactive',
          joinDate: apiUser.createdAt ? new Date(apiUser.createdAt).toISOString().split('T')[0] : '',
          kycStatus: apiUser.kycStatus as 'pending' | 'approved' | 'rejected' | undefined
        }));
        this.applyFilters();
        this.isLoading = false;
      },
      (error: any) => {
        console.error('Error loading users:', error);
        this.isLoading = false;
      }
    );
  }

  applyFilters(): void {
    let filtered = this.users;

    if (this.filterStatus !== 'all') {
      filtered = filtered.filter(u => u.status === this.filterStatus);
    }

    if (this.filterKycStatus !== 'all') {
      filtered = filtered.filter(u => u.kycStatus === this.filterKycStatus);
    }

    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(u =>
        u.name?.toLowerCase().includes(query) ||
        u.email?.toLowerCase().includes(query) ||
        u.businessName?.toLowerCase().includes(query)
      );
    }

    this.filteredUsers = filtered;
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  onSearch(value: string): void {
    this.searchQuery = value;
    this.applyFilters();
  }

  selectUser(user: User) {
    this.selectedUser = user;
    this.loadUserKYCDocuments(user.id);
  }

  loadUserKYCDocuments(userId: string) {
    this.dataService.getKYCDocumentsByUserId(userId).subscribe(docs => {
      this.selectedUserDocuments = docs;
    });
  }

  suspendUser(user: User) {
    if (!confirm(`Are you sure you want to suspend ${user.name}?`)) return;
    this.dataService.updateUserStatus(user.id, false).subscribe({
      next: () => {
        user.status = 'suspended';
        this.applyFilters();
      },
      error: (err) => alert(err.error?.message || 'Failed to suspend user')
    });
  }

  activateUser(user: User) {
    this.dataService.updateUserStatus(user.id, true).subscribe({
      next: () => {
        user.status = 'active';
        this.applyFilters();
      },
      error: (err) => alert(err.error?.message || 'Failed to activate user')
    });
  }

  approveKyc(user: User) {
    this.dataService.updateMerchantKYCStatus(user.id, 'approved').subscribe({
      next: () => {
        user.kycStatus = 'approved';
        if (this.selectedUser) this.selectedUser.kycStatus = 'approved';
      },
      error: (err) => alert(err.error?.message || 'Failed to approve KYC')
    });
  }

  rejectKyc(user: User) {
    const reason = prompt('Please provide reason for rejection:');
    if (!reason) return;
    this.dataService.updateMerchantKYCStatus(user.id, 'rejected').subscribe({
      next: () => {
        user.kycStatus = 'rejected';
        if (this.selectedUser) this.selectedUser.kycStatus = 'rejected';
      },
      error: (err) => alert(err.error?.message || 'Failed to reject KYC')
    });
  }

  deleteUser(user: User) {
    if (!confirm(`Are you sure you want to delete ${user.name}? This action cannot be undone.`)) return;
    // Note: Backend doesn't have a delete user endpoint, so we just suspend
    this.dataService.updateUserStatus(user.id, false).subscribe({
      next: () => {
        const index = this.users.indexOf(user);
        if (index > -1) {
          this.users.splice(index, 1);
          this.selectedUser = null;
          this.applyFilters();
        }
      },
      error: (err) => alert(err.error?.message || 'Failed to delete user')
    });
  }

  viewDocument(doc: KYCDocument) {
    this.selectedDocument = doc;
    this.showDocumentViewer = true;
  }

  closeDocumentViewer() {
    this.showDocumentViewer = false;
    this.selectedDocument = null;
  }

  verifyKYCDocument(docId: string) {
    this.dataService.verifyKYCDocument(Number(docId), true).subscribe({
      next: (result) => {
        if (result && this.selectedUserDocuments) {
          const docIndex = this.selectedUserDocuments.findIndex(d => d.id === docId);
          if (docIndex > -1) {
            this.selectedUserDocuments[docIndex] = result;
          }
        }
        alert('Document verified successfully!');
      },
      error: (err) => alert(err.error?.message || 'Failed to verify document')
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-yellow-100 text-yellow-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getKycStatusColor(status: string): string {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getDocumentTypeLabel(type: string): string {
    const labels: { [key: string]: string } = {
      'national_id': 'National ID',
      'passport': 'Passport',
      'business_registration': 'Business Registration',
      'tax_certificate': 'Tax Certificate',
      'utility_bill': 'Utility Bill'
    };
    return labels[type] || type;
  }
}
