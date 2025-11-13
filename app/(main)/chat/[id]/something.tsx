'use client';

import { MessageBox } from '../../_components/MessageBox';
import { useProvider } from '../../_components/Provider';
import { continueChat } from './actions';

export function Something({ chatId }: { chatId: string }) {
  const provider = useProvider();

  return (
    <MessageBox
      submitAction={async (message) => {
        const clientMessage = {
          id: window.crypto.randomUUID(),
          content: message,
          role: 'user',
          position: 1,
        };

        await continueChat(chatId, message);
      }}
    />
  );
}
