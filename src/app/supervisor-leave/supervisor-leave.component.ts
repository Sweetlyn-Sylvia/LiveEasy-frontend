import { SupervisorThemeService } from './../services/supervisor-theme.service';
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-supervisor-leave',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './supervisor-leave.component.html',
  styleUrl:'./supervisor-leave.component.scss',
})
export class SupervisorLeaveComponent implements OnInit {
  apiUrl = 'http://localhost:5225/api/Leave';
  leaves: any[] = [];
  agents: any[] = [];

  constructor(private http: HttpClient,private supervisorTheme: SupervisorThemeService) {}

  ngOnInit() {
    this.loadLeaves();
    this.loadAgents();

  }
  loadAgents() {
  this.http.get<any[]>(`${this.apiUrl}/all`)
    .subscribe(data => {
      const map = new Map();
      data.forEach(l => {
        map.set(l.agentID, {
          agentID: l.agentID,
          agentName: l.agentName
        });
      });
      this.agents = Array.from(map.values());
    });
}
onAgentChange(event: any) {
  const agentID = event.target.value;

  if (agentID === '') {
    this.loadLeaves(); 
  } else {
    this.http.get<any[]>(`${this.apiUrl}/agent/${agentID}`)
      .subscribe(data => this.leaves = data);
  }
}



  loadLeaves() {
    this.http.get<any[]>(`${this.apiUrl}/all`)
      .subscribe(data => this.leaves = data);
  }

  updateStatus(leaveID: number, status: string) {
    this.http.put(`${this.apiUrl}/update-status?leaveID=${leaveID}&status=${status}`, {})
      .subscribe(() => this.loadLeaves());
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

