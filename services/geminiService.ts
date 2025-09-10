import { GoogleGenAI, Type, Content } from "@google/genai";
import { QuizQuestion, ChatMessage } from '../types';
import { MODULES } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you would handle this more gracefully.
  // For this environment, we assume API_KEY is set.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const quizSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        question: {
          type: Type.STRING,
          description: "The question text."
        },
        options: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          },
          description: "An array of 4 possible answers."
        },
        correctAnswer: {
          type: Type.INTEGER,
          description: "The 0-based index of the correct answer in the options array."
        }
      },
      required: ["question", "options", "correctAnswer"],
    }
};

export const generateQuiz = async (moduleContent: string): Promise<QuizQuestion[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Based on the following content about Generative and Geographic Engine Optimization, create a 5-question multiple-choice quiz. Each question should have 4 options. Ensure the questions test key concepts from the text. Content: ###\n${moduleContent}\n###`,
      config: {
        responseMimeType: "application/json",
        responseSchema: quizSchema,
        temperature: 0.5,
      }
    });

    const jsonString = response.text.trim();
    const quizData = JSON.parse(jsonString);
    
    if (Array.isArray(quizData)) {
      // Validate the structure
      return quizData.filter(q => 
        q.question && Array.isArray(q.options) && q.options.length === 4 && typeof q.correctAnswer === 'number'
      );
    }
    return [];

  } catch (error) {
    console.error("Error generating quiz:", error);
    throw new Error("Failed to generate quiz from API.");
  }
};


const knowledgeBaseSummary = MODULES.map(m => 
  `Module: ${m.title}\n` + m.lessons.map(l => `  - ${l.title}`).join('\n')
).join('\n\n');

export const getTutorResponse = async (prompt: string, history: ChatMessage[]): Promise<string> => {
    try {
        const chatHistory: Content[] = history.map(message => ({
            role: message.sender === 'ai' ? 'model' : 'user',
            parts: [{ text: message.text }],
        }));

        // Add the current user prompt to the history
        chatHistory.push({
            role: 'user',
            parts: [{ text: prompt }],
        });
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: chatHistory,
            config: {
                systemInstruction: `You are an expert AI Tutor specializing in Generative Engine Optimization (GEO) and Geographic Engine Optimization. Your knowledge base is 'The Definitive Guide to GEO'. You must answer the user's questions clearly and concisely, referencing concepts from the guide. Be helpful and encouraging. Do not go off-topic.
                
                Knowledge Base Summary:
                ${knowledgeBaseSummary}`,
                temperature: 0.7,
            },
        });
        
        return response.text;
    } catch (error) {
        console.error("Error getting tutor response:", error);
        throw new Error("Failed to get response from AI tutor.");
    }
};
