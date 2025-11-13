'use server';

export async function getResponseStream(input: string) {
  const res = await fetch('https://api.openai.com/v1/responses', {
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      input,
      stream: true,
    }),
  });

  return res.body;
}
