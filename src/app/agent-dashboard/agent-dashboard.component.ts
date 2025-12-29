import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ThemeService } from '../services/theme.service';
import { AgentBotComponent } from '../agent-bot/agent-bot.component';

@Component({
  selector: 'app-agent-dashboard',
  standalone: true,
  imports: [AgentBotComponent],
  templateUrl: './agent-dashboard.component.html',
  styleUrl: './agent-dashboard.component.scss'
})
export class AgentDashboardComponent implements OnInit {

  agentName: string = '';
  agentID: string = '';

  stats? = { created: 0, delivered: 0, pending: 0 };
  recentParcels: any[] = [];

  constructor(
    private http: HttpClient,
    private themeService: ThemeService
  ) {}

  ngOnInit() {
    this.agentName = localStorage.getItem('agentName') || 'Agent';
    this.agentID = localStorage.getItem('agentID') || '';
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.http.get<any>(`http://localhost:5225/api/Agent/dashboard/${this.agentID}`)
      .subscribe(data => {
        console.log("API RESPONSE =", data);
        this.stats = data.stats;
      });
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  get isDarkMode(): boolean {
    return this.themeService.isDarkMode();
  }

  logout() {
    localStorage.removeItem('agentID');
    localStorage.removeItem('agentName');
   this.themeService.resetTheme();
    window.location.href = '/login';
  }
}
