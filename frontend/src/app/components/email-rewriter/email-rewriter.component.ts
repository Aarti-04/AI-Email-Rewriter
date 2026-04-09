import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmailService } from '../../services/email.service';
import { HistoryService } from '../../services/history.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-email-rewriter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './email-rewriter.component.html',
  styleUrls: ['./email-rewriter.component.css'],
})
export class EmailRewriterComponent implements OnInit {
  originalEmail: string = '';
  rewrittenEmail: string = '';
  suggestions: string = '';
  tone: string = 'professional';
  purpose: string = 'lead_generation';
  purposeInput: string = '';
  isCustomPurpose: boolean = false;
  showPurposeDropdown: boolean = false;
  filteredPurposes: Array<{ value: string; label: string }> = [];
  isLoading: boolean = false;
  isLoadingSuggestions: boolean = false;
  error: string = '';
  showSuggestions: boolean = false;

  tones = [
    { value: 'professional', label: 'Professional' },
    { value: 'friendly', label: 'Friendly' },
    { value: 'persuasive', label: 'Persuasive' },
    { value: 'casual', label: 'Casual' },
  ];

  purposes = [
    { value: 'lead_generation', label: 'Lead Generation' },
    { value: 'follow_up', label: 'Follow Up' },
    { value: 'introduction', label: 'Introduction' },
    { value: 'proposal', label: 'Proposal' },
    { value: 'thank_you', label: 'Thank You' },
    { value: 'apology', label: 'Apology' },
    { value: 'reminder', label: 'Reminder' },
    { value: 'meeting_request', label: 'Meeting Request' },
    { value: 'networking', label: 'Networking' },
    { value: 'sales_pitch', label: 'Sales Pitch' },
  ];

  ngOnInit(): void {
    this.filteredPurposes = this.purposes;
    const selected = this.purposes.find((p) => p.value === this.purpose);
    this.purposeInput = selected ? selected.label : '';
  }

  constructor(
    private emailService: EmailService,
    private historyService: HistoryService,
    private toastService: ToastService
  ) {}

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.purpose-combobox')) {
      this.showPurposeDropdown = false;
    }
  }

  onPurposeInput(): void {
    const value = this.purposeInput;
    const valueLower = value.toLowerCase();

    if (value.trim() === '') {
      this.filteredPurposes = this.purposes;
      this.isCustomPurpose = false;
      this.purpose = 'lead_generation';
      this.showPurposeDropdown = false;
      return;
    }

    // Filter purposes based on input
    this.filteredPurposes = this.purposes.filter(
      (p) =>
        p.label.toLowerCase().includes(valueLower) ||
        p.value.toLowerCase().includes(valueLower)
    );

    // Check if input exactly matches any existing purpose (case-insensitive)
    const exactMatch = this.purposes.find(
      (p) =>
        p.value.toLowerCase() === valueLower ||
        p.label.toLowerCase() === valueLower
    );

    if (exactMatch) {
      this.isCustomPurpose = false;
      this.purpose = exactMatch.value;
      this.showPurposeDropdown = false;
    } else {
      this.isCustomPurpose = true;
      this.purpose = value; // Use custom value
      this.showPurposeDropdown = this.filteredPurposes.length > 0;
    }
  }

  selectPurpose(purposeValue: string): void {
    const selected = this.purposes.find((p) => p.value === purposeValue);
    if (selected) {
      this.purpose = selected.value;
      this.purposeInput = selected.label;
      this.isCustomPurpose = false;
      this.showPurposeDropdown = false;
    }
  }

  togglePurposeDropdown(): void {
    this.showPurposeDropdown = !this.showPurposeDropdown;
    if (this.showPurposeDropdown) {
      this.filteredPurposes = this.purposes;
    }
  }

  rewriteEmail(): void {
    if (!this.originalEmail.trim()) {
      this.error = 'Please enter an email to rewrite';
      return;
    }

    this.isLoading = true;
    this.error = '';
    this.rewrittenEmail = '';

    const purposeValue =
      this.isCustomPurpose && this.purposeInput
        ? this.purposeInput
        : this.purpose;

    this.emailService
      .rewriteEmail({
        email: this.originalEmail,
        tone: this.tone,
        purpose: purposeValue,
      })
      .subscribe({
        next: (response) => {
          this.rewrittenEmail = response.rewritten_email;
          this.isLoading = false;

          // Save to history
          this.historyService.addToHistory({
            originalEmail: response.original_email,
            rewrittenEmail: response.rewritten_email,
            tone: response.tone,
            purpose: purposeValue,
          });
        },
        error: (err) => {
          this.error =
            err.error?.error || 'Failed to rewrite email. Please try again.';
          this.isLoading = false;
        },
      });
  }

  getSuggestions(): void {
    if (!this.originalEmail.trim()) {
      this.error = 'Please enter an email to get suggestions';
      return;
    }

    this.isLoadingSuggestions = true;
    this.error = '';
    this.suggestions = '';

    this.emailService.getSuggestions(this.originalEmail).subscribe({
      next: (response) => {
        this.suggestions = response.suggestions;
        this.showSuggestions = true;
        this.isLoadingSuggestions = false;
      },
      error: (err) => {
        this.error =
          err.error?.error || 'Failed to get suggestions. Please try again.';
        this.isLoadingSuggestions = false;
      },
    });
  }

  copyToClipboard(text: string): void {
    console.log('Copying to clipboard:', text);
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

  clearAll(): void {
    this.originalEmail = '';
    this.rewrittenEmail = '';
    this.suggestions = '';
    this.error = '';
    this.showSuggestions = false;
    this.purpose = 'lead_generation';
    const selected = this.purposes.find((p) => p.value === this.purpose);
    this.purposeInput = selected ? selected.label : '';
    this.isCustomPurpose = false;
    this.showPurposeDropdown = false;
  }
}
