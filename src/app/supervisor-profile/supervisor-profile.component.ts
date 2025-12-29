import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SupervisorService } from '../supervisor.service';
import { SupervisorThemeService } from '../services/supervisor-theme.service';

@Component({
  selector: 'app-supervisor-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './supervisor-profile.component.html',
  styleUrl:'./supervisor-profile.component.scss'
})
export class SupervisorProfileComponent implements OnInit {

  supervisor: any = {};
  supervisorID = 'SUP1001';

  currentPassword: string = "";
  newPassword: string = "";

  constructor(private supervisorService: SupervisorService,private supervisorTheme: SupervisorThemeService) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.supervisorService.getProfile(this.supervisorID).subscribe({
      next: (data) => this.supervisor = data,
      error: (err) => console.error('Error loading profile:', err),
    });
  }

  updateProfile(): void {
    const payload = {
      supervisorID: this.supervisorID,
      name: this.supervisor.name,
      email: this.supervisor.email,
      phone: this.supervisor.phone,
      currentPassword: this.currentPassword,
      newPassword: this.newPassword
    };

    this.supervisorService.updateProfile(payload).subscribe({
      next: (res) => alert(res.message),
      error: (err) => alert(err.error)
    });
  }
  toggleTheme() {
  this.supervisorTheme.toggleTheme();
}

get isDarkMode(): boolean {
  return this.supervisorTheme.isDarkMode();
}

logout() {
  localStorage.removeItem('supervisorID');
  localStorage.removeItem('supervisorData');
  this.supervisorTheme.resetTheme();
  window.location.href = '/supervisor-login';
}
}
