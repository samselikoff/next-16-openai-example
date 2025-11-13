'use client';

import { useState } from 'react';
import { SaveButton } from '../SaveButton';
import { getResponseStream } from './actions';

export function StreamingWithFetch() {
  const [response, setResponse] = useState('');

  return (
    <>
      <p className="mb-4 font-bold">Fetch version</p>
      <form
        action={async (formData) => {
          const message = formData.get('message');
          if (typeof message !== 'string') return;

          const stream = await getResponseStream(message);

          if (!stream || stream instanceof Response) return;

          const reader = stream.getReader();
          const decoder = new TextDecoder();

          while (true) {
            const iter = await reader.read();
            if (iter.done) break;

            const chunk = decoder.decode(iter.value);
            const data = chunk.split('\n')[1].replace('data: ', '');
            const json = JSON.parse(data);

            if (json.type === 'response.output_text.delta') {
              setResponse((current) => current + json.delta);
            }
          }
        }}
        className="flex gap-4"
      >
        <input
          className="border px-2 py-1 rounded"
          placeholder="Ask anything..."
          required
          type="text"
          defaultValue="Why is the sky blue?"
          name="message"
        />
        <SaveButton className="bg-blue-500 px-2 py-1 rounded text-white data-pending:opacity-50">
          Submit
        </SaveButton>
      </form>

      <div className="mt-8">
        <p>Response:</p>
        <div>{response}</div>
      </div>
    </>
  );
}
