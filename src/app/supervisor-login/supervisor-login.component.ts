import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SupervisorService } from '../supervisor.service';

@Component({
  selector: 'app-supervisor-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './supervisor-login.component.html',
  styleUrl:'./supervisor-login.component.scss',
})
export class SupervisorLoginComponent {
  supervisor = {
    SupervisorID: '',
    Password: ''
  };

  constructor(private supervisorService: SupervisorService, private router: Router) {}

  onLogin() {
    this.supervisorService.login(this.supervisor).subscribe({
      next: (res) => {
        alert('Login Successful!');

        localStorage.setItem('supervisorData', JSON.stringify(res));
        localStorage.setItem('supervisorID', res.SupervisorID);
      

        this.router.navigate(['/supervisor-dashboard']);
      },
      error: (err) => {
        console.error(err);
        alert('Invalid Supervisor ID or Password');
      }
    });
  }
}
