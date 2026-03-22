import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})

export class SidebarComponent {

  @Output() selectPrompt = new EventEmitter<string>();

  options = [
    { label: 'Resume Review', prompt: 'Review my resume for software engineer role' },
    { label: 'Mock Interview', prompt: 'Take my mock interview for DSA' },
    { label: 'DSA Practice', prompt: 'Give me top DSA questions for product companies' },
    { label: 'Referral Message', prompt: 'Write a referral message for me' }
  ];

  select(option: any) {
    this.selectPrompt.emit(option.prompt);
  }
}