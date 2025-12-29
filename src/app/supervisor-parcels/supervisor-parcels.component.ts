import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SupervisorService } from '../supervisor.service';
import { AgentService } from '../agent.service';
import { SupervisorThemeService } from '../services/supervisor-theme.service';


@Component({
  selector: 'app-supervisor-parcels',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './supervisor-parcels.component.html',
  styleUrl:'./supervisor-parcels.component.scss',
})
export class SupervisorParcelsComponent implements OnInit {
  parcels: any[] = [];
  filters = { status: '', agentId: '', deliveryDate: '' };
   showAgentList = false;
  agentList: any[] = [];


  constructor(
    private supervisorService: SupervisorService,
    private agentService: AgentService,
    private router: Router,
    private supervisorTheme: SupervisorThemeService
  ) {}

  ngOnInit() {
    this.loadParcels();
  }

  loadParcels() {
    this.supervisorService.getParcels(this.filters).subscribe({
      next: (data) => (this.parcels = data),
      error: (err) => console.error(err),
    });
  }

  viewParcel(parcelId: string) {
    console.log('Navigating to details for:', parcelId);
    this.router.navigate(['/supervisor-parcel-details', parcelId]);
  }
   openAgentList() {
    this.agentService.getAgentAll().subscribe({
      next: (res) => {
        this.agentList = res;
        this.showAgentList = true;
      },
      error: (err) => console.error(err)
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

