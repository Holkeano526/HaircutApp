
import { GoogleGenAI } from "@google/genai";
import { APP_CONFIG } from "../constants";

export const transformImage = async (
  base64Image: string,
  prompt: string
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  // Extract mime type and actual base64 data
  const match = base64Image.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) {
    throw new Error("Invalid image format");
  }
  const mimeType = match[1];
  const imageData = match[2];

  try {
    const response = await ai.models.generateContent({
      model: APP_CONFIG.MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              data: imageData,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    // Gemini 2.5 flash image returns candidates
    const candidate = response.candidates?.[0];
    if (!candidate || !candidate.content?.parts) {
      throw new Error("No output generated from AI model.");
    }

    const imagePart = candidate.content.parts.find((part) => part.inlineData);
    if (!imagePart || !imagePart.inlineData) {
      // Sometimes it might return text explanation if it fails to edit
      const textPart = candidate.content.parts.find((part) => part.text);
      throw new Error(textPart?.text || "Failed to generate edited image.");
    }

    return `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "An unexpected error occurred during transformation.");
  }
};
