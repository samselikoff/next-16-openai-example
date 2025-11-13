'use client';

import { useOptimistic } from 'react';
import { ChatLog, ClientChat } from './_components/ChatLog';
import { MessageBox } from './_components/MessageBox';
import { useProvider } from './_components/Provider';
import { createChat } from './actions';

export default function Home() {
  const provider = useProvider();
  const [optimisticChat, setOptimisticChat] = useOptimistic<null | ClientChat>(
    null
  );

  return (
    <div className="h-dvh flex flex-col max-w-2xl mx-auto px-4 justify-center">
      {optimisticChat ? (
        <div className="grow">
          <ChatLog chat={optimisticChat} />
        </div>
      ) : (
        <p className="mb-4 text-center text-3xl">How can I help?</p>
      )}

      <MessageBox
        submitAction={async (inputText) => {
          const clientChat: ClientChat = {
            id: window.crypto.randomUUID(),
            messages: [
              {
                id: window.crypto.randomUUID(),
                content: inputText,
                role: 'user',
                position: 1,
              },
            ],
          };

          setOptimisticChat(clientChat);

          await createChat(clientChat);
          await provider.getCompletion(clientChat.id, inputText);
        }}
      />
    </div>
  );
}
