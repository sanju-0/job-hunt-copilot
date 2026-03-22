import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AiService {

  private apiUrl = 'https://openrouter.ai/api/v1/chat/completions';

  private apiKey = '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';

  constructor(private http: HttpClient) {}

  sendMessage(messages: any[]): Observable<any> {
    return this.http.post(
      this.apiUrl,
      {
        model: 'openai/gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are Job Hunt Copilot, an AI assistant helping software engineers crack top tech jobs.
            Give concise, structured, practical answers.
            Focus on resume, DSA, interviews, referrals.`
          },
          ...messages
        ]
      },
      {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:4200',  
          'X-Title': 'Job Hunt Copilot'              
        }
      }
    );
  }
}