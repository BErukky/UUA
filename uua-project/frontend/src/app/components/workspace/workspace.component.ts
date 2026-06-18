/**
 * Simplified Workspace Component - Clean UI without Material dependencies
 * Professional interface using pure CSS and Angular animations
 */

import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { UuaApiService } from '../../services/uua-api.service';

interface SimplificationResult {
  originalText: string;
  simplifiedText: string;
  level: string;
  language: string;
  timestamp: string;
}

@Component({
  selector: 'app-workspace',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Workspace Container -->
    <div class="workspace-container">
      
      <!-- Header -->
      <div class="workspace-header" @fadeIn>
        <h1 class="workspace-title">
          <span class="title-icon">🧠</span>
          Text Simplification Workspace
        </h1>
        <p class="workspace-subtitle">Comprehensive AI-powered document analysis and simplification</p>
      </div>

      <!-- Main Grid -->
      <div class="workspace-grid">
        
        <!-- Input Panel -->
        <div class="input-panel glass-card" @slideIn>
          <div class="panel-header">
            <h2><span class="header-icon">📝</span> Input Your Text</h2>
          </div>
          
          <div class="panel-content">
            <!-- File Upload -->
            <div class="upload-section">
              <button class="upload-btn secondary-btn" (click)="fileInput.click()">
                <span class="btn-icon">📁</span>
                Upload Document
              </button>
              <input #fileInput type="file" hidden (change)="onFileSelected($event)" accept=".txt,.pdf,.docx,.mp3,.wav,.m4a">
              <span class="upload-note">PDF, DOCX, TXT, MP3, WAV, M4A</span>
            </div>

            <div class="divider">
              <span class="divider-text">OR</span>
            </div>

            <!-- Text Input -->
            <div class="text-input-section">
              <label class="input-label">Paste your complex text here</label>
              <textarea 
                [(ngModel)]="inputText"
                placeholder="Legal documents, medical reports, technical papers..."
                rows="8"
                maxlength="5000"
                class="text-input">
              </textarea>
              <div class="input-hint">{{ inputText().length }}/5000 characters</div>
            </div>

            <!-- Sample Texts -->
            <div class="sample-section">
              <p class="sample-label">Try sample text:</p>
              <div class="sample-chips">
                <button (click)="loadSampleText('legal')" class="sample-chip">
                  <span class="chip-icon">⚖️</span>
                  Legal Contract
                </button>
                <button (click)="loadSampleText('medical')" class="sample-chip">
                  <span class="chip-icon">🏥</span>
                  Medical Report
                </button>
                <button (click)="loadSampleText('technical')" class="sample-chip">
                  <span class="chip-icon">💻</span>
                  Technical Doc
                </button>
              </div>
            </div>

            <!-- Settings -->
            <div class="settings-section">
              <h3 class="settings-title">
                <span class="settings-icon">⚙️</span>
                Simplification Settings
              </h3>
              
              <!-- Level Selection -->
              <div class="form-group">
                <label class="form-label">Your Background Level</label>
                <select [(ngModel)]="selectedLevel" class="form-select">
                  <option *ngFor="let level of levels" [value]="level.value">
                    {{ level.label }} - {{ level.description }}
                  </option>
                </select>
              </div>

              <!-- Language Selection -->
              <div class="form-group">
                <label class="form-label">Explanation Language</label>
                <select [(ngModel)]="selectedLanguage" class="form-select">
                  <option *ngFor="let lang of languages" [value]="lang.code">
                    {{ lang.flag }} {{ lang.name }}
                  </option>
                </select>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="action-buttons">
              <button 
                class="simplify-btn primary-btn"
                [disabled]="isLoading() || !inputText().trim()"
                (click)="simplifyText()">
                <span *ngIf="!isLoading()" class="btn-icon">✨</span>
                <span *ngIf="isLoading()" class="spinner"></span>
                {{ isLoading() ? 'Processing...' : 'Simplify with AI' }}
              </button>
              
              <button class="clear-btn secondary-btn" (click)="clearAll()">
                <span class="btn-icon">🗑️</span>
                Clear All
              </button>
            </div>
          </div>
        </div>

        <!-- Output Panel -->
        <div class="output-panel glass-card" @slideIn>
          <div class="panel-header">
            <h2><span class="header-icon">💡</span> Simplified Explanation</h2>
            <button *ngIf="result() && !isLoading()" 
                    class="copy-btn icon-btn" 
                    (click)="copyToClipboard()"
                    title="Copy to clipboard">
              <span class="btn-icon">📋</span>
            </button>
          </div>
          
          <div class="panel-content">
            <!-- Loading State -->
            <div *ngIf="isLoading()" class="loading-state" @fadeIn>
              <div class="loading-content">
                <div class="loading-spinner"></div>
                <h3>AI is analyzing your text...</h3>
                <p>This may take a few seconds</p>
              </div>
            </div>

            <!-- Error State -->
            <div *ngIf="error() && !isLoading()" class="error-state" @fadeIn>
              <div class="error-icon">⚠️</div>
              <h3>Oops! Something went wrong</h3>
              <p>{{ error() }}</p>
              <button class="retry-btn primary-btn" (click)="error.set(null)">
                <span class="btn-icon">🔄</span>
                Try Again
              </button>
            </div>

            <!-- Results -->
            <div *ngIf="result() && !isLoading() && !error()" class="result-content" @fadeIn>
              <div class="result-header">
                <div class="result-chips">
                  <span class="result-chip level-chip">
                    <span class="chip-icon">👤</span>
                    {{ result()?.level | titlecase }} Level
                  </span>
                  <span class="result-chip language-chip">
                    <span class="chip-flag">{{ getLanguageFlag(result()?.language || 'en') }}</span>
                    {{ getLanguageName(result()?.language || 'en') }}
                  </span>
                </div>
              </div>

              <div class="result-text" [innerHTML]="formatResultText(result()?.simplifiedText || '')"></div>

              <div class="result-footer">
                <span class="timestamp">
                  <span class="time-icon">🕒</span>
                  Generated {{ result()?.timestamp | date:'short' }}
                </span>
              </div>
            </div>

            <!-- Empty State -->
            <div *ngIf="!result() && !isLoading() && !error()" class="empty-state">
              <div class="empty-icon">📄</div>
              <h3>Your simplified explanation will appear here</h3>
              <p>Enter text and click "Simplify with AI" to get started</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './workspace.component.scss',
  animations: [
    trigger('slideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-30px)' }),
        animate('0.4s ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.5s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class WorkspaceComponent {
  
  // Form data signals
  inputText = signal('');
  selectedLevel = signal('beginner');
  selectedLanguage = signal('en');
  
  // UI state signals
  isLoading = signal(false);
  result = signal<SimplificationResult | null>(null);
  error = signal<string | null>(null);

  // Configuration options
  levels = [
    { value: 'beginner', label: 'Beginner', description: 'Simple, everyday language' },
    { value: 'intermediate', label: 'Intermediate', description: 'Some technical terms, clear explanations' },
    { value: 'expert', label: 'Expert', description: 'Technical language, concise and precise' }
  ];

  languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'yo', name: 'Yoruba', flag: '🇳🇬' }
  ];

  constructor(private uuaApi: UuaApiService) {}

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      
      // Validate file size (25MB limit)
      if (file.size > 25 * 1024 * 1024) {
        this.showError('File size must be less than 25MB');
        input.value = '';
        return;
      }

      this.isLoading.set(true);
      this.error.set(null);
      this.result.set(null);

      try {
        const response = await this.uuaApi.uploadFile(
          file,
          this.selectedLevel(),
          this.selectedLanguage()
        );

        // Convert file upload response to match SimplificationResult interface
        this.result.set({
          originalText: `File: ${response.data.fileName} (${response.data.extractedTextLength} characters)`,
          simplifiedText: response.data.simplifiedText,
          level: response.data.level,
          language: response.data.language,
          timestamp: response.data.timestamp
        });
        
      } catch (error: any) {
        console.error('File upload error:', error);
        this.showError(error.message || 'Failed to process file. Please try again.');
      } finally {
        this.isLoading.set(false);
        input.value = '';
      }
    }
  }

  async simplifyText(): Promise<void> {
    const text = this.inputText().trim();
    
    if (!text) {
      this.showError('Please enter some text to simplify');
      return;
    }

    if (text.length < 10) {
      this.showError('Please enter at least 10 characters for meaningful simplification');
      return;
    }

    this.isLoading.set(true);
    this.error.set(null);
    this.result.set(null);

    try {
      // TODO: Call Gemini API here once API key is available
      const response = await this.uuaApi.simplifyText(
        text,
        this.selectedLevel(),
        this.selectedLanguage()
      );

      this.result.set(response.data);
      
    } catch (error: any) {
      console.error('Simplification error:', error);
      this.showError(error.message || 'Failed to simplify text. Please try again.');
    } finally {
      this.isLoading.set(false);
    }
  }

  clearAll(): void {
    this.inputText.set('');
    this.result.set(null);
    this.error.set(null);
    this.selectedLevel.set('beginner');
    this.selectedLanguage.set('en');
  }

  async copyToClipboard(): Promise<void> {
    const text = this.result()?.simplifiedText;
    if (text) {
      try {
        await navigator.clipboard.writeText(text);
        // Simple success indication
        console.log('Text copied to clipboard');
      } catch (error) {
        this.showError('Failed to copy text to clipboard');
      }
    }
  }

  private showError(message: string): void {
    this.error.set(message);
  }

  loadSampleText(type: string): void {
    const samples = {
      legal: `This Agreement is entered into as of the date of last signature below (the "Effective Date") by and between Company ABC, a Delaware corporation ("Company"), and the individual or entity agreeing to these terms ("User"). The parties agree that User's access to and use of the Service is subject to the following Terms of Service ("Terms"). By accessing or using the Service, User acknowledges that User has read, understood, and agrees to be bound by these Terms.`,
      
      medical: `The patient presents with acute myocardial infarction with ST-elevation in leads II, III, and aVF, consistent with inferior wall STEMI. Cardiac enzymes show elevated troponin I levels at 15.2 ng/mL (normal <0.04). Echocardiogram reveals hypokinesis of the inferior wall with ejection fraction estimated at 45%. Patient was administered dual antiplatelet therapy and underwent emergent percutaneous coronary intervention.`,
      
      technical: `The implementation utilizes a microservices architecture with containerized applications deployed on Kubernetes clusters. The API gateway handles request routing and load balancing across multiple service instances. Data persistence is managed through a combination of PostgreSQL for transactional data and Redis for caching layer optimization. The system implements eventual consistency patterns for distributed data synchronization.`
    };

    this.inputText.set(samples[type as keyof typeof samples] || '');
  }

  getLanguageFlag(code: string): string {
    const lang = this.languages.find(l => l.code === code);
    return lang?.flag || '🇺🇸';
  }

  getLanguageName(code: string): string {
    const lang = this.languages.find(l => l.code === code);
    return lang?.name || 'English';
  }

  formatResultText(text: string): string {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, '<br>')
      .replace(/^(.*)$/, '<p>$1</p>');
  }
}