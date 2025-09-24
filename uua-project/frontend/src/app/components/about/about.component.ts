/**
 * About Component - Comprehensive guide on how to use UUA
 * Explains features, usage instructions, and requirements
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.6s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class AboutComponent {
  
  constructor(private router: Router) {}

  /**
   * Navigate to workspace to start using the app
   */
  startUsingApp(): void {
    this.router.navigate(['/workspace']);
  }

  /**
   * Navigate back to home page
   */
  goHome(): void {
    this.router.navigate(['/']);
  }

  /**
   * Features list for the app
   */
  features = [
    {
      icon: '🤖',
      title: 'AI-Powered Simplification',
      description: 'Uses Google Gemini AI to transform complex text into clear, understandable explanations'
    },
    {
      icon: '🎯',
      title: 'Background Level Adaptation',
      description: 'Choose from Beginner, Intermediate, or Expert levels for personalized explanations'
    },
    {
      icon: '🌍',
      title: 'Multi-Language Support',
      description: 'Get explanations in English, Spanish, French, or Yoruba'
    },
    {
      icon: '📄',
      title: 'Document Processing',
      description: 'Paste text directly or upload documents (PDF, DOCX, TXT - coming soon)'
    },
    {
      icon: '⚡',
      title: 'Instant Results',
      description: 'Fast processing with real-time feedback and loading indicators'
    },
    {
      icon: '📋',
      title: 'Easy Sharing',
      description: 'Copy simplified explanations to clipboard with one click'
    }
  ];

  /**
   * Step-by-step usage guide
   */
  usageSteps = [
    {
      step: 1,
      title: 'Input Your Text',
      description: 'Paste complex text into the input area or use one of our sample texts to get started',
      details: [
        'Legal contracts and terms of service',
        'Medical reports and diagnoses',
        'Technical documentation and research papers',
        'Financial reports and statements',
        'Academic papers and scientific articles'
      ]
    },
    {
      step: 2,
      title: 'Select Your Background Level',
      description: 'Choose the explanation level that matches your knowledge',
      details: [
        'Beginner: Simple, everyday language with no jargon',
        'Intermediate: Some technical terms with clear explanations',
        'Expert: Technical language, concise and precise'
      ]
    },
    {
      step: 3,
      title: 'Choose Your Language',
      description: 'Select your preferred language for the explanation',
      details: [
        'English: Default language with full feature support',
        'Spanish: Complete translations for Spanish speakers',
        'French: Professional French translations',
        'Yoruba: Native language support for Yoruba speakers'
      ]
    },
    {
      step: 4,
      title: 'Get AI-Powered Results',
      description: 'Click "Simplify with AI" and receive your personalized explanation',
      details: [
        'Structured breakdown of complex concepts',
        'Key points highlighted for easy understanding',
        'Context and implications explained clearly',
        'Technical terms defined in simple language'
      ]
    }
  ];

  /**
   * Requirements and tips for best results
   */
  requirements = [
    {
      category: 'Text Requirements',
      items: [
        'Minimum 10 characters for meaningful analysis',
        'Maximum 5,000 characters per request',
        'Clear, readable text works best',
        'Avoid heavily corrupted or garbled text'
      ]
    },
    {
      category: 'Browser Requirements',
      items: [
        'Modern web browser (Chrome, Firefox, Safari, Edge)',
        'JavaScript enabled',
        'Internet connection for AI processing',
        'Clipboard access for copy functionality'
      ]
    },
    {
      category: 'Best Practices',
      items: [
        'Choose the right background level for your needs',
        'Use sample texts to understand the app capabilities',
        'Break down very long documents into sections',
        'Review results and adjust level if needed'
      ]
    }
  ];
}