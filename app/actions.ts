'use server';

import OpenAI from 'openai';

export async function getResponseStream(input: string) {
  const client = new OpenAI();

  const response = await client.responses.create({
    model: 'gpt-3.5-turbo',
    input,
    stream: true,
  });

  return response;
}
