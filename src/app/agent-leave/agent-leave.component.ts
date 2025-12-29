import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../services/theme.service';


@Component({
  selector: 'app-agent-leave',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agent-leave.component.html',
  styleUrl:'./agent-leave.component.scss',

})
export class AgentLeaveComponent implements OnInit {
  apiUrl = 'http://localhost:5225/api/Leave';
  agentID!: string;
  agentName!:string;
  leaveDate!: string;
  reason!: string;

  leaves: any[] = [];

  constructor(private http: HttpClient,private themeService: ThemeService) {}

  ngOnInit() {

    this.agentID = localStorage.getItem('agentID') || '';
    this.agentName=localStorage.getItem('agentName')||'';

    if (!this.agentID||!this.agentName) {
      alert('Agent not logged in');
      return;
    }

    this.loadLeaves();
  }

  applyLeave() {
    const data = {
      agentID: this.agentID,
      agentName:this.agentName,
      leaveDate: this.leaveDate,
      reason: this.reason
    };

    this.http.post(`${this.apiUrl}/apply`, data).subscribe({
      next: () => {
        alert('Leave applied successfully');
        this.leaveDate = '';
        this.reason = '';
        this.loadLeaves();
      },
      error: () => alert('Failed to apply leave')
    });
  }

  loadLeaves() {
    this.http.get<any[]>(`${this.apiUrl}/agent/${this.agentID}`)
      .subscribe({
        next: data => this.leaves = data,
        error: err => console.error(err)
      });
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
