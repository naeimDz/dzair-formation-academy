import { useState, useRef, useEffect } from 'react';
import type { Message } from '@/types';
import { sendChatMessage, type ChatHistoryEntry } from '@/services/chatService';
import { SITE_INFO } from '@/data/siteData';

export function useChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'مرحباً بك في Dzair Formation! كيف يمكنني مساعدتك اليوم حول الدورات، الآلات، أو ملف التسجيل؟',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const toggleChat = () => setIsOpen((prev) => !prev);

  const sendMessage = async (overrideText?: string) => {
    const textToSend = (overrideText ?? input).trim();
    if (!textToSend || isLoading) return;

    const userMsg: Message = {
      id: `${Date.now()}-user`,
      role: 'user',
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history: ChatHistoryEntry[] = messages
        .filter((_, index) => index > 0 || messages[0].role === 'user')
        .map((m) => ({
          role: m.role,
          parts: [{ text: m.text }],
        }));

      const responseText = await sendChatMessage(history, textToSend);

      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-model`,
          role: 'model',
          text: responseText,
          timestamp: new Date(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-error`,
          role: 'model',
          text: `عذراً، تعذر إرسال الرسالة حالياً. يمكنك التواصل معنا مباشرة على ${SITE_INFO.phone}.`,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isOpen,
    setIsOpen,
    toggleChat,
    messages,
    input,
    setInput,
    isLoading,
    sendMessage,
    messagesEndRef,
  };
}
