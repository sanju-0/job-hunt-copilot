import { Component } from '@angular/core';
import { AiService } from '../../services/ai.service';
import { Message } from '../../models/message.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css'
})

export class ChatComponent {

  messages: Message[] = [];
  userInput: string = '';
  loading: boolean = false;

  constructor(private aiService: AiService) {}

  sendMessage() {
    if (!this.userInput.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: this.userInput
    };

    this.messages.push(userMessage);
    this.loading = true;

    const apiMessages = this.messages.map(m => ({
      role: m.role,
      content: m.content
    }));

    this.aiService.sendMessage(apiMessages).subscribe({
      next: (res: any) => {
        const reply = res.choices[0].message.content;

        this.messages.push({
          role: 'assistant',
          content: reply
        });

        this.loading = false;
      },
      error: () => {
        this.messages.push({
          role: 'assistant',
          content: '⚠️ Something went wrong. Try again.'
        });
        this.loading = false;
      }
    });

    this.userInput = '';
  }

  sendPredefinedPrompt(prompt: string) {
    this.userInput = prompt;
    this.sendMessage();
  }
}