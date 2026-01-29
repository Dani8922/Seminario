import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable, map } from "rxjs";

type DeepSeekRole = 'user' | 'assistant' | 'system';

interface DeepSeekMessage {
  role: DeepSeekRole;
  content: string;
}

interface DeepSeekResponse {
  choices?: Array<{
    message?: {
      content?: string;
    }
  }>;
  error?: {
    message?: string;
  };
}

@Injectable({ providedIn: 'root' })
export class DeepSeekService {
  private model = 'deepseek/deepseek-chat';
  private apiKey = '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';
  private endpoint = `https://openrouter.ai/api/v1/chat/completions`;

  constructor(private http: HttpClient) {}

  generateReply(conversation: DeepSeekMessage[]): Observable<string> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.apiKey}`,
      'HTTP-Referer': 'http://localhost:4200',
      'X-Title': 'Angular App'
    });

    const body = {
      model: this.model,
      messages: conversation,
      temperature: 0.7,
      max_tokens: 2000
    };

    return this.http.post<DeepSeekResponse>(this.endpoint, body, { headers }).pipe(
      map((res) => res?.choices?.[0]?.message?.content?.trim() || '...')
    );
  }

  sendMessage(message: string): Observable<string> {
    const conversation: DeepSeekMessage[] = [
      { role: 'user', content: message }
    ];
    
    return this.generateReply(conversation);
  }
}