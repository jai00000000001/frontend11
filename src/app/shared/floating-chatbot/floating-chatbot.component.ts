import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { ChatService } from '../../services/chat.service';

interface ChatMessage {
  sender: string;
  text: string;
  timestamp?: Date;
}

@Component({
  selector: 'app-floating-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './floating-chatbot.component.html',
  styleUrls: ['./floating-chatbot.component.css']
})
export class FloatingChatbotComponent implements OnInit, OnDestroy {
  isOpen = false;
  userInput = '';
  messages: ChatMessage[] = [];
  isTyping = false;
  private conversationId: string | null = null;

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    // Initialize conversation
    this.initializeConversation();
  }

  ngOnDestroy(): void {
    // Clean up if needed
  }

  toggleChat(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      // Focus on input when opening
      setTimeout(() => {
        const input = document.querySelector('.chat-input') as HTMLInputElement;
        if (input) input.focus();
      }, 100);
    }
  }

  sendMessage(): void {
    if (!this.userInput.trim() || this.isTyping) return;

    const userMessage = this.userInput.trim();
    this.userInput = '';

    // Add user message
    this.messages.push({
      sender: 'You',
      text: userMessage,
      timestamp: new Date()
    });

    this.isTyping = true;

    // Subscribe to the observable response
    this.chatService.sendMessage({
      message: userMessage,
      conversationId: this.conversationId || undefined
    }).subscribe({
      next: (response) => {
        // Add bot response
        this.messages.push({
          sender: 'Bot',
          text: response.reply,
          timestamp: new Date()
        });

        this.conversationId = response.conversationId;
        this.isTyping = false;
        this.scrollToBottom();
      },
      error: (error) => {
        console.error('Chat error:', error);
        this.messages.push({
          sender: 'Bot',
          text: 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date()
        });
        this.isTyping = false;
        this.scrollToBottom();
      }
    });
  }

  private initializeConversation(): void {
    // Add welcome message if no messages exist
    if (this.messages.length === 0) {
      this.messages.push({
        sender: 'Bot',
        text: 'Hello! I\'m TruYum Assistant. How can I help you today?',
        timestamp: new Date()
      });
    }
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const chatBody = document.querySelector('.chat-body');
      if (chatBody) {
        chatBody.scrollTop = chatBody.scrollHeight;
      }
    }, 100);
  }

  trackByIndex(index: number, item: any): number {
    return index;
  }
}
