import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AgentService } from '../agent.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-agent-signup',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './agent-signup.component.html',
  styleUrls: ['./agent-signup.component.scss'],
})
export class AgentSignupComponent {
  agent = {
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: ''
  };

  constructor(private agentService: AgentService) {}

  onSubmit(signupForm: any) {
    this.agentService.signup(this.agent).subscribe({
      next: res => {
        alert(`Signup successful! Your AgentID: ${res.agentID}`);


        this.agent = {
          name: '',
          email: '',
          mobile: '',
          password: '',
          confirmPassword: ''
        };


        signupForm.resetForm();
      },
      error: err => {
      let message = "Signup failed. Please try again.";

      if (err.error && err.error.message) {
        message = err.error.message;
      }
      else if (typeof err.error === "string") {
        message = err.error;
      }

      alert(message);
    }
  });
}
}

