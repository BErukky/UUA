/**
 * Header Component - Top navigation with logo, theme toggle, and menu
 * Material Design app bar with smooth animations
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header-toolbar glass-card">
      <div class="header-content">
        <!-- Logo and Title -->
        <div class="logo-section" (click)="navigateHome()">
          <div class="logo-icon">
            <span class="icon">🧠</span>
          </div>
          <span class="app-title gradient-text">UUA</span>
          <span class="app-subtitle">Universal Understanding Assistant</span>
        </div>

        <!-- Actions -->
        <div class="header-actions">
          <!-- Dark Mode Toggle -->
          <div class="theme-toggle">
            <span class="toggle-icon">☀️</span>
            <button 
              class="toggle-btn"
              [class.active]="themeService.isDarkMode()"
              (click)="themeService.toggleTheme()">
              <span class="toggle-slider"></span>
            </button>
            <span class="toggle-icon">🌙</span>
          </div>

          <!-- About Button -->
          <button class="about-btn" (click)="navigateToAbout()">
            <span class="btn-icon">ℹ️</span>
            About
          </button>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header-toolbar {
      position: sticky;
      top: 0;
      z-index: 1000;
      border-radius: 0;
      border-bottom: 1px solid rgba(0, 0, 0, 0.1);
      backdrop-filter: blur(20px);
      padding: 1rem 0;
      min-height: 64px;
      display: flex;
      align-items: center;
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 16px;
    }

    .logo-section {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      transition: transform 0.2s ease;
    }

    .logo-section:hover {
      transform: scale(1.02);
    }

    .logo-icon {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #3b82f6, #8b5cf6);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      
      .icon {
        font-size: 1.5rem;
      }
    }

    .app-title {
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: -0.5px;
    }

    .app-subtitle {
      font-size: 0.875rem;
      color: rgba(0, 0, 0, 0.6);
      font-weight: 500;
    }

    .dark-theme .app-subtitle {
      color: rgba(255, 255, 255, 0.7);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .theme-toggle {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 20px;
      background: rgba(0, 0, 0, 0.05);
      transition: background 0.3s ease;
    }

    .dark-theme .theme-toggle {
      background: rgba(255, 255, 255, 0.1);
    }

    .toggle-btn {
      width: 40px;
      height: 20px;
      background: #ccc;
      border: none;
      border-radius: 20px;
      position: relative;
      cursor: pointer;
      transition: background 0.3s ease;
    }

    .toggle-btn.active {
      background: var(--primary-color);
    }

    .toggle-slider {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 16px;
      height: 16px;
      background: white;
      border-radius: 50%;
      transition: transform 0.3s ease;
    }

    .toggle-btn.active .toggle-slider {
      transform: translateX(20px);
    }

    .toggle-icon {
      font-size: 1rem;
    }

    .about-btn {
      border-radius: 20px;
      background: none;
      border: 1px solid rgba(0, 0, 0, 0.2);
      padding: 8px 16px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 4px;
      transition: all 0.3s ease;
      color: rgba(0, 0, 0, 0.7);
    }

    .about-btn:hover {
      background: rgba(0, 0, 0, 0.05);
      transform: translateY(-1px);
    }

    .dark-theme .about-btn {
      border-color: rgba(255, 255, 255, 0.2);
      color: rgba(255, 255, 255, 0.7);
    }

    .dark-theme .about-btn:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .btn-icon {
      font-size: 0.875rem;
    }

    @media (max-width: 768px) {
      .app-subtitle {
        display: none;
      }
      
      .header-content {
        padding: 0 8px;
      }
      
      .about-btn span {
        display: none;
      }
    }
  `]
})
export class HeaderComponent {
  constructor(
    public themeService: ThemeService,
    private router: Router
  ) {}

  navigateHome(): void {
    this.router.navigate(['/']);
  }

  navigateToAbout(): void {
    this.router.navigate(['/about']);
  }
}