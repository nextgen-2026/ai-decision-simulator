
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, AIResponse } from "../types";

export const generateRoadmap = async (profile: UserProfile): Promise<AIResponse> => {
  // Always use this pattern for initialization and obtain the API key directly from environment variables.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

  const prompt = `Analyze the following profile:
  Name: ${profile.name}
  Level: ${profile.type} (${profile.level})
  Goal: ${profile.goal}
  Skills/Interests: ${profile.skills}

  Output a structured JSON response containing:
  1. A short, powerful motivational quote using their name.
  2. A step-by-step 'Personalized Roadmap' (with specific actionable items).
  3. For every step, provide 2-3 real, clickable reference links (e.g., Coursera, YouTube, Official documentation) relevant to that specific goal.
  4. A 'Weekly Schedule' table optimized for their goal.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          quote: { type: Type.STRING },
          roadmap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                step: { type: Type.STRING },
                items: { type: Type.ARRAY, items: { type: Type.STRING } },
                resources: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      url: { type: Type.STRING }
                    },
                    required: ["title", "url"]
                  }
                }
              },
              required: ["step", "items", "resources"]
            }
          },
          schedule: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.STRING },
                tasks: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["day", "tasks"]
            }
          }
        },
        required: ["quote", "roadmap", "schedule"]
      }
    }
  });

  // Directly access the text property as per the response guidelines.
  const jsonStr = response.text;
  if (!jsonStr) throw new Error("Empty response from AI");
  return JSON.parse(jsonStr) as AIResponse;
};
