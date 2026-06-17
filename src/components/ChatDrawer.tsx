import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Sparkles, User, Loader2, ShieldAlert } from 'lucide-react';
import Markdown from 'react-markdown';
import { ChatMessage } from '../types';

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialMessage?: string;
  onClearInitialMessage?: () => void;
  language?: string;
}

export default function ChatDrawer({ isOpen, onClose, initialMessage, onClearInitialMessage, language = 'EN' }: ChatDrawerProps) {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    try {
      const cached = localStorage.getItem('oniv_chat_cache');
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('Failed to parse cached chat', e);
    }
    return [
      {
        role: 'model',
        parts: [{ text: 'Hello! I am your Oniv Woods advisor. I can answer any questions about our handmade Jepara hardwood furniture, our premium global timber shipments, custom carving projects, or how to schedule a pass to visit our headquarters in Jepara, Java. How can I help you today?' }]
      }
    ];
  });
  
  const [chatInput, setChatInput] = useState('');
  const [isSendingChat, setIsSendingChat] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Sync state to LocalStorage so sessions persist elegantly!
  useEffect(() => {
    localStorage.setItem('oniv_chat_cache', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [isOpen, chatMessages]);

  // Handle triggered suggestions from external pages
  useEffect(() => {
    if (initialMessage && isOpen) {
      sendChatMessage(initialMessage);
      if (onClearInitialMessage) {
        onClearInitialMessage();
      }
    }
  }, [initialMessage, isOpen]);

  const sendChatMessage = async (msgText: string) => {
    if (!msgText.trim()) return;
    
    const userMsg: ChatMessage = {
      role: 'user',
      parts: [{ text: msgText }]
    };

    const updatedMessages = [...chatMessages, userMsg];
    setChatMessages(updatedMessages);
    setChatInput('');
    setIsSendingChat(true);
    setChatError(null);

    try {
      // Map format to Gemini API endpoint specifications, skipping the static first model greeting
      // to ensure the chat history starts with a 'user' message as required by the Gemini API.
      const apiHistory = chatMessages
        .filter((_, idx) => idx > 0)
        .map(msg => ({
          role: msg.role === 'model' ? 'model' : 'user',
          parts: [{ text: msg.parts[0].text }]
        }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: msgText,
          history: apiHistory,
          language
        })
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || `HTTP ${res.status} error.`);
      }

      const data = await res.json();
      setChatMessages(prev => [
        ...prev,
        {
          role: 'model',
          parts: [{ text: data.text }]
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setChatError(err.message || 'The connection took too long. Please make sure your server is online.');
    } finally {
      setIsSendingChat(false);
    }
  };

  const handleClearHistory = () => {
    const defaultMsg: ChatMessage[] = [
      {
        role: 'model',
        parts: [{ text: 'Hello! I am your Oniv Woods advisor. I can answer any questions about our handmade Jepara hardwood furniture, our premium global timber shipments, custom carving projects, or how to schedule a pass to visit our headquarters in Jepara, Java. How can I help you today?' }]
      }
    ];
    setChatMessages(defaultMsg);
    setChatError(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.35 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black w-full h-full"
          />

          {/* Side Drawer Body */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="relative w-full max-w-lg bg-white h-full shadow-2xl border-l border-neutral-200 flex flex-col z-10"
          >
            {/* Header Block with elegant brand lines */}
            <div className="p-6 border-b border-neutral-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-serif text-sm font-semibold select-none">
                    O
                  </div>
                  <div className="text-left">
                    <h4 className="font-serif text-sm font-bold tracking-[0.16em] uppercase text-black">
                      ONIV WOODS DESIGN LAB
                    </h4>
                    <p className="text-[9px] tracking-[0.12em] uppercase text-neutral-500 font-bold flex items-center gap-1.5 animate-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                      AI Design Assistant
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleClearHistory}
                    className="text-[9px] font-mono tracking-wider uppercase text-neutral-500 hover:text-black transition-colors border border-neutral-200 rounded px-2.5 py-1 cursor-pointer"
                  >
                    Clear Chat
                  </button>
                  <button
                    onClick={onClose}
                    className="p-1.5 rounded-full border border-neutral-200 hover:bg-neutral-100/60 text-neutral-500 hover:text-black transition-all cursor-pointer outline-none"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-[11px] text-neutral-800 font-sans leading-relaxed text-left">
                Our friendly AI assistant is here to help you select wood types, understand custom wood finishes, and answer any cabin design questions you may have.
              </p>
            </div>

            {/* Message Queue */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              {chatMessages.map((msg, idx) => {
                const isModel = msg.role === 'model';
                return (
                  <div
                    key={idx}
                    className={`flex gap-3 max-w-[85%] text-left ${isModel ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
                  >
                    {/* Avatar */}
                    <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs select-none ${
                       isModel ? 'bg-neutral-100 text-black' : 'bg-black text-white'
                    }`}>
                      {isModel ? <Sparkles className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>

                    <div className="space-y-1">
                      <span className="block text-[8px] font-mono tracking-widest text-neutral-500 uppercase font-bold">
                        {isModel ? 'ONIV WOODS HELPER' : 'YOU'}
                      </span>
                      
                      <div className={`px-4 py-3 rounded-2xl border text-xs leading-relaxed ${
                        isModel 
                          ? 'bg-white border-neutral-200 text-black font-sans pr-6 shadow-2xs' 
                          : 'bg-black border-black text-white font-sans'
                      }`}>
                        {isModel ? (
                          <div className="markdown-body space-y-2 prose prose-sm max-w-none text-black font-sans">
                            <Markdown>{msg.parts[0].text}</Markdown>
                          </div>
                        ) : (
                          <span>{msg.parts[0].text}</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Waiting Indicator */}
              {isSendingChat && (
                <div className="flex gap-3 max-w-[85%] text-left mr-auto">
                  <div className="w-7 h-7 rounded-full bg-neutral-100 text-black flex items-center justify-center shrink-0">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[8px] font-mono tracking-widest text-neutral-500 uppercase font-bold">ONIV WOODS HELPER</span>
                    <div className="px-4 py-3 bg-white border border-neutral-200 rounded-2xl text-[11px] text-neutral-500 font-sans italic flex items-center gap-2">
                      <span>Thinking...</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Connection warning */}
              {chatError && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-xs text-red-950 flex items-start gap-2 text-left">
                  <ShieldAlert className="w-4 h-4 shrink-0 text-red-700 mt-0.5" />
                  <div>
                    <p className="font-bold">Service Warning</p>
                    <p className="text-[11px]">{chatError}</p>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Prompt Helpers */}
            <div className="px-6 py-3 border-t border-neutral-200 bg-neutral-50 space-y-1.5 text-left">
              <span className="block text-[8px] font-mono tracking-widest text-neutral-500 uppercase font-bold mb-1">
                POPULAR QUESTIONS
              </span>
              <div className="flex gap-2 overflow-x-auto pb-1.5 no-scrollbar scroll-smooth">
                {[
                  "What makes your tree cabin joints safe?",
                  "Where do you get your wood?",
                  "How do I tour your Jepara workshop?",
                  "How do your joints stay strong without screws?"
                ].map((sample, sIdx) => (
                  <button
                    key={sIdx}
                    disabled={isSendingChat}
                    onClick={() => sendChatMessage(sample)}
                    className="px-3 py-1.5 rounded-full border border-neutral-200 hover:border-black bg-white text-[10px] text-neutral-600 hover:text-black font-sans font-medium hover:bg-neutral-50 shrink-0 transition-all cursor-pointer"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>

            {/* Prompt Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!chatInput.trim() || isSendingChat) return;
                sendChatMessage(chatInput);
              }}
              className="p-4 border-t border-neutral-200 bg-white flex gap-2"
            >
              <input
                type="text"
                required
                disabled={isSendingChat}
                placeholder="Ask about wood types, cabin sizes, custom furniture..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-xs text-black focus:outline-none focus:border-black focus:bg-white transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isSendingChat || !chatInput.trim()}
                className="bg-black hover:bg-neutral-800 disabled:bg-neutral-100 disabled:text-neutral-400 text-white p-3 rounded-xl transition-all cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
