import { GoogleGenAI, Type, Modality } from "@google/genai";
import { StudentProfile, AdaptationResult, NeuroProfile } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * Helper function to retry async operations with exponential backoff.
 * Useful for handling temporary service overloads (503) or rate limits (429).
 */
const callWithRetry = async <T>(fn: () => Promise<T>, retries = 3, delay = 2000): Promise<T> => {
  try {
    return await fn();
  } catch (error: any) {
    // Check for common retryable error codes or messages
    const isRetryable = 
        error.message?.includes("503") || 
        error.message?.includes("Overloaded") || 
        error.message?.includes("429") ||
        error.status === 503 ||
        error.code === 503;

    if (retries > 0 && isRetryable) {
      console.warn(`Service overloaded or rate limited. Retrying operation in ${delay}ms... (${retries} attempts remaining)`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return callWithRetry(fn, retries - 1, delay * 2); // Exponential backoff
    }
    throw error;
  }
};

/**
 * Main function to adapt content based on the student's profile.
 * It generates simplified text, mind map structure, quiz, and a gamified narrative.
 */
export const adaptLessonContent = async (
  inputContent: string,
  imageData: string | null,
  student: StudentProfile
): Promise<AdaptationResult> => {
  
  if (!apiKey) throw new Error("API Key is missing. System cannot connect to AI services.");

  // Define the schema for structured output
  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      simplifiedText: {
        type: Type.STRING,
        description: "A rewritten version of the text that is easier to read, tailored to the specific neurodivergent profile.",
      },
      summary: {
        type: Type.STRING,
        description: "A 1-2 sentence summary of the core concept.",
      },
      gamifiedNarrative: {
        type: Type.STRING,
        description: "An explanation of the concept framed as a story, game level, or interesting analogy based on the student profile (e.g., for ADHD make it exciting).",
      },
      mindMap: {
        type: Type.OBJECT,
        description: "Data for a node-link diagram.",
        properties: {
          nodes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                label: { type: Type.STRING },
                group: { type: Type.INTEGER }
              }
            }
          },
          links: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                source: { type: Type.STRING, description: "Must match a node id" },
                target: { type: Type.STRING, description: "Must match a node id" },
                label: { type: Type.STRING }
              }
            }
          }
        }
      },
      quiz: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswer: { type: Type.INTEGER, description: "0-based index of the correct option" }
          }
        }
      }
    },
    required: ["simplifiedText", "summary", "gamifiedNarrative", "mindMap", "quiz"]
  };

  const modelId = 'gemini-2.5-flash';
  
  let prompt = `
    You are NeuroBridge, an expert special education AI.
    Adapt the lesson content for a student with: ${student.profile}.
    Student Age: ${student.age}.
    
    Guidelines:
    - Dyslexia: Use simple words, short sentences, focus on visual mapping concepts.
    - ADHD: Make it engaging, gamify the explanation (e.g., "Mission Briefing"), use bullet points.
    - Autism: Be very literal, clear structure, avoid idioms, focus on logical flow.
  `;

  if (inputContent && inputContent.trim().length > 0) {
    prompt += `\n\nSource Content to adapt: "${inputContent}"`;
  }

  if (imageData) {
    prompt += `\n\nImage Analysis Instructions:
    - An image has been provided. Analyze it for text, diagrams, or visual context relevant to the lesson.
    - If the image contains text (e.g. a worksheet), transcribe and adapt it.
    - If it's a diagram, describe the visual elements and their relation to the concept.
    - Integrate the image analysis into the 'simplifiedText' and 'gamifiedNarrative'.
    `;
  }

  const parts: any[] = [{ text: prompt }];
  
  if (imageData) {
    parts.push({
      inlineData: {
        mimeType: 'image/jpeg',
        data: imageData
      }
    });
  }

  try {
    // Wrapped in retry logic to handle 503 Overloaded errors
    const response = await callWithRetry(() => ai.models.generateContent({
      model: modelId,
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema as any,
        systemInstruction: "You are a helpful, empathetic, and precise educational assistant."
      }
    }));

    // Check if the response is empty or null as requested
    if (!response.text) {
        const candidate = response.candidates?.[0];
        // If there's a specific finish reason like SAFETY, it's helpful to know, 
        // but primarily we want to ensure we catch the empty response.
        if (candidate && candidate.finishReason && candidate.finishReason !== "STOP") {
             throw new Error(`Content generation blocked. Reason: ${candidate.finishReason}`);
        }
        throw new Error("The AI returned an empty response. Please try adapting different content.");
    }

    try {
      const jsonResult = JSON.parse(response.text);
      return {
        originalText: inputContent || "Image Content Processed",
        ...jsonResult
      };
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError);
      throw new Error("Failed to process the AI response. Please try again.");
    }

  } catch (error: any) {
    console.error("Error adapting content:", error);
    
    let userMessage = "An unexpected error occurred.";
    const errorMsg = error.message || error.toString();

    if (errorMsg.includes("429") || errorMsg.includes("Quota")) {
        userMessage = "Service quota exceeded. Please wait a moment and try again.";
    } else if (errorMsg.includes("403") || errorMsg.includes("API key")) {
        userMessage = "Authentication failed. Please verify your API key.";
    } else if (errorMsg.includes("SAFETY")) {
        userMessage = "Content was flagged by safety settings. Please modify your input.";
    } else if (errorMsg.includes("fetch failed") || errorMsg.includes("Network")) {
        userMessage = "Network error. Please check your internet connection.";
    } else if (errorMsg.includes("503") || errorMsg.includes("Overloaded")) {
        userMessage = "The AI service is currently overloaded. We retried automatically but it's still busy. Please try again in a minute.";
    } else {
        userMessage = errorMsg;
    }

    throw new Error(userMessage);
  }
};

/**
 * Generates speech for the gamified narrative or simplified text.
 * Uses the specific TTS model with the provided voice name.
 */
export const generateSpeech = async (text: string, voiceName: string): Promise<string> => {
    if (!apiKey) {
        throw new Error("API Key is missing. Audio features are unavailable.");
    }

    try {
        // Wrapped in retry logic
        const response = await callWithRetry(() => ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName }
                    }
                }
            }
        }));

        const audioData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (!audioData) {
             throw new Error("Audio generation succeeded but returned no audio data.");
        }
        
        return audioData;

    } catch (e: any) {
        console.error("TTS Generation Error:", e);
        
        const rawError = e.message || e.toString();
        let userMessage = "Failed to generate audio.";

        if (rawError.includes("429") || rawError.includes("Quota")) {
            userMessage = "Daily speech quota exceeded. Please try again later.";
        } else if (rawError.includes("403") || rawError.includes("API key")) {
            userMessage = "Invalid API key. Please check your configuration.";
        } else if (rawError.includes("network") || rawError.includes("fetch")) {
             userMessage = "Network error. Please check your internet connection.";
        } else if (rawError.includes("SAFETY")) {
             userMessage = "The content was flagged by safety filters and cannot be read aloud.";
        } else if (rawError.includes("503") || rawError.includes("Overloaded")) {
            userMessage = "Voice service overloaded. Please try again shortly.";
        }

        throw new Error(userMessage);
    }
}
