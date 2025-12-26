
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private static instance: GeminiService;
  
  private constructor() {}

  public static getInstance(): GeminiService {
    if (!GeminiService.instance) {
      GeminiService.instance = new GeminiService();
    }
    return GeminiService.instance;
  }

  private getClient() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  /**
   * Generates or Edits an image using gemini-2.5-flash-image
   */
  async generateImage(prompt: string, sourceBase64?: string): Promise<string> {
    const ai = this.getClient();
    const contents: any = { parts: [] };

    if (sourceBase64) {
      contents.parts.push({
        inlineData: {
          data: sourceBase64,
          mimeType: 'image/png'
        }
      });
    }

    contents.parts.push({ text: prompt });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: contents,
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data returned from model");
  }

  /**
   * Generates a video using veo-3.1-fast-generate-preview
   */
  async generateVideo(
    prompt: string, 
    imagePromptBase64: string,
    onProgress: (msg: string) => void
  ): Promise<string> {
    const ai = this.getClient();
    
    try {
      onProgress("Initializing video generation operation...");
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        image: {
          imageBytes: imagePromptBase64,
          mimeType: 'image/png'
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      onProgress("Synthesizing motion vectors... This usually takes 1-2 minutes.");
      
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 8000));
        try {
          operation = await ai.operations.getVideosOperation({ operation: operation });
        } catch (e: any) {
          if (e.message?.includes("not found")) {
            throw new Error("KEY_RESET_REQUIRED");
          }
          throw e;
        }
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!downloadLink) throw new Error("Video generation failed: No download link provided.");

      const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
      if (!response.ok) throw new Error("Failed to download generated video.");
      
      const blob = await response.blob();
      return URL.createObjectURL(blob);
    } catch (error: any) {
      if (error.message?.includes("not found") || error.status === 404) {
        throw new Error("KEY_RESET_REQUIRED");
      }
      throw error;
    }
  }
}
