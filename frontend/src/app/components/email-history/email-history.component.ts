import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  HistoryService,
  EmailHistoryItem,
} from '../../services/history.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-email-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './email-history.component.html',
  styleUrls: ['./email-history.component.css'],
})
export class EmailHistoryComponent implements OnInit {
  history: EmailHistoryItem[] = [];
  expandedItems: Set<string> = new Set();

  constructor(
    private historyService: HistoryService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.historyService.history$.subscribe((history) => {
      this.history = history;
    });
  }

  toggleExpand(id: string): void {
    if (this.expandedItems.has(id)) {
      this.expandedItems.delete(id);
    } else {
      this.expandedItems.add(id);
    }
  }

  isExpanded(id: string): boolean {
    return this.expandedItems.has(id);
  }

  copyToClipboard(text: string): void {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        this.toastService.success('Copied to clipboard!');
      })
      .catch((err) => {
        console.error('Failed to copy:', err);
        this.toastService.error('Failed to copy to clipboard');
      });
  }

  deleteItem(id: string): void {
    if (confirm('Are you sure you want to delete this item from history?')) {
      this.historyService.deleteHistoryItem(id);
    }
  }

  clearAll(): void {
    if (
      confirm(
        'Are you sure you want to clear all history? This action cannot be undone.'
      )
    ) {
      this.historyService.clearHistory();
      this.expandedItems.clear();
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleString();
  }

  getToneLabel(tone: string): string {
    const toneMap: { [key: string]: string } = {
      professional: 'Professional',
      friendly: 'Friendly',
      persuasive: 'Persuasive',
      casual: 'Casual',
    };
    return toneMap[tone] || tone;
  }

  getPurposeLabel(purpose: string): string {
    const purposeMap: { [key: string]: string } = {
      lead_generation: 'Lead Generation',
      follow_up: 'Follow Up',
      introduction: 'Introduction',
      proposal: 'Proposal',
    };
    return purposeMap[purpose] || purpose;
  }
}
