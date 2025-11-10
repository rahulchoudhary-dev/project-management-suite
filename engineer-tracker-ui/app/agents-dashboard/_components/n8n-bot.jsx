'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';

export const N8NBot = ({ workflowName }) => {
  const pathname = usePathname();

  // 👇 Show chatbot only on /agents-dashboard
  useEffect(() => {
    if (pathname !== '/agents-dashboard') return;

    createChat({
      allowFileUploads: true,
      webhookUrl: 'https://gluagents.xyz/webhook/b5629c57-7796-4cd2-9565-7c710504b0c9/chat',
      webhookConfig: {
        method: 'POST',
        headers: {},
      },
      target: '#n8n-chat',
      mode: 'window',
      chatInputKey: 'chatInput',
      chatSessionKey: 'sessionId',
      loadPreviousSession: true,
      metadata: JSON.stringify({
        workflowName,
        isFromWeb: true,
        chatId: 'cg_admin',
      }),
      showWelcomeScreen: false,
      defaultLanguage: 'en',
      initialMessages: [
        'Hi there! 👋',
        'I am your Creative Glu Assistant, How can I assist you today?',
      ],
      i18n: {
        en: {
          title: `Hi I am ${workflowName}`,
          subtitle: 'Start a chat with Creative Glu Assistant',
          footer: '',
          getStarted: 'New Conversation',
          inputPlaceholder: 'Type your question..',
        },
      },
    });
  }, [workflowName, pathname]);

  // 👇 Render nothing on other pages
  if (pathname !== '/agents-dashboard') return null;

  return <div id="n8n-chat"></div>;
};
