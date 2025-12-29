import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-supervisor-bot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './supervisor-bot.component.html',
  styleUrls: ['./supervisor-bot.component.scss']
})
export class SupervisorBotComponent implements OnInit {

  isOpen = false;
  isLoading = false;

  supervisorId = '';
  userMessage = '';

  chatHistory: { sender: string; message: string }[] = [
    {
      sender: 'Bot',
      message: 'Hi 👋 I am LiveEasy Supervisor Bot. How can I help you today?'
    }
  ];

  private apiUrl = 'http://localhost:5225/api/SupervisorBot';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    const stored = localStorage.getItem('supervisorData');
    if (stored) {
      const data = JSON.parse(stored);
      this.supervisorId = data.id || 'SUP1001';
    }
  }

  toggleChat(event?: Event) {
    event?.preventDefault();
    event?.stopPropagation();
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    if (!this.userMessage.trim()) return;


    this.chatHistory.push({
      sender: 'Supervisor',
      message: this.userMessage
    });

    this.isLoading = true;

    const body = { message: this.userMessage };
    this.userMessage = '';

    this.http
      .post<any>(`${this.apiUrl}/chat/${this.supervisorId}`, body)
      .subscribe({
        next: res => {
          this.chatHistory.push({
            sender: 'Bot',
            message: res.reply
          });
          this.isLoading = false;
        },
        error: err => {
          console.error('API Error:', err);
          this.chatHistory.push({
            sender: 'Supervisor',
            message: '⚠️ Unable to connect. Please try again later.'
          });
          this.isLoading = false;
        }
      });
  }
}
