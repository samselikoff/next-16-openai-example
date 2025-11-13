'use server';

import { db } from '@/db';
import { openai } from '@ai-sdk/openai';
import { createStreamableValue } from '@ai-sdk/rsc';
import { streamText } from 'ai';

export async function continueChat(chatId: string, newMessage: string) {
  const existingMessages = await db.query.messages.findMany({
    where(fields, { eq }) {
      return eq(fields.chatId, chatId);
    },
    orderBy(fields, operators) {
      return operators.asc(fields.position);
    },
    columns: {
      role: true,
      content: true,
    },
  });

  const stream = createStreamableValue('');

  (async () => {
    const { textStream } = streamText({
      model: openai('gpt-3.5-turbo'),
      prompt: [...existingMessages, { role: 'user', content: newMessage }],
    });
    for await (const delta of textStream) {
      stream.update(delta);
    }

    stream.done();
  })();

  return stream.value;
}
