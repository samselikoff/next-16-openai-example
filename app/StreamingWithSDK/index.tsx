'use client';

import { useState } from 'react';
import { SaveButton } from '../SaveButton';
import { getResponseStream } from './actions';

export function StreamingWithSDK() {
  const [response, setResponse] = useState('');

  return (
    <>
      <p className="mb-4 font-bold">SDK version</p>
      <form
        action={async (formData) => {
          const message = formData.get('message');
          if (typeof message !== 'string') return;

          const stream = await getResponseStream(message);

          for await (const chunk of stream) {
            if (chunk.type === 'response.output_text.delta') {
              setResponse((current) => current + chunk.delta);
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
