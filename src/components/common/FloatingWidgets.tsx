import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRight,
  Bot,
  ExternalLink,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import type { ChatMessage } from '../../types';
import { generateSimulatedAIReply } from '../../utils/aiEngine';
import { formatINR } from '../../utils/formatters';

export const FloatingWidgets: React.FC = () => {
  const { state, appendAIConversation } = useShop();
  const [aiOpen, setAiOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'float-welcome',
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      text: 'Vanakkam! I am the LEO Demo AI Assistant (English / தமிழ் / Tanglish). Ask me for phone recommendations or repair estimates!',
      quickReplies: [
        'Best mobile under ₹15,000',
        'Best camera mobile under ₹30,000',
        '15000 kulla nalla 5G phone sollunga bro',
        'How much does screen replacement cost?',
      ],
    },
  ]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = generateSimulatedAIReply(text, state);
      setMessages((prev) => [...prev, reply]);
      setTyping(false);
      appendAIConversation({
        id: `ai-float-${Date.now()}`,
        customerName: 'Website Visitor (Floating Widget)',
        startedAt: new Date().toISOString(),
        intent: 'Floating AI Query',
        language: reply.language === 'ta' ? 'Tamil' : reply.language === 'tanglish' ? 'Tanglish' : 'English',
        recommendedCount: reply.recommendedProductIds?.length ?? 0,
        messages: [userMsg, reply],
      });
    }, 550);
  };

  return (
    <>
      {/* Floating Compare Pill */}
      {state.compareIds.length > 0 && (
        <Link
          to="/compare"
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-xl ring-1 ring-white/15 transition-transform hover:scale-105 dark:bg-indigo-600"
        >
          <ArrowLeftRight className="h-4 w-4" />
          Compare ({state.compareIds.length}/4)
        </Link>
      )}

      {/* Floating Bottom-Right Action Buttons */}
      <div className="no-print fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {state.websiteSettings.enableWhatsappWidget && (
          <Link
            to="/whatsapp-simulator"
            title="Open WhatsApp Business Demo Simulator"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-600/30 transition-transform hover:scale-105 hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp Demo</span>
          </Link>
        )}

        {state.websiteSettings.enableAiWidget && (
          <button
            type="button"
            onClick={() => setAiOpen((o) => !o)}
            className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-xl shadow-indigo-600/35 transition-transform hover:scale-105 hover:bg-indigo-700"
          >
            {aiOpen ? <X className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
            <span>{aiOpen ? 'Close AI' : 'LEO AI Finder'}</span>
          </button>
        )}
      </div>

      {/* Floating AI Drawer */}
      <AnimatePresence>
        {aiOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="fixed bottom-24 right-5 z-40 flex h-[480px] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                <div>
                  <p className="text-sm font-bold">LEO AI Assistant (Demo)</p>
                  <p className="text-[11px] text-indigo-100">Rule-based local product matcher</p>
                </div>
              </div>
              <Link
                to="/ai-assistant"
                onClick={() => setAiOpen(false)}
                className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2 py-1 text-[11px] font-semibold hover:bg-white/25"
              >
                Full View
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm">
              {messages.map((m) => (
                <div key={m.id} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      m.sender === 'user'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {m.text}
                  </div>

                  {m.recommendedProductIds && m.recommendedProductIds.length > 0 && (
                    <div className="mt-2 w-full space-y-1.5">
                      {m.recommendedProductIds.map((pid) => {
                        const prod = state.products.find((p) => p.id === pid);
                        if (!prod) return null;
                        return (
                          <Link
                            key={pid}
                            to={`/mobiles/${prod.id}`}
                            onClick={() => setAiOpen(false)}
                            className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-2 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800"
                          >
                            <img src={prod.images[0]} alt={prod.model} className="h-11 w-11 rounded-lg object-contain" />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                                {prod.brand} {prod.model}
                              </p>
                              <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                                {formatINR(prod.variants[0].sellingPrice)} • {prod.specs.batteryCapacity}mAh
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}

                  {m.quickReplies && m.sender === 'assistant' && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.quickReplies.slice(0, 3).map((qr) => (
                        <button
                          key={qr}
                          type="button"
                          onClick={() => sendMessage(qr)}
                          className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                        >
                          {qr}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {typing && (
                <div className="inline-flex items-center gap-1 rounded-2xl bg-slate-100 px-3 py-2 dark:bg-slate-800">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:0.3s]" />
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200 p-2.5 dark:border-slate-800"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask budget, 5G, camera, repair..."
                className="flex-1 rounded-xl bg-slate-100 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:text-white"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="rounded-xl bg-indigo-600 p-2 text-white hover:bg-indigo-700"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
