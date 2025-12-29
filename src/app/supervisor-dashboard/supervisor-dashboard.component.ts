import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SupervisorService } from '../supervisor.service';
import { FormsModule } from '@angular/forms';
import { SupervisorThemeService } from '../services/supervisor-theme.service';
import { SupervisorBotComponent } from '../supervisor-bot/supervisor-bot.component';

@Component({
  selector: 'app-supervisor-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, SupervisorBotComponent],
  templateUrl: './supervisor-dashboard.component.html',
  styleUrls: ['./supervisor-dashboard.component.scss']
})
export class SupervisorDashboardComponent implements OnInit {

  supervisorName = '';
  summary: any = {};

  notifications: any[] = [];
  agents: any[] = [];
pendingLeaveCount: number = 0;


  showReminderBox = false;
  selectedParcelID: string = '';
  selectedAgentID: string = '';


  showAssignBox = false;

  constructor(private supervisorService: SupervisorService,private supervisorTheme: SupervisorThemeService) {}

  ngOnInit() {
    const stored = localStorage.getItem('supervisorData');
    if (stored) {
      const data = JSON.parse(stored);
      this.supervisorName = data.name || 'Supervisor';
    }

    this.loadSummary();
    this.loadNotifications();
    this.loadPendingLeaveCount();
  }

  loadSummary() {
    this.supervisorService.getDashboardSummary().subscribe({
      next: (data) => { this.summary = data; },
      error: (err) => { console.error(err); }
    });
  }

  loadPendingLeaveCount() {
  this.supervisorService.getPendingLeaveCount().subscribe({
    next: (count) => {
      this.pendingLeaveCount = count;
    },
    error: (err) => {
      console.error('Error loading leave count', err);
    }
  });
}

  loadNotifications() {
    this.supervisorService.getNotifications().subscribe({
      next: (data) => {
        this.notifications = data;
      },
      error: (err) => {
        console.error("Error loading notifications", err);
      }
    });
  }


  openReminder(parcelID: string) {
    this.selectedParcelID = parcelID;

    this.supervisorService.getAgents().subscribe({
      next: (data) => {
        this.agents = data;
        this.showReminderBox = true;
      },
      error: (err) => console.error(err)
    });
  }

  sendReminder() {
    if (!this.selectedAgentID) {
      alert("Please select an agent");
      return;
    }

    const payload = {
      parcelID: this.selectedParcelID,
      agentID: this.selectedAgentID
    };

    this.supervisorService.sendReminder(payload).subscribe({
      next: () => {
        alert("Reminder sent successfully!");
        this.closeReminder();
      },
      error: (err) => {
        console.error(err);
        alert("Error sending reminder");
      }
    });
  }

  closeReminder() {
    this.showReminderBox = false;
    this.selectedAgentID = '';
  }


  openAssignBox(parcelID: string) {
  this.selectedParcelID = parcelID;

  this.supervisorService.getAgents().subscribe({
    next: (data) => {
      this.agents = data;
      this.showAssignBox = true;
    },
    error: (err) => console.error(err)
  });
}

sendAssign() {
  if (!this.selectedAgentID) {
    alert("Please select an agent");
    return;
  }

  const payload = {
    parcelID: this.selectedParcelID,
    agentID: this.selectedAgentID
  };

  this.supervisorService.assignAgent(payload).subscribe({
    next: () => {
      alert("Agent assigned successfully!");
      this.closeAssignBox();
      this.loadNotifications();
    },
    error: (err) => {
      console.error(err);
      alert("Error assigning agent");
    }
  });
}

closeAssignBox() {
  this.showAssignBox = false;
  this.selectedAgentID = '';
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
