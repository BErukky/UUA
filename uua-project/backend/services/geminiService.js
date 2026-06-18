/**
 * Gemini Service - Handles all Google Gemini API interactions
 * This service manages text simplification using Gemini Pro model
 */

/**
 * Simplifies text using Google Gemini API
 * @param {string} text - Original text to simplify
 * @param {string} level - User's background level (beginner/intermediate/expert)
 * @param {string} language - Target language code (en/es/fr/yo)
 * @returns {Promise<string>} - Simplified text
 */
async function simplifyText(text, level, language) {
  // TODO: Replace with actual Gemini API integration
  // For now, return mock data for development/testing
  
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here') {
    return await callGeminiAPI(text, level, language);
  } else {
    // Mock response for development
    return generateMockResponse(text, level, language);
  }
}

/**
 * Calls the actual Gemini API
 * @param {string} text - Original text
 * @param {string} level - Background level
 * @param {string} language - Target language
 * @returns {Promise<string>} - API response
 */
async function callGeminiAPI(text, level, language) {
  try {
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${process.env.GEMINI_API_KEY}`;
    
    const prompt = buildPrompt(text, level, language);
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          },
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          },
          {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          },
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          }
        ]
      })
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      console.error('Gemini API error response:', errorData);
      throw new Error(`Gemini API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }
    
    const data = await response.json();
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      console.error('Invalid Gemini API response structure:', data);
      throw new Error('Invalid response from Gemini API');
    }
    
    return data.candidates[0].content.parts[0].text;
    
  } catch (error) {
    console.error('Gemini API error:', error);
    
    // If API fails, fall back to mock response for demo purposes
    if (error.message.includes('API key') || error.message.includes('quota')) {
      console.log('Falling back to mock response due to API issues');
      return generateMockResponse(text, level, language);
    }
    
    throw new Error(`Failed to simplify text: ${error.message}`);
  }
}

/**
 * Builds the prompt for Gemini based on user preferences
 * @param {string} text - Original text
 * @param {string} level - Background level
 * @param {string} language - Target language
 * @returns {string} - Formatted prompt
 */
function buildPrompt(text, level, language) {
  const levelInstructions = {
    beginner: 'Explain this in very simple terms, as if talking to someone with no background knowledge. Use everyday language and avoid jargon.',
    intermediate: 'Explain this clearly with some technical terms, assuming basic familiarity with the topic.',
    expert: 'Provide a concise, technical explanation maintaining accuracy while improving clarity.'
  };

  const languageInstructions = {
    en: 'Respond in English.',
    es: 'Respond in Spanish.',
    fr: 'Respond in French.',
    yo: 'Respond in Yoruba.'
  };

  return `
    ${levelInstructions[level]}
    ${languageInstructions[language]}
    
    Please simplify and explain the following text:
    
    "${text}"
    
    Structure your response with:
    1. A brief summary
    2. Key points explained clearly
    3. Any important implications or takeaways
  `;
}

/**
 * Generates mock response for development/testing
 * @param {string} text - Original text
 * @param {string} level - Background level
 * @param {string} language - Target language
 * @returns {string} - Mock simplified text
 */
function generateMockResponse(text, level, language) {
  const mockResponses = {
    beginner: `**Simple Explanation:**\n\nThis document is about ${text.substring(0, 50)}...\n\n**Key Points:**\n• Main idea: [Simplified version]\n• What it means: [Easy explanation]\n• Why it matters: [Practical impact]\n\n**Bottom Line:**\nThis is important because it affects [relevant area] in a way that [simple outcome].`,
    
    intermediate: `**Overview:**\n\nThe document discusses ${text.substring(0, 50)}...\n\n**Key Components:**\n• Primary concept: [Detailed explanation]\n• Technical aspects: [Moderate complexity]\n• Implications: [Professional context]\n\n**Summary:**\nThis content addresses [topic] with [approach] leading to [outcome].`,
    
    expert: `**Executive Summary:**\n\nAnalysis of: ${text.substring(0, 50)}...\n\n**Critical Elements:**\n• Core framework: [Technical detail]\n• Implementation: [Professional insight]\n• Strategic impact: [Expert perspective]\n\n**Conclusion:**\nThe material presents [sophisticated analysis] with [expert implications].`
  };

  let response = mockResponses[level];
  
  // Add language indicator for non-English
  if (language !== 'en') {
    const langNames = { es: 'Spanish', fr: 'French', yo: 'Yoruba' };
    response = `[Mock ${langNames[language]} Translation]\n\n${response}`;
  }

  return response;
}

module.exports = {
  simplifyText
};