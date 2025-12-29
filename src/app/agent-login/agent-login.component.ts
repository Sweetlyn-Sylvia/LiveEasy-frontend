import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AgentService } from '../agent.service';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-agent-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './agent-login.component.html',
  styleUrl:'./agent-login.component.scss'
})
export class AgentLoginComponent {
  agent = {
    AgentID: '',
    Password: ''
  };


  constructor(private agentService: AgentService, private router: Router) {}

  onLogin() {
    this.agentService.login(this.agent).subscribe({
      next: (res) => {
        alert('Login Successful');
         localStorage.setItem('agentID', res.agentID);


        localStorage.setItem('agentName', res.name);


        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Login Error:', err);
        alert('Invalid AgentID or Password');
      }
    });
  }
}
