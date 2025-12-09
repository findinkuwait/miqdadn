import { GoogleGenAI, Chat } from "@google/genai";
import { CHAT_SYSTEM_INSTRUCTION } from '../constants';

let chatSession: Chat | null = null;

const apiKey = process.env.API_KEY || '';

export const initializeChat = (): Chat | null => {
  if (!apiKey) {
    console.error("Gemini API Key is missing.");
    return null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: CHAT_SYSTEM_INSTRUCTION,
      },
    });
    return chatSession;
  } catch (error) {
    console.error("Failed to initialize Gemini chat:", error);
    return null;
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    const initialized = initializeChat();
    if (!initialized) return "I'm sorry, I'm currently offline (API Key missing).";
  }

  try {
    const response = await chatSession!.sendMessage({ message });
    return response.text || "I didn't catch that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to my brain right now. Please try again later.";
  }
};
