import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AgentService, Parcel } from '../agent.service';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../services/theme.service';

interface DeliveryRouteItem {
  step: number;
  parcelID: string;
  address: string;
  type: string;
}


@Component({
  selector: 'app-view-parcels',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-parcels.component.html',
  styleUrls: ['./view-parcels.component.scss'],
})
export class ViewParcelsComponent implements OnInit {
  parcels: Parcel[] = [];
  deliveryRoute: DeliveryRouteItem[] = [];
  agentID: string = localStorage.getItem('agentID') || '';

  constructor(
    private agentService: AgentService,
    private http: HttpClient,
    private themeService: ThemeService
  ) {}

  ngOnInit(): void {
    if (!this.agentID) {
      alert('Agent not logged in');
      return;
    }

    this.loadParcels();
    this.loadDeliveryRoute();
  }

  loadParcels(): void {
    this.agentService.getParcels(this.agentID).subscribe({
      next: (res) => (this.parcels = res),
      error: (err) => console.error('Parcel fetch error', err),
    });
  }

  loadDeliveryRoute(): void {
    this.http
      .get<DeliveryRouteItem[]>(
        `http://localhost:5225/api/route/smart-route/${this.agentID}`
      )
      .subscribe({
        next: (res) => {
          console.log('Optimized route:', res); 
          this.deliveryRoute = res;
        },
        error: (err) => console.error('Route error:', err),
      });
  }
   toggleTheme() {
    this.themeService.toggleTheme();
  }

  get isDarkMode(): boolean {
    return this.themeService.isDarkMode();
  }

  logout(): void {
    localStorage.clear();
    window.location.href = '/login';
  }
}
