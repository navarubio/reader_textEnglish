import { GoogleGenAI, Type } from "@google/genai";
import { WordAnalysis } from '../types';

// Validate API key is available
const apiKey = import.meta.env.VITE_API_KEY;
if (!apiKey) {
  throw new Error('VITE_API_KEY is not defined in environment variables');
}

// Initialize Google AI with the API key from environment variables
const ai = new GoogleGenAI({ apiKey });

const model = 'gemini-2.5-flash';

export const analyzeWord = async (word: string, context: string): Promise<Omit<WordAnalysis, 'antonym'>> => {
  const prompt = `
    Analyze the English word "${word}" in the context of the sentence: "${context}".

    Return a JSON object with the following details:
    - "translation": The word's translation into Latin American Spanish.
    - "grammaticalCategory": The grammatical category (e.g., Noun, Verb, Adjective).
    - "usageRules": A brief explanation of grammatical rules for the word.
    - "contextualExplanation": The word's specific meaning within the provided context.
  `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      translation: { type: Type.STRING, description: 'Latin American Spanish translation.' },
      grammaticalCategory: { type: Type.STRING, description: 'Grammatical category (e.g., Noun, Verb).' },
      usageRules: { type: Type.STRING, description: 'Grammatical rules for the word.' },
      contextualExplanation: { type: Type.STRING, description: 'Explanation of the word in context.' },
    },
    required: ['translation', 'grammaticalCategory', 'usageRules', 'contextualExplanation'],
  };

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction: 'You are a linguistic assistant. Analyze an English word in context and provide a structured JSON response with its Spanish translation and grammatical details. Strictly adhere to the provided JSON schema.',
      responseMimeType: 'application/json',
      responseSchema,
    },
  });

  try {
    const jsonText = response.text.trim();
    // The antonym will be fetched separately.
    return JSON.parse(jsonText) as Omit<WordAnalysis, 'antonym'>;
  } catch (e) {
    console.error("Failed to parse Gemini JSON response:", response.text);
    throw new Error("Invalid JSON response from API.");
  }
};

export const getAntonym = async (word: string): Promise<string | null> => {
    const prompt = `What is a single, common English antonym for the word "${word}"? If a common antonym does not exist or is ambiguous, respond with "N/A".`;
    
    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            systemInstruction: 'You are a concise linguistic assistant. Provide only a single-word antonym or "N/A".',
        },
    });

    const antonym = response.text.trim();
    // Check for "N/A" or if the model returns the original word or an empty string
    if (antonym.toLowerCase() === 'n/a' || !antonym || antonym.toLowerCase() === word.toLowerCase()) {
        return null;
    }

    return antonym;
};


export const translateText = async (text: string): Promise<string> => {
    const prompt = `Translate the following English text to Latin American Spanish: "${text}"`;
    
    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            systemInstruction: 'You are an expert translator specializing in English to Latin American Spanish. Provide only the direct translation of the given text.',
        },
    });

    return response.text.trim();
};