import './globals.css';
import type React from 'react';
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Analytics } from '@vercel/analytics/next';
import dynamic from 'next/dynamic';

import { QueryProvider } from '@/providers/query-provider';
import { ToastProvider } from '@/hooks/use-toast';
import MainWrapper from '@/components/MainWrapper';

const Chatbot = dynamic(() => import('@/components/Chatbot'), { ssr: true });

export const metadata: Metadata = {
  title: 'Creative Glu Task Tracker',
  description: 'Creative project management and task tracking application',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <div className="min-h-screen flex flex-col">
          <QueryProvider>
            <MainWrapper>{children}</MainWrapper>
          </QueryProvider>
          <ToastProvider />

          <Analytics />
          <Chatbot />
        </div>
      </body>
    </html>
  );
}
