/**
 * Landing Component - Welcome page with hero section and CTA
 * Material Design with smooth animations
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss',
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.6s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('staggerCards', [
      transition(':enter', [
        query('.feature-card', [
          style({ opacity: 0, transform: 'translateY(30px)' }),
          stagger(100, animate('0.5s ease-out', style({ opacity: 1, transform: 'translateY(0)' })))
        ], { optional: true })
      ])
    ])
  ]
})
export class LandingComponent {
  
  constructor(private router: Router) {}

  /**
   * Navigate to the main workspace where users can input text
   */
  startSimplifying(): void {
    this.router.navigate(['/workspace']);
  }

  /**
   * Get emoji icon for step
   */
  getStepIcon(iconName: string): string {
    const icons: { [key: string]: string } = {
      'description': '📝',
      'tune': '⚙️',
      'lightbulb': '💡'
    };
    return icons[iconName] || '✨';
  }

  /**
   * Sample use cases to show users what UUA can do
   */
  useCases = [
    {
      icon: '⚖️',
      title: 'Legal Documents',
      description: 'Simplify contracts, terms of service, and legal jargon'
    },
    {
      icon: '🏥',
      title: 'Medical Reports',
      description: 'Understand medical terminology and test results'
    },
    {
      icon: '🔬',
      title: 'Technical Papers',
      description: 'Break down research papers and technical documentation'
    },
    {
      icon: '📊',
      title: 'Financial Reports',
      description: 'Decode financial statements and investment documents'
    }
  ];

  /**
   * How it works steps
   */
  steps = [
    {
      title: 'Paste Your Text',
      description: 'Upload or paste any complex document you want to understand',
      icon: 'description'
    },
    {
      title: 'Choose Your Level',
      description: 'Select beginner, intermediate, or expert based on your background',
      icon: 'tune'
    },
    {
      title: 'Get Clear Explanation',
      description: 'Receive a simplified, structured explanation in your preferred language',
      icon: 'lightbulb'
    }
  ];

  /**
   * Supported languages for demonstration
   */
  languages = [
    { name: 'English', flag: '🇺🇸' },
    { name: 'Spanish', flag: '🇪🇸' },
    { name: 'French', flag: '🇫🇷' },
    { name: 'Yoruba', flag: '🇳🇬' }
  ];
}