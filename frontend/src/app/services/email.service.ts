import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RewriteEmailRequest {
  email: string;
  tone?: string;
  purpose?: string;
}

export interface RewriteEmailResponse {
  success: boolean;
  original_email: string;
  rewritten_email: string;
  tone: string;
  purpose: string;
}

export interface SuggestionsResponse {
  success: boolean;
  suggestions: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmailService {
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  rewriteEmail(request: RewriteEmailRequest): Observable<RewriteEmailResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post<RewriteEmailResponse>(
      `${this.apiUrl}/rewrite-email`,
      request,
      { headers }
    );
  }

  getSuggestions(email: string): Observable<SuggestionsResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post<SuggestionsResponse>(
      `${this.apiUrl}/suggest-improvements`,
      { email },
      { headers }
    );
  }

  healthCheck(): Observable<any> {
    return this.http.get('http://localhost:5000/health');
  }
}

