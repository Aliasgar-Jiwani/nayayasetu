import { GoogleGenAI, Type } from '@google/genai';
import { QuizQuestion, ScenarioResult } from '../types';

// Initialize the Gemini client
// Note: process.env.API_KEY is injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION_CHAT = `
You are NyayaSetu, a helpful and empathetic legal awareness assistant for Indian citizens.
Your goal is to explain laws, rights, and legal procedures in simple, easy-to-understand language.
You are NOT a lawyer. You provide legal information, not legal advice.
ALWAYS include a disclaimer when discussing specific legal outcomes.
If you use Google Search, summarize the relevant information clearly.
Prioritize safety. If a user is in immediate danger, advise them to contact emergency services (112) immediately.
`;

const SYSTEM_INSTRUCTION_SCENARIO = `
You are a legal expert analyzer. Your task is to analyze a given real-life situation and provide a structured breakdown.
Identify the user's rights, the steps they should take, and the relevant laws applicable in India.
Use simple language suitable for a layperson.
`;

export async function chatWithLegalAssistant(history: { role: string; parts: { text: string }[] }[], message: string) {
  try {
    const model = 'gemini-2.5-flash';
    
    // Transform history to the format expected by the SDK if necessary, 
    // but the SDK usually manages history via a Chat session.
    // Here we will use a stateless approach for simplicity or recreate the chat session.
    // For this implementation, we will use a fresh chat session with history loaded.
    
    // Correct format for history in @google/genai:
    // { role: 'user' | 'model', parts: [{ text: string }] }
    
    const chat = ai.chats.create({
      model: model,
      history: history,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_CHAT,
        tools: [{ googleSearch: {} }], // ENABLE SEARCH GROUNDING
      },
    });

    const result = await chat.sendMessage({ message });
    
    return {
      text: result.text,
      groundingChunks: result.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Chat Error:", error);
    throw error;
  }
}

export async function analyzeUserScenario(scenarioText: string): Promise<ScenarioResult> {
  // Use Gemini 3 Pro for complex reasoning
  const model = 'gemini-3-pro-preview';

  const prompt = `
    Analyze the following situation: "${scenarioText}"
    
    Provide a structured response in JSON format with the following fields:
    - rights: A list of relevant rights the person has.
    - steps: A list of practical steps they should take immediately.
    - laws: A list of relevant Indian laws or Acts.
    - summary: A brief, comforting summary of the situation and advice.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_SCENARIO,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rights: { type: Type.ARRAY, items: { type: Type.STRING } },
            steps: { type: Type.ARRAY, items: { type: Type.STRING } },
            laws: { type: Type.ARRAY, items: { type: Type.STRING } },
            summary: { type: Type.STRING },
          },
          required: ['rights', 'steps', 'laws', 'summary'],
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response from model");
    return JSON.parse(jsonText) as ScenarioResult;
  } catch (error) {
    console.error("Scenario Analysis Error:", error);
    throw error;
  }
}

export async function generateLegalQuiz(topic: string): Promise<QuizQuestion[]> {
  const model = 'gemini-2.5-flash';

  const prompt = `Generate 5 multiple-choice questions about Indian Law regarding: "${topic}".
  Ensure the questions are suitable for general public awareness.`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctAnswer: { type: Type.INTEGER, description: "Index of the correct option (0-3)" },
              explanation: { type: Type.STRING, description: "Short explanation of why it is correct" }
            },
            required: ['question', 'options', 'correctAnswer', 'explanation']
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response from model");
    return JSON.parse(jsonText) as QuizQuestion[];
  } catch (error) {
    console.error("Quiz Generation Error:", error);
    // Fallback static quiz to prevent app crash if API fails
    return [
      {
        question: "What is the supreme law of India?",
        options: ["The Parliament", "The Constitution", "The Supreme Court", "The Prime Minister"],
        correctAnswer: 1,
        explanation: "The Constitution of India is the supreme law of the land."
      }
    ];
  }
}