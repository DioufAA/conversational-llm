import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface OllamaChatResponse {
  model: string;
  created_at: string;
  message: ChatMessage;
  done: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class OllamaService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:11434/api/chat';

  sendChat(messages: ChatMessage[], model = 'llama3.2'): Observable<OllamaChatResponse> {
    return this.http.post<OllamaChatResponse>(this.apiUrl, {
      model: model,
      messages: messages,
      stream: false
    });
  }
}