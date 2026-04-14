import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  private logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('ohlmstoken'); // remove token
      // remove any other user-related data here if needed
      this.router.navigate(['/Login']); // redirect to login
    }
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('ohlmstoken');
      if (token) {
        return true; // token exists → allow access
      } else {
        this.logout(); // token missing → auto logout
        return false;
      }
    }

    this.router.navigate(['/Login']); // not in browser
    return false;
  }
}
