import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, HelloResponse, Message, MessageRequest } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  helloData: HelloResponse | null = null;
  messages: Message[] = [];
  newMessageContent: string = '';
  loading: boolean = true;
  error: string | null = null;
  successMessage: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadHello();
    this.loadMessages();
  }

  loadHello(): void {
    this.apiService.getHello().subscribe({
      next: (data) => {
        this.helloData = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load hello message. Is the backend running?';
        console.error(err);
        this.loading = false;
      }
    });
  }

  loadMessages(): void {
    this.apiService.getMessages().subscribe({
      next: (data) => {
        this.messages = data;
      },
      error: (err) => {
        console.error('Failed to load messages', err);
      }
    });
  }

  addMessage(): void {
    if (!this.newMessageContent.trim()) {
      return;
    }

    const request: MessageRequest = {
      content: this.newMessageContent
    };

    this.apiService.createMessage(request).subscribe({
      next: (message) => {
        this.messages.push(message);
        this.newMessageContent = '';
        this.successMessage = 'Message added successfully!';
        setTimeout(() => {
          this.successMessage = null;
        }, 3000);
      },
      error: (err) => {
        this.error = 'Failed to add message';
        console.error(err);
      }
    });
  }
}
