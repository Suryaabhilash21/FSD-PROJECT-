import { Request, Response } from 'express';
import OpenAI from 'openai';

// Initialize OpenAI lazily to prevent startup crashes if key/lib is missing
let openai: any = null;

const getOpenAI = () => {
  if (!openai && process.env.OPENAI_API_KEY) {
    try {
      openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    } catch (e) {
      console.error('Failed to initialize OpenAI:', e);
    }
  }
  return openai;
};

// @desc    Generate Event Description
// @route   POST /api/ai/generate-description
// @access  Private/Organizer
export const generateDescription = async (req: Request, res: Response) => {
  try {
    const { title, details } = req.body;

    const ai = getOpenAI();

    if (!ai) {
      return res.status(503).json({ 
        message: 'AI Service currently unavailable (API key not configured)',
        fallback: `A professional event titled "${title}".`
      });
    }

    const prompt = `Write a professional, engaging event description for a college event.\nTitle: ${title}\nDetails/Keywords: ${details}\n\nThe description should be structured in markdown with a brief overview, key highlights, and target audience. Keep it under 200 words.`;

    const chatCompletion = await ai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'gpt-3.5-turbo',
    });

    res.json({ description: chatCompletion.choices[0].message.content });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
