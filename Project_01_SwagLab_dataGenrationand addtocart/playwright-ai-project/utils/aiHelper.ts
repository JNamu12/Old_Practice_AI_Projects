import dotenv from "dotenv";
dotenv.config();

import OpenAI from 'openai';
import { validateUserData } from './validateUserData';

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function generateUserData() {
  if (!client) {
    return { firstName: 'Test', lastName: 'User', postalCode: '12345' };
  }
  const maxAttempts = 3;
  const delayMs = (ms: number) => new Promise((res) => setTimeout(res, ms));

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res: any = await client.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content:
              'Generate fake user details in JSON with firstName, lastName, postalCode',
          },
        ],
      });

      const text = res?.choices?.[0]?.message?.content ?? '{}';
      const parsed = JSON.parse(text);
      return validateUserData(parsed);
    } catch (err) {
      if (attempt === maxAttempts) throw err;
      await delayMs(500 * attempt);
    }
  }

  // fallback
  return { firstName: 'Test', lastName: 'User', postalCode: '12345' };
}