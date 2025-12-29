import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgentService } from '../agent.service';
import { ThemeService } from '../services/theme.service';

import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-agent-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agent-badge.component.html',
  styleUrls: ['./agent-badge.component.scss']
})
export class AgentBadgeComponent implements OnInit {

  agentID: string = '';
  performance: any = null;
  chart: any;

  constructor(
    private agentService: AgentService,
    private themeService: ThemeService
  ) {}

  ngOnInit(): void {
    this.agentID = localStorage.getItem('agentID') || '';
    if (this.agentID) {
      this.loadPerformance();
    }
  }

  loadPerformance() {
    this.agentService.getPerformanceBadge(this.agentID)
      .subscribe(res => {
        this.performance = res;
        setTimeout(() => this.renderChart(), 0);
      });
  }

  renderChart() {
    const ctx = document.getElementById('performanceChart') as HTMLCanvasElement;
    if (!ctx) return;

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Start', 'Mid', 'Current'],
        datasets: [
          {
            label: 'Weekly Performance (%)',
            data: [0, this.performance.weeklyPercent - 10, this.performance.weeklyPercent],
            borderColor: '#22c55e',
            backgroundColor: 'rgba(34,197,94,0.2)',
            tension: 0.4,
            fill: true
          },
          {
            label: 'Monthly Performance (%)',
            data: [0, this.performance.monthlyPercent - 10, this.performance.monthlyPercent],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59,130,246,0.2)',
            tension: 0.4,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom'
          }
        },
        scales: {
          y: {
            min: 0,
            max: 100,
            ticks: {
              callback: value => value + '%'
            }
          }
        }
      }
    });
  }

  getBadge(percent: number): string {
    if (percent >= 90) return 'Excellent';
    if (percent >= 75) return 'Good';
    if (percent >= 60) return 'Average';
    return 'Needs Improvement';
  }

  logout() {
    localStorage.removeItem('agentID');
    localStorage.removeItem('agentName');
    this.themeService.resetTheme();
    window.location.href = '/login';
  }
  toggleTheme() {
    this.themeService.toggleTheme();
  }

  get isDarkMode(): boolean {
    return this.themeService.isDarkMode();
  }
}



