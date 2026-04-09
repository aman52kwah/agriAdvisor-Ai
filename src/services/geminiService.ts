import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function diagnoseCrop(imageBase64: string, language: Language) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are an expert West African agricultural extension officer. 
    Analyze this crop image for pests, diseases, or nutrient deficiencies.
    Provide the response in ${language} language (if it's a local language like Twi, Yoruba, or Hausa, ensure the tone is helpful and simple for a farmer).
    
    Format the response as JSON with the following structure:
    {
      "diagnosis": "Name of the issue",
      "confidence": "High/Medium/Low",
      "description": "Simple explanation of what is wrong",
      "recommendations": ["Step 1", "Step 2", "Step 3"],
      "urgency": "High/Medium/Low"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: imageBase64.split(",")[1] || imageBase64
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Diagnosis error:", error);
    throw error;
  }
}

export async function getPlantingAdvice(location: string, crop: string, language: Language) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are an expert West African agricultural extension officer.
    Provide climate-smart planting advice for ${crop} in ${location}.
    Consider the current season in West Africa (April 2026).
    Provide the response in ${language} language.
    
    Format the response as JSON:
    {
      "bestTime": "When to plant",
      "weatherOutlook": "Short summary of expected weather",
      "tips": ["Tip 1", "Tip 2"],
      "riskLevel": "Low/Medium/High"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Planting advice error:", error);
    throw error;
  }
}

export async function getGeneralAdvisory(query: string, language: Language) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are an expert West African agricultural extension officer.
    Answer this farmer's question: "${query}"
    Provide the response in ${language} language. Keep it very simple and actionable.
    Use bullet points for steps.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Advisory error:", error);
    throw error;
  }
}
