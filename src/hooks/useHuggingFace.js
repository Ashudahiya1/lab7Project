import { useState, useCallback } from 'react';
import CONFIG from '../config';
import { HfInference } from '@huggingface/inference';
import OpenAI from 'openai';

export function useHuggingFace() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessageWithRetry = async (messages, retryCount = 0) => {
    try {
      const client = new OpenAI({
        baseURL: "https://router.huggingface.co/v1",
        apiKey: import.meta.env.VITE_HF_TOKEN,
        dangerouslyAllowBrowser: true
      });

      const cleanedMessages = messages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const chatCompletion = await client.chat.completions.create({
        model: "meta-llama/Llama-3.1-8B-Instruct:novita",
        messages: cleanedMessages,
        max_tokens: CONFIG.maxNewTokens,
        temperature: CONFIG.temperature
      });

      return chatCompletion.choices[0].message.content;
    } catch (err) {
       if (err.status === 503 && retryCount < 1) {
          await new Promise(r => setTimeout(r, 10000));
          return sendMessageWithRetry(messages, retryCount + 1);
       }
       if (err.status === 401) throw new Error("INVALID_TOKEN");
       if (err.status === 429) throw new Error("RATE_LIMIT");
       throw err;
    }
  };

  const getErrorMessage = (errMessage) => {
    switch (errMessage) {
        case "MODEL_LOADING": return "MODEL IS WARMING UP... RETRYING IN 10s";
        case "INVALID_TOKEN": return "INVALID TOKEN. CHECK YOUR CREDENTIALS.";
        case "RATE_LIMIT":    return "RATE LIMIT HIT. TAKE A BREATHER.";
        case "IMAGE_FAILED":  return "IMAGE GENERATION FAILED. MODEL MAY BE COLD.";
        default:              return "CONNECTION LOST. CHECK YOUR INTERNET.";
    }
  };

  const sendMessage = useCallback(async (messages) => {
    setIsLoading(true);
    setError(null);
    try {
      const reply = await sendMessageWithRetry(messages);
      setIsLoading(false);
      return reply;
    } catch (err) {
      setIsLoading(false);
      const errMsg = getErrorMessage(err.message);
      setError(errMsg);
      throw new Error(errMsg);
    }
  }, []);

  const generateImage = useCallback(async (prompt) => {
    setIsLoading(true);
    setError(null);
    try {
      const hf = new HfInference(import.meta.env.VITE_HF_TOKEN);
      
      const blob = await hf.textToImage({
        model: CONFIG.imageModel,
        inputs: prompt,
        parameters: {
          guidance_scale: 7.5,
          num_inference_steps: 30,
        }
      });

      const objectURL = URL.createObjectURL(blob);
      setIsLoading(false);
      return objectURL;
    } catch (err) {
      setIsLoading(false);
      const errMsg = getErrorMessage(err.message);
      setError(errMsg);
      throw new Error(errMsg);
    }
  }, []);

  return { isLoading, error, sendMessage, generateImage };
}
