/**
 * UUA API Service - Handles all backend communication
 * Manages HTTP requests to the Node.js backend for text simplification
 */

import { Injectable } from '@angular/core';

// API Response interfaces
interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
  message?: string;
}

interface SimplificationData {
  originalText: string;
  simplifiedText: string;
  level: string;
  language: string;
  timestamp: string;
}

interface FileUploadData {
  fileName: string;
  fileType: string;
  fileSize: number;
  extractedTextLength: number;
  chunksProcessed: number;
  level: string;
  language: string;
  simplifiedText: string;
  timestamp: string;
}

interface Language {
  code: string;
  name: string;
  flag: string;
}

@Injectable({
  providedIn: 'root'
})
export class UuaApiService {
  
  private readonly baseUrl = 'http://localhost:3001/api';

  constructor() {}

  /**
   * Simplifies text using the backend Gemini API integration
   * @param text - Text to simplify
   * @param level - User's background level (beginner/intermediate/expert)
   * @param language - Target language code (en/es/fr/yo)
   * @returns Promise with simplified text data
   */
  async simplifyText(text: string, level: string, language: string): Promise<ApiResponse<SimplificationData>> {
    try {
      const response = await fetch(`${this.baseUrl}/simplify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          level,
          language
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || 'Failed to simplify text');
      }

      return data;

    } catch (error: any) {
      console.error('API Error:', error);
      
      // Handle network errors
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Unable to connect to server. Please make sure the backend is running on port 3001.');
      }
      
      // Handle specific API errors
      if (error.message.includes('401')) {
        throw new Error('API key is invalid or missing. Please check your Gemini API configuration.');
      }
      
      if (error.message.includes('429')) {
        throw new Error('API quota exceeded. Please try again later or check your Gemini API limits.');
      }
      
      if (error.message.includes('400')) {
        throw new Error('Invalid request. Please check your input text and try again.');
      }
      
      throw error;
    }
  }

  /**
   * Gets list of supported languages from backend
   * @returns Promise with supported languages
   */
  async getSupportedLanguages(): Promise<ApiResponse<Language[]>> {
    try {
      const response = await fetch(`${this.baseUrl}/languages`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch languages');
      }

      return data;

    } catch (error: any) {
      console.error('API Error:', error);
      
      // Return fallback languages if API fails
      return {
        success: true,
        data: [
          { code: 'en', name: 'English', flag: '🇺🇸' },
          { code: 'es', name: 'Spanish', flag: '🇪🇸' },
          { code: 'fr', name: 'French', flag: '🇫🇷' },
          { code: 'yo', name: 'Yoruba', flag: '🇳🇬' }
        ]
      };
    }
  }

  /**
   * Upload and process file
   * @param file - File to upload
   * @param level - User's background level
   * @param language - Target language code
   * @returns Promise with processed file data
   */
  async uploadFile(file: File, level: string, language: string): Promise<ApiResponse<FileUploadData>> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('level', level);
      formData.append('language', language);

      const response = await fetch(`${this.baseUrl}/upload`, {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || 'Failed to process file');
      }

      return data;

    } catch (error: any) {
      console.error('File Upload Error:', error);
      
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Unable to connect to server. Please make sure the backend is running.');
      }
      
      throw error;
    }
  }

  /**
   * Health check to verify backend connectivity
   * @returns Promise with health status
   */
  async healthCheck(): Promise<{ status: string; message: string }> {
    try {
      const response = await fetch(`http://localhost:3001/health`);
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error('Backend server is not responding');
    }
  }
}