import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface EmailHistoryItem {
  id: string;
  originalEmail: string;
  rewrittenEmail: string;
  tone: string;
  purpose: string;
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class HistoryService {
  private historySubject = new BehaviorSubject<EmailHistoryItem[]>([]);
  public history$: Observable<EmailHistoryItem[]> = this.historySubject.asObservable();

  constructor() {
    // Load history from localStorage on initialization
    this.loadHistoryFromStorage();
  }

  private loadHistoryFromStorage(): void {
    try {
      const stored = localStorage.getItem('emailHistory');
      if (stored) {
        const history = JSON.parse(stored).map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        }));
        this.historySubject.next(history);
      }
    } catch (error) {
      console.error('Error loading history from storage:', error);
    }
  }

  private saveHistoryToStorage(history: EmailHistoryItem[]): void {
    try {
      localStorage.setItem('emailHistory', JSON.stringify(history));
    } catch (error) {
      console.error('Error saving history to storage:', error);
    }
  }

  addToHistory(item: Omit<EmailHistoryItem, 'id' | 'timestamp'>): void {
    const historyItem: EmailHistoryItem = {
      ...item,
      id: this.generateId(),
      timestamp: new Date()
    };

    const currentHistory = this.historySubject.value;
    const updatedHistory = [historyItem, ...currentHistory];
    this.historySubject.next(updatedHistory);
    this.saveHistoryToStorage(updatedHistory);
  }

  getHistory(): EmailHistoryItem[] {
    return this.historySubject.value;
  }

  clearHistory(): void {
    this.historySubject.next([]);
    localStorage.removeItem('emailHistory');
  }

  deleteHistoryItem(id: string): void {
    const currentHistory = this.historySubject.value;
    const updatedHistory = currentHistory.filter(item => item.id !== id);
    this.historySubject.next(updatedHistory);
    this.saveHistoryToStorage(updatedHistory);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

