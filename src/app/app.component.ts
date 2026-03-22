import { RouterOutlet } from '@angular/router';
import { ChatComponent } from './components/chat/chat.component';
import { Component, ViewChild } from '@angular/core';
import { SidebarComponent } from './components/sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ChatComponent, SidebarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  @ViewChild(ChatComponent) chatComponent!: ChatComponent;

  handlePrompt(prompt: string) {
    this.chatComponent.sendPredefinedPrompt(prompt);
  }
}
