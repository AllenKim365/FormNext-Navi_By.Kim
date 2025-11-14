
import { GoogleGenAI, Type } from "@google/genai";
import { NewsArticle } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might show a more user-friendly error.
  // For this context, we assume the API key is set in the environment.
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const newsArticleSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "The headline of the news article.",
    },
    url: {
      type: Type.STRING,
      description: "The direct URL to the news article.",
    },
    snippet: {
      type: Type.STRING,
      description: "A brief, one-sentence summary of the article's content.",
    },
  },
  required: ["title", "url", "snippet"],
};

export const fetchNewsForExhibitor = async (exhibitorName: string): Promise<NewsArticle[]> => {
  try {
    const prompt = `Find the 3 most recent and relevant news articles about the company "${exhibitorName}" in the additive manufacturing or 3D printing industry.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: newsArticleSchema,
        },
        temperature: 0.2,
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
        return [];
    }
    const articles = JSON.parse(jsonText);
    return articles as NewsArticle[];

  } catch (error) {
    console.error(`Error fetching news for ${exhibitorName}:`, error);
    throw new Error('Failed to fetch news from Gemini API.');
  }
};
