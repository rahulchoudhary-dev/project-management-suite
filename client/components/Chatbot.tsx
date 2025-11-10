'use client';

import React from 'react';
import { X, Send, User, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { is } from 'date-fns/locale';
import { getCurrentUser } from '@/lib/auth';
import { usePathname } from 'next/navigation';

interface ChatMessage {
  id: string | number;
  role: 'user' | 'assistant' | 'system';
  text: string;
  time?: any;
}

interface ChatbotProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  model?: string;
  webhookUrl?: string;
  className?: string;
}

export default function Chatbot({
  open = false,
  onOpenChange,
  title = 'Assistant',
  model = 'gpt-4o-mini',

  // read webhook from env (exposed to client with NEXT_PUBLIC_ prefix)
  webhookUrl = process.env.NEXT_PUBLIC_CHATBOT_WEBHOOK ||
    'https://gluagents.xyz/webhook/client-facing-app-webhook',
  className,
}: ChatbotProps) {
  const user = getCurrentUser();
  const pathname = usePathname();
  const hideChatbot = pathname === '/login' || pathname === '/agents-dashboard';

  if (hideChatbot) return null;
  // allow the component to be used uncontrolled (no open/onOpenChange passed)
  const [internalOpen, setInternalOpen] = React.useState<boolean>(open);
  React.useEffect(() => {
    setInternalOpen(open);
  }, [open]);
  const isOpen = typeof onOpenChange === 'function' ? open : internalOpen;
  const openChat = () => (onOpenChange ? onOpenChange(true) : setInternalOpen(true));
  const closeChat = () => (onOpenChange ? onOpenChange(false) : setInternalOpen(false));
  const [input, setInput] = React.useState('');
  const [sending, setSending] = React.useState(false);
  const messagesRef = React.useRef<HTMLDivElement | null>(null);
  const [messages, setMessages] = React.useState([
    { id: 1, role: 'assistant', text: 'Hi — how can I help you today?' },
  ]);
  const [isTyping, setIsTyping] = React.useState(false);

  const sendMessage = async () => {
    setIsTyping(true);
    if (!input.trim()) return;
    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: input.trim(),
      time: new Date().toLocaleTimeString(),
    };

    setMessages((m: any) => [...m, userMessage]);

    setInput('');
    setSending(true);

    try {
      const resp = await fetch(`${webhookUrl}?userId=${user?.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.text, // only message in body now
        }),
      });

      const data = await resp.json();
      setMessages((m: any) => [
        ...m,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.output,
          time: new Date().toLocaleTimeString(),
        },
      ]);

      // Remove typing indicator
    } catch {
      setMessages((m: any) => [
        ...m,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: 'Sorry, something went wrong. Please try again.',
          time: new Date().toLocaleTimeString(),
        },
      ]);
      // Remove typing and show error
    } finally {
      setIsTyping(false);
      setSending(false);
    }
  };

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className={cn('fixed bottom-6 right-6 z-auto', className)}>
      {/* Launcher */}
      {!isOpen && (
        <button
          aria-label="Open chat"
          onClick={openChat}
          className="flex items-center gap-2 bg-primary text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition"
        >
          <Bot className="w-5 h-5" />
          <span className="hidden sm:inline">Help</span>
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div className="w-[92vw] max-w-4xl h-[80vh] bg-white dark:bg-slate-900/95 rounded-2xl border border-border overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold">{title}</div>
                <div className="text-xs text-muted-foreground">
                  Model: <span className="font-medium">{model}</span>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={closeChat} className="p-2">
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-hidden flex flex-col">
            <div ref={messagesRef} className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={cn(
                    'flex items-start gap-3',
                    m.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {m.role !== 'user' && (
                    <div className="w-10 h-10 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-muted-foreground">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'max-w-[78%] px-4 py-3 rounded-xl text-sm',
                      m.role === 'user'
                        ? 'bg-primary text-white rounded-br-none'
                        : 'bg-muted-foreground/10 text-foreground rounded-bl-none dark:bg-slate-800'
                    )}
                  >
                    <div dangerouslySetInnerHTML={{ __html: m?.text }} />
                  </div>

                  {m.role === 'user' && (
                    <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center text-primary">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="w-10 h-10 rounded-md flex items-center justify-center text-muted-foreground">
                  {/* <Bot className="w-4 h-4 animate-pulse" /> */}typing....
                </div>
              )}
            </div>

            {/* Composer */}
            <div className="border-t border-border p-4">
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <Label className="sr-only">Message</Label>
                  <Input
                    placeholder="Type your message..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={onKeyDown}
                    disabled={sending}
                  />
                </div>
                <Button size="sm" onClick={() => sendMessage()} disabled={sending || !input.trim()}>
                  <Send className="w-4 h-4 mr-2" />
                  {sending ? 'Sending...' : 'Send'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
