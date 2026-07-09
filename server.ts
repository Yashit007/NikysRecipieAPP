/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
app.use(express.json());

// Lazy-loaded Gemini AI client
let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error('GEMINI_API_KEY environment variable is not configured. Please add your key in the secrets/environment configuration.');
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiInstance;
}

// AI SUGGEST TITLE ENDPOINT
app.post('/api/gemini/suggest-title', async (req, res) => {
  try {
    const { ingredients, category, description } = req.body;
    const ai = getGeminiClient();

    const prompt = `
      You are a cute, cozy, grandma-like culinary editor.
      Suggest 5 beautiful, vintage, aesthetic, or cozy recipe titles.
      Based on:
      - Ingredients: ${ingredients ? ingredients.join(', ') : 'any'}
      - Category: ${category || 'any'}
      - Description/Notes: ${description || 'none'}

      Provide your response as a JSON array of exactly 5 strings (the titles).
      Do not include markdown or formatting, just the raw JSON array.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('Empty response from AI model');
    }
    res.json(JSON.parse(text));
  } catch (error: any) {
    console.error('Error in suggest-title:', error);
    res.status(500).json({ error: error.message || 'Failed to suggest titles' });
  }
});

// AI IMPROVE INSTRUCTIONS ENDPOINT
app.post('/api/gemini/improve-instructions', async (req, res) => {
  try {
    const { instructions } = req.body;
    if (!instructions || (Array.isArray(instructions) && instructions.length === 0)) {
      return res.status(400).json({ error: 'Instructions are required' });
    }
    const ai = getGeminiClient();

    const instrStr = Array.isArray(instructions) ? instructions.join('\n') : instructions;

    const prompt = `
      You are an elegant, warm heirloom culinary editor.
      Re-write and improve the following cooking instructions to make them sound cozy, clear, comforting, and beautifully descriptive—like they were handwritten in a well-loved kitchen journal. Maintain complete accuracy of steps but polish the phrasing.

      Original instructions:
      ${instrStr}

      Provide your response as a JSON object with:
      - "instructions": an array of strings (the beautifully rewritten sequential steps)
      - "cookTimeSuggestion": a cozy suggested cook time if discernible (e.g., "45 minutes", or null if not clear)
      - "servingsSuggestion": a cozy suggested servings if discernible (e.g., "4 warm bowls", or null)

      Do not include markdown formatting outside of JSON.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('Empty response from AI model');
    }
    res.json(JSON.parse(text));
  } catch (error: any) {
    console.error('Error in improve-instructions:', error);
    res.status(500).json({ error: error.message || 'Failed to improve instructions' });
  }
});

// AI SUGGEST COMPLETE DETAILS ENDPOINT
app.post('/api/gemini/suggest-details', async (req, res) => {
  try {
    const { title, category } = req.body;
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    const ai = getGeminiClient();

    const prompt = `
      You are a warm, vintage-loving cookbook author.
      Create a fully detailed, cozy recipe based on the title: "${title}"${category ? ` in the category "${category}"` : ''}.
      
      Generate details including a beautiful description, standard vintage ingredients, instructions, tags, typical servings, and typical cooking time.

      Provide your response as a JSON object matching this exact structure:
      {
        "description": "A comforting story-like description of the recipe (2-3 sentences, very warm and cozy)",
        "ingredients": ["string containing amount and ingredient", "another ingredient..."],
        "instructions": ["Step 1 text...", "Step 2 text..."],
        "tags": ["tag1", "tag2", "tag3"],
        "cookTime": "e.g. 45 mins",
        "servings": "e.g. 4 servings",
        "suggestedCategory": "A cozy category name (e.g. 'Sweet Treats', 'Sunday Soups', 'Baking Room')"
      }

      Return only valid JSON. Do not wrap in markdown quotes.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('Empty response from AI model');
    }
    res.json(JSON.parse(text));
  } catch (error: any) {
    console.error('Error in suggest-details:', error);
    res.status(500).json({ error: error.message || 'Failed to suggest details' });
  }
});

// AI INGREDIENT SUBSTITUTION ENDPOINT
app.post('/api/gemini/substitutions', async (req, res) => {
  try {
    const { missingIngredient, recipeTitle, availablePantry } = req.body;
    if (!missingIngredient) {
      return res.status(400).json({ error: 'Missing ingredient parameter is required' });
    }
    const ai = getGeminiClient();

    const prompt = `
      The user is making the recipe "${recipeTitle || 'a cozy dish'}" but is missing the ingredient: "${missingIngredient}".
      The user currently has these items in their kitchen pantry: ${availablePantry && availablePantry.length > 0 ? availablePantry.join(', ') : 'no items recorded yet'}.

      Provide 3 culinary-accurate, intelligent, and context-aware substitution suggestions.
      If any of the user's pantry items can work as a substitute, prioritize highlighting them as the main solution!
      Keep the tone encouraging, warm, and friendly.

      Provide your response as a JSON array of exactly 3 objects. Each object must have:
      - "substitute": "Name of the substitute (e.g., Maple Syrup, Apple Sauce, Plain Yogurt)"
      - "ratio": "A clear, vintage recipe-friendly ratio (e.g., 1:1 substitute, or use 1/2 cup for every cup of butter)"
      - "whyItWorks": "A cozy, short, culinary explanation of why this works (e.g., 'Since you have maple syrup in your pantry, it makes an excellent direct replacement for honey, providing the same luscious sweetness and liquid density.')"

      Return only valid JSON. Do not wrap in markdown quotes.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('Empty response from AI model');
    }
    res.json(JSON.parse(text));
  } catch (error: any) {
    console.error('Error in substitutions:', error);
    res.status(500).json({ error: error.message || 'Failed to find substitutions' });
  }
});

// Serve frontend
async function start() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(process.cwd(), 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(process.cwd(), 'dist/index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cozy Server running at http://0.0.0.0:${PORT}`);
  });
}

start();
