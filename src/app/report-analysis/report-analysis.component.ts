import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SupervisorThemeService } from '../services/supervisor-theme.service';

@Component({
  selector: 'app-report-analysis',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './report-analysis.component.html',
  styleUrls: ['./report-analysis.component.scss']
})
export class ReportAnalysisComponent implements OnInit {

  private apiUrl = 'http://localhost:5225/api/Reports';

  showRange = false;
  showAgent = false;
  showAgentOption = false;
  showEarnings = false;

  agentOption!: string;
  startDate!: string;
  endDate!: string;
  selectedAgent!: string;
  agents: any[] = [];

  constructor(
    private http: HttpClient,
    private supervisorTheme: SupervisorThemeService
  ) {}

  ngOnInit() {
    this.loadAgents();
  }


  downloadReport(type: string) {
    const url = `${this.apiUrl}/pdf/${type}`;
    this.downloadFile(url, `${type}-report.pdf`);
  }


  openRangePopup() { this.showRange = true; }
  closeRangePopup() { this.showRange = false; }

  downloadRangeReport() {
    const url = `${this.apiUrl}/pdf/range?startDate=${this.startDate}&endDate=${this.endDate}`;
    this.downloadFile(url, 'range-report.pdf');
    this.closeRangePopup();
  }


  openAgentPopup() { this.showAgent = true; }
  closeAgentPopup() { this.showAgent = false; }

  openAgentOptionPopup() { this.showAgentOption = true; }
  closeAgentOptionPopup() { this.showAgentOption = false; }

  downloadAgentReport() {
    this.closeAgentPopup();
    this.openAgentOptionPopup();
  }

  downloadAgentOptionReport() {
    if (this.agentOption === 'all') {
      const url = `${this.apiUrl}/pdf/agent?agentID=${this.selectedAgent}`;
      this.downloadFile(url, `agent-report-${this.selectedAgent}.pdf`);
    } else {
      const url = `${this.apiUrl}/pdf/agent/range?agentID=${this.selectedAgent}&startDate=${this.startDate}&endDate=${this.endDate}`;
      this.downloadFile(url, `agent-report-${this.selectedAgent}-range.pdf`);
    }
    this.closeAgentOptionPopup();
  }


  openEarningsPopup() { this.showEarnings = true; }
  closeEarningsPopup() { this.showEarnings = false; }

  downloadEarningsReport() {
    const url = `${this.apiUrl}/pdf/earnings?startDate=${this.startDate}&endDate=${this.endDate}`;
    this.downloadFile(url, `earnings-report-${this.startDate}-to-${this.endDate}.pdf`);
    this.closeEarningsPopup();
  }


  loadAgents() {
    this.http.get<any[]>('http://localhost:5225/api/Agent/all')
      .subscribe(data => this.agents = data);
  }


  private downloadFile(url: string, filename: string) {
    this.http.get(url, { responseType: 'blob' }).subscribe(blob => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      URL.revokeObjectURL(a.href);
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
