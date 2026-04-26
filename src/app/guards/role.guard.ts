import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService, UserRole } from '../shared/services/auth.service';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isLoggedIn()) {
      router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }

    const currentRole = authService.getCurrentRole();
    if (currentRole && allowedRoles.includes(currentRole)) {
      return true;
    }

    // Redirect to appropriate dashboard based on role
    if (currentRole === 'Admin') {
      router.navigate(['/admin/dashboard']);
    } else if (currentRole === 'Merchant') {
      router.navigate(['/merchant/dashboard']);
    } else if (currentRole === 'Customer') {
      router.navigate(['/customer/dashboard']);
    } else {
      router.navigate(['/login']);
    }
    return false;
  };
};

