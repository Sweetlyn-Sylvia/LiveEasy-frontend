import {
  Component,
  OnInit,
  AfterViewInit,
  ViewChild,
  ElementRef
} from '@angular/core';
import { AgentService } from '../agent.service';
import { Chart } from 'chart.js/auto';
import { AgentPerformance } from '../models/agent-performance.model';
import { SupervisorThemeService } from '../services/supervisor-theme.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-agent-performance',
  templateUrl: './agent-performance.component.html',
  styleUrls: ['./agent-performance.component.scss'],
  imports: [CommonModule],
  standalone: true,
})
export class AgentPerformanceComponent
  implements OnInit, AfterViewInit {

  @ViewChild('performanceChart')
  chartRef!: ElementRef<HTMLCanvasElement>;

  chart!: Chart;
  topAgents: any[] = [];
  allAgents: any[] = [];

  constructor(
    private agentService: AgentService,
    private supervisorTheme: SupervisorThemeService
  ) {}

  ngOnInit(): void {
    this.loadPerformance();
  }

  ngAfterViewInit(): void {}

  loadPerformance() {
  this.agentService
    .getAgentPerformance()
    .subscribe((data: AgentPerformance[]) => {


      const maxDelivered = Math.max(
        ...data.map(a => a.delivered),
        1
      );

      const agentsWithScore = data.map(agent => {

        const totalParcels =
          agent.delivered +
          agent.inTransit +
          agent.pickedUp;


        const efficiency =
          totalParcels === 0
            ? 0
            : (agent.delivered / totalParcels) * 100;


        const volumeScore =
          (agent.delivered / maxDelivered) * 100;


        const score = Math.round(
          (efficiency * 0.7) +
          (volumeScore * 0.3)
        );

        return { ...agent, score };
      });


      this.topAgents = [...agentsWithScore]
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);


      this.allAgents = agentsWithScore;


      const labels = agentsWithScore.map(a => a.name);
      const scores = agentsWithScore.map(a => a.score);

      this.createChart(labels, scores);
    });
}

  deleteAgent(agentId: string) {
    const confirmDelete = confirm(
      'Are you sure you want to remove this agent?'
    );

    if (!confirmDelete) return;

    this.agentService.deleteAgent(agentId).subscribe({
      next: () => {
        alert('Agent removed successfully');
        this.loadPerformance();
      },
      error: () => {
        alert('Failed to remove agent');
      }
    });
  }

  createChart(labels: string[], scores: number[]) {

    if (this.chart) {
      this.chart.destroy();
    }

    const ctx = this.chartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Performance Score (%)',
          data: scores,
          borderRadius: 8,
          backgroundColor: scores.map(score =>
            score >= 80 ? '#4CAF50' :
            score >= 50 ? '#FFC107' :
            '#F44336'
          )
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: 'Agent Efficiency Score (%)',
            color: '#121212',
          }
        },
        scales: {
          x: {
            ticks: { color: '#121212' }
          },
          y: {
            beginAtZero: true,
            max: 100,
            ticks: {
              callback: value => value + '%'
            }
          }
        }
      }
    });
  }

  logout() {
    localStorage.removeItem('supervisorID');
    localStorage.removeItem('supervisorData');
    window.location.href = '/supervisor-login';
  }

  toggleTheme() {
    this.supervisorTheme.toggleTheme();
  }

  get isDarkMode(): boolean {
    return this.supervisorTheme.isDarkMode();
  }
}
