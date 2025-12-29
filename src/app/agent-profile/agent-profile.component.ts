import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AgentService } from '../agent.service';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-agent-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agent-profile.component.html',
  styleUrl:'./agent-profile.component.scss'
})
export class AgentProfileComponent implements OnInit {

  profile: any = {
    agentID: '',
    name: '',
    email: '',
    mobile: '',
    currentPassword: '',
  newPassword: ''
  };



  successMessage = '';
  errorMessage = '';

  constructor(private agentService: AgentService,private themeService: ThemeService) {}

  ngOnInit() {
    const agentId = localStorage.getItem('agentID');
    if (agentId) {
      this.profile.agentID = agentId;
      
      this.loadProfile(agentId);
    }
  }

  loadProfile(agentId: string) {
    this.agentService.getProfile(agentId).subscribe({
      next: data => {
        this.profile = data;
      },
      error: () => {
        this.errorMessage = 'Failed to load profile';
      }
    });
  }

 updateProfile() {
  this.clearMessages();

  if (
    (this.profile.currentPassword && !this.profile.newPassword) ||
    (!this.profile.currentPassword && this.profile.newPassword)
  ) {
    this.errorMessage = 'Please fill both current and new password';
    this.autoHideMessage();
    return;
  }

  this.agentService.updateProfile(this.profile).subscribe({
    next: () => {
      this.successMessage = 'Profile updated successfully';
      this.profile.currentPassword = '';
      this.profile.newPassword = '';
      this.autoHideMessage();
    },
    error: err => {
      this.errorMessage = err.error || 'Profile update failed';
      this.autoHideMessage();
    }
  });
}




  clearMessages() {
    this.successMessage = '';
    this.errorMessage = '';
  }

  autoHideMessage() {
    setTimeout(() => {
      this.clearMessages();
    }, 3000);
  }
   logout() {
    localStorage.removeItem('agentID');
    localStorage.removeItem('agentName');
    this.themeService.resetTheme();
     window.location.href='/login';
  }
   toggleTheme() {
    this.themeService.toggleTheme();
  }

  get isDarkMode(): boolean {
    return this.themeService.isDarkMode();
  }
}
