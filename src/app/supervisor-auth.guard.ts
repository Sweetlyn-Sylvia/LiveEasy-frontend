import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class SupervisorAuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {

    const supervisorId = localStorage.getItem('supervisorID');

    if (supervisorId) {
      return true; 
    }


    this.router.navigate(['/supervisor-login']);
    return false;
  }
}
