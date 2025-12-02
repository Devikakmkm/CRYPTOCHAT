import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey });

export const askCryptoTutor = async (question: string): Promise<string> => {
  if (!apiKey) {
    return "Error: API Key is missing. Please check your environment configuration.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: `You are CryptoBot, an expert on secure communication and End-to-End Encryption (E2EE).
        
        Guidelines:
        - Explain how the CryptoChat app works (using AES-GCM for messages).
        - Focus on privacy, keys, and why E2EE is better than standard messaging.
        - Use analogies (e.g., comparing Encryption to a locked briefcase where only Alice and Bob have the key).
        - Keep answers concise and helpful for students.
        - Format output with Markdown.
        `,
      }
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error connecting to the knowledge base.";
  }
};