import { SupervisorThemeService } from './../services/supervisor-theme.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SupervisorService } from '../supervisor.service';


@Component({
  selector: 'app-supervisor-parcel-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './supervisor-parcel-details.component.html',
  styleUrl:'./supervisor-parcel-details.component.scss',
})
export class SupervisorParcelDetailsComponent implements OnInit {
  parcel: any = {};

  constructor(private route: ActivatedRoute, private supervisorService: SupervisorService,private supervisorTheme: SupervisorThemeService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.supervisorService.getParcelById(id).subscribe({
        next: (data) => (this.parcel = data),
        error: (err) => console.error('Error loading parcel:', err),
      });
    }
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
