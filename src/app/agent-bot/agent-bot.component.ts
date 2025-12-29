import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface ChatMessage {
  sender: 'Agent' | 'Bot';
  message: string;
}

@Component({
  selector: 'app-agent-bot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agent-bot.component.html',
  styleUrls: ['./agent-bot.component.scss']
})
export class AgentBotComponent {

  agentId: string = localStorage.getItem('agentID') || '';
  userMessage = '';
  chatHistory: ChatMessage[] = [];
  isLoading = false;
  isOpen = false;

  constructor(private http: HttpClient) {}

  toggleChat() {
    this.isOpen = !this.isOpen;

    // Welcome message only once
    if (this.isOpen && this.chatHistory.length === 0) {
      this.chatHistory.push({
        sender: 'Bot',
        message: 'Hi 👋 I am LiveEasy AI Agent Bot. How can I help you today?'
      });
    }
  }

  sendMessage() {
    if (!this.userMessage.trim()) return;

    const message = this.userMessage;
    this.chatHistory.push({ sender: 'Agent', message });
    this.userMessage = '';
    this.isLoading = true;

    this.http
      .post<any>(`http://localhost:5225/api/agentbot/chat/${this.agentId}`, { message })
      .subscribe({
        next: res => {
          this.chatHistory.push({ sender: 'Bot', message: res.reply });
          this.isLoading = false;
        },
        error: () => {
          this.chatHistory.push({
            sender: 'Bot',
            message: '⚠️ Sorry, I could not connect right now.'
          });
          this.isLoading = false;
        }
      });
  }
}
