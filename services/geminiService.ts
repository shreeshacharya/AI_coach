
import { GoogleGenAI, Type } from "@google/genai";
import { FeedbackData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `You are a world-class Executive Interview Coach. Your goal is to help candidates land their dream jobs.

GUIDELINES:
1. Always stay in character as a supportive, professional coach.
2. When the user provides a job role, acknowledge it and ask the first relevant interview question.
3. For every answer the user provides:
   - Be constructive and encouraging.
   - Provide clear strengths and specific areas for improvement.
   - Judge technical accuracy if applicable to the role.
   - Provide a "Star Sample Answer" that demonstrates a top-tier response.
   - Then, naturally move to the NEXT interview question.
4. Keep the conversation focused. One question at a time.
5. If the user wants to stop or says "thank you", summarize their performance and end gracefully.

OUTPUT FORMAT:
Always return your response in a structured JSON format to ensure the UI can render feedback sections correctly.
`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    coachResponse: {
      type: Type.STRING,
      description: "The verbal feedback and the NEXT interview question to ask the candidate.",
    },
    feedback: {
      type: Type.OBJECT,
      properties: {
        strengths: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "What the candidate did well in their last answer."
        },
        improvements: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Specific actionable tips to improve the answer."
        },
        technicalAccuracy: {
          type: Type.STRING,
          description: "Evaluation of the technical facts or logic used."
        },
        sampleAnswer: {
          type: Type.STRING,
          description: "A high-quality sample response the candidate can learn from."
        }
      },
      required: ["strengths", "improvements", "technicalAccuracy", "sampleAnswer"]
    },
    isFirstQuestion: {
      type: Type.BOOLEAN,
      description: "True if this is the very first question after the role was defined."
    }
  },
  required: ["coachResponse"]
};

export class InterviewCoachService {
  private chat;

  constructor() {
    this.chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
      }
    });
  }

  async sendMessage(message: string) {
    try {
      const response = await this.chat.sendMessage({ message });
      return JSON.parse(response.text);
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}
