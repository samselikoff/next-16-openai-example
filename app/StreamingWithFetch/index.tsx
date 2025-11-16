'use client';

import { useState } from 'react';
import { SaveButton } from '../SaveButton';
import { getResponseStream } from './actions';

export function StreamingWithFetch() {
  const [chunks, setChunks] = useState<string[]>([]);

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
            setChunks((prev) => [...prev, chunk]);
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
        <p>
          All chunks (<span className="tabular-nums">{chunks.length}</span>):
        </p>
        <div className="mt-4 font-mono text-sm space-y-6 wrap-anywhere">
          {chunks.map((chunk, i) => (
            <details key={i}>
              <summary className="font-bold">Chunk</summary>
              <div>{JSON.stringify(chunk, null, 2)}</div>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
