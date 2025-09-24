/**
 * Simplify Routes - Handles text simplification requests
 * Main endpoint: POST /api/simplify
 */

const express = require('express');
const router = express.Router();
const geminiService = require('../services/geminiService');

/**
 * POST /api/simplify
 * Simplifies text based on user's background level and language preference
 * 
 * Body parameters:
 * - text: string (required) - Text to simplify
 * - level: string (required) - 'beginner', 'intermediate', 'expert'
 * - language: string (optional) - 'en', 'es', 'fr', 'yo' (default: 'en')
 */
router.post('/simplify', async (req, res) => {
  try {
    const { text, level, language = 'en' } = req.body;

    // Input validation
    if (!text || !text.trim()) {
      return res.status(400).json({
        error: 'Text is required',
        message: 'Please provide text to simplify'
      });
    }

    if (!level || !['beginner', 'intermediate', 'expert'].includes(level)) {
      return res.status(400).json({
        error: 'Invalid level',
        message: 'Level must be: beginner, intermediate, or expert'
      });
    }

    // Call Gemini service to simplify text
    const simplifiedText = await geminiService.simplifyText(text, level, language);

    res.json({
      success: true,
      data: {
        originalText: text,
        simplifiedText,
        level,
        language,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Simplify route error:', error);
    
    // Determine appropriate status code
    let statusCode = 500;
    if (error.message.includes('API key')) {
      statusCode = 401;
    } else if (error.message.includes('quota') || error.message.includes('limit')) {
      statusCode = 429;
    }
    
    res.status(statusCode).json({
      error: 'Simplification failed',
      message: error.message || 'Unable to process your request',
      timestamp: new Date().toISOString()
    });
  }
});

/**
 * GET /api/languages
 * Returns supported languages for translation
 */
router.get('/languages', (req, res) => {
  const supportedLanguages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'yo', name: 'Yoruba', flag: '🇳🇬' }
  ];

  res.json({
    success: true,
    data: supportedLanguages
  });
});

module.exports = router;