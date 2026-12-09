import { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

export const useChat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 'welcome',
            role: 'model',
            text: 'مرحباً بك! أنا "نعيم"، المستشار التدريبي. هل لديك استفسار حول التسجيل، الأسعار، أو ملف (Dossier) الالتحاق؟',
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const toggleChat = () => setIsOpen(!isOpen);

    const sendMessage = async (overrideText?: string) => {
        const textToSend = (overrideText ?? input).trim();
        if (!textToSend || isLoading) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            text: textToSend,
            timestamp: new Date()
        };

        // Optimistic update
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            // Prepare history for the service (excluding the new message as it's passed separately)
            // Filter out leading model messages since Gemini startChat requires first history entry from 'user'
            const history = messages
                .filter((_, index) => index > 0 || messages[0].role === 'user')
                .map(m => ({
                    role: m.role,
                    parts: [{ text: m.text }]
                }));

            const responseText = await sendMessageToGemini(history, textToSend);

            const modelMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'model',
                text: responseText,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, modelMsg]);
        } catch (error) {
            console.error("Chat Error:", error);
            const fallbackMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'model',
                text: 'عذراً، تعذر إرسال الرسالة حالياً. يمكنك التواصل معنا مباشرة على 0770526454.',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, fallbackMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        isOpen,
        toggleChat,
        messages,
        input,
        setInput,
        isLoading,
        sendMessage,
        messagesEndRef,
        setIsOpen
    };
};
