import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeftRight,
  Bot,
  Eye,
  History,
  Send,
  Sliders,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import type { ChatMessage, MobileBrandName } from '../../types';
import {
  generateSimulatedAIReply,
  recommendByPreferences,
  type PreferenceProfile,
} from '../../utils/aiEngine';
import { formatINR, formatTime } from '../../utils/formatters';

const SUGGESTED_PROMPTS = [
  'Best mobile under ₹15,000',
  'Best camera mobile under ₹30,000',
  'Best gaming smartphone',
  'Compare iPhone and Samsung',
  'Which mobile has good battery backup?',
  'Show available 5G mobiles',
  'What is the price of iPhone 16 Pro?',
  'How much does screen replacement cost?',
  '15000 kulla nalla 5G phone sollunga bro',
  'நல்ல கேமரா உள்ள 5G போன் பரிந்துரைக்கவும்',
];

export const AIAssistantPage: React.FC = () => {
  const { state, appendAIConversation, toggleCompare } = useShop();
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [prefs, setPrefs] = useState<PreferenceProfile>({
    budgetMax: 35000,
    preferredBrand: 'Any',
    usage: 'All-Rounder',
    gamingLevel: 'Casual',
    cameraPriority: 'Standard',
    batteryPriority: 'Standard',
    minStorageGB: 128,
  });

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'ai-welcome-main',
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      text: 'Vanakkam! I am the LEO Mobile Shop AI Assistant (Local Rule-Based Demo). Ask me in English, தமிழ், or Tanglish, or configure your preferences on the left for tailored recommendations!',
      quickReplies: SUGGESTED_PROMPTS.slice(0, 4),
    },
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendPrompt = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      id: `ai-u-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateSimulatedAIReply(text, state, prefs);
      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);

      appendAIConversation({
        id: `ai-sess-${Date.now()}`,
        customerName: 'Interactive AI Explorer',
        startedAt: new Date().toISOString(),
        intent: text.slice(0, 42),
        language: reply.language === 'ta' ? 'Tamil' : reply.language === 'tanglish' ? 'Tanglish' : 'English',
        recommendedCount: reply.recommendedProductIds?.length ?? 0,
        messages: [userMsg, reply],
      });
    }, 550);
  };

  const applyGuidedFinder = () => {
    const matches = recommendByPreferences(state.products, prefs);
    const summary = `Budget ≤ ${formatINR(prefs.budgetMax ?? 50000)} • Brand: ${prefs.preferredBrand} • Usage: ${prefs.usage} • Gaming: ${prefs.gamingLevel} • Camera: ${prefs.cameraPriority} • Battery: ${prefs.batteryPriority} • Min Storage: ${prefs.minStorageGB}GB`;

    const userMsg: ChatMessage = {
      id: `ai-pref-u-${Date.now()}`,
      sender: 'user',
      text: `Find me a phone matching: ${summary}`,
      timestamp: new Date().toISOString(),
    };

    const reply: ChatMessage = {
      id: `ai-pref-a-${Date.now() + 1}`,
      sender: 'assistant',
      text: `Demo AI Profile Match: Here are the top ${matches.length} smartphones scored for your exact requirements (${prefs.usage}, ≤ ${formatINR(prefs.budgetMax ?? 50000)}):`,
      timestamp: new Date().toISOString(),
      recommendedProductIds: matches.map((m) => m.id),
      quickReplies: ['Compare top picks', 'EMI & Exchange info', 'Best mobile under ₹15,000'],
    };

    setMessages((prev) => [...prev, userMsg, reply]);
    appendAIConversation({
      id: `ai-pref-${Date.now()}`,
      customerName: 'Guided Finder User',
      startedAt: new Date().toISOString(),
      intent: `Guided: ${prefs.usage}`,
      language: 'English',
      recommendedCount: matches.length,
      messages: [userMsg, reply],
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Header & Demo Banner */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" /> Simulated AI • Frontend Keyword & Rule Engine (No External API)
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            LEO AI Mobile Recommendation Assistant
          </h1>
        </div>
        <button
          type="button"
          onClick={() =>
            setMessages([
              {
                id: `reset-${Date.now()}`,
                sender: 'assistant',
                timestamp: new Date().toISOString(),
                text: 'Chat cleared! Ask me in English, தமிழ், or Tanglish to discover your next smartphone.',
                quickReplies: SUGGESTED_PROMPTS.slice(0, 4),
              },
            ])
          }
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
        >
          <Trash2 className="h-3.5 w-3.5" /> New Chat
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: Guided Preference Profiler & History */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
              <Sliders className="h-4 w-4 text-indigo-600" /> Guided Phone Profiler
            </h2>
            <div className="mt-4 space-y-3.5 text-xs">
              <div>
                <div className="mb-1 flex justify-between font-bold">
                  <span>Budget Ceiling</span>
                  <span className="text-indigo-600 dark:text-indigo-400">
                    {formatINR(prefs.budgetMax ?? 35000)}
                  </span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={160000}
                  step={5000}
                  value={prefs.budgetMax ?? 35000}
                  onChange={(e) => setPrefs((p) => ({ ...p, budgetMax: Number(e.target.value) }))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block font-bold">Preferred Brand</label>
                  <select
                    value={prefs.preferredBrand}
                    onChange={(e) =>
                      setPrefs((p) => ({ ...p, preferredBrand: e.target.value as MobileBrandName | 'Any' }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="Any">Any Brand</option>
                    {state.brands.map((b) => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold">Primary Usage</label>
                  <select
                    value={prefs.usage}
                    onChange={(e) =>
                      setPrefs((p) => ({ ...p, usage: e.target.value as PreferenceProfile['usage'] }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    {['All-Rounder', 'Camera', 'Gaming', 'Battery', 'Compact', 'Business'].map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block font-bold">Gaming Needs</label>
                  <select
                    value={prefs.gamingLevel}
                    onChange={(e) =>
                      setPrefs((p) => ({ ...p, gamingLevel: e.target.value as 'Casual' | 'Competitive' }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="Casual">Casual / Daily</option>
                    <option value="Competitive">Competitive 120/144fps</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold">Camera Priority</label>
                  <select
                    value={prefs.cameraPriority}
                    onChange={(e) =>
                      setPrefs((p) => ({
                        ...p,
                        cameraPriority: e.target.value as 'Standard' | 'Pro Photography',
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="Standard">Everyday Social</option>
                    <option value="Pro Photography">Pro Optics / Telephoto</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block font-bold">Battery Backup</label>
                  <select
                    value={prefs.batteryPriority}
                    onChange={(e) =>
                      setPrefs((p) => ({
                        ...p,
                        batteryPriority: e.target.value as 'Standard' | 'Heavy 5500mAh+',
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="Standard">1-Day Standard</option>
                    <option value="Heavy 5500mAh+">Heavy 5500mAh+</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold">Min Storage</label>
                  <select
                    value={prefs.minStorageGB}
                    onChange={(e) => setPrefs((p) => ({ ...p, minStorageGB: Number(e.target.value) }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value={64}>64GB+</option>
                    <option value={128}>128GB+</option>
                    <option value={256}>256GB+</option>
                    <option value={512}>512GB+</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={applyGuidedFinder}
                className="w-full rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
              >
                Recommend Matching Mobiles
              </button>
            </div>
          </div>

          {/* Recent Chat History */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-500">
              <History className="h-3.5 w-3.5" /> Recent Demo AI Sessions ({state.aiConversations.length})
            </h3>
            <div className="mt-3 max-h-52 space-y-2 overflow-y-auto pr-1">
              {state.aiConversations.slice(0, 6).map((log) => (
                <button
                  key={log.id}
                  type="button"
                  onClick={() => setMessages(log.messages)}
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 p-2.5 text-left transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-900 dark:text-white">{log.intent}</span>
                    <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {log.language}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-500">
                    {log.messages[0]?.text}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right: Interactive Chat Canvas */}
        <section className="flex h-[650px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/80 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  LEO Smart Assistant (Demo)
                </p>
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                  ● Synced with {state.products.length} Mobiles & Knowledge Base • EN / தமிழ் / Tanglish
                </p>
              </div>
            </div>
            <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
              DEMO SIMULATOR
            </span>
          </div>

          {/* Suggested Prompts Bar */}
          <div className="flex gap-2 overflow-x-auto border-b border-slate-100 px-4 py-2.5 dark:border-slate-800">
            {SUGGESTED_PROMPTS.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => sendPrompt(sp)}
                className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {sp}
              </button>
            ))}
          </div>

          {/* Messages Feed */}
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    m.sender === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                  }`}
                >
                  {m.text}
                </div>
                <span className="mt-1 px-1 text-[10px] text-slate-400">
                  {formatTime(m.timestamp)}
                </span>

                {/* Product Recommendation Cards inside Chat */}
                {m.recommendedProductIds && m.recommendedProductIds.length > 0 && (
                  <div className="mt-2 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                    {m.recommendedProductIds.map((pid) => {
                      const prod = state.products.find((p) => p.id === pid);
                      if (!prod) return null;
                      return (
                        <div
                          key={pid}
                          className="flex flex-col rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-800/80"
                        >
                          <img
                            src={prod.images[0]}
                            alt={prod.model}
                            className="mx-auto h-24 w-24 object-contain"
                          />
                          <p className="mt-2 text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                            {prod.brand}
                          </p>
                          <p className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                            {prod.model}
                          </p>
                          <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            {formatINR(prod.variants[0].sellingPrice)}
                          </p>
                          <p className="mt-1 line-clamp-1 text-[10px] text-slate-500">
                            {prod.specs.processor} • {prod.specs.batteryCapacity}mAh
                          </p>
                          <div className="mt-2.5 flex gap-1.5">
                            <Link
                              to={`/mobiles/${prod.id}`}
                              className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-indigo-600 py-1.5 text-[10px] font-bold text-white"
                            >
                              <Eye className="h-3 w-3" /> View
                            </Link>
                            <button
                              type="button"
                              onClick={() => toggleCompare(prod.id)}
                              title="Add to Compare"
                              className="rounded-lg border border-slate-200 px-2 py-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300"
                            >
                              <ArrowLeftRight className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {m.repairReferenceId && (
                  <Link
                    to={`/repairs?tab=track&id=${m.repairReferenceId}`}
                    className="mt-2 inline-flex rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white"
                  >
                    Open Live 8-Stage Tracker ({m.repairReferenceId}) →
                  </Link>
                )}

                {m.quickReplies && m.sender === 'assistant' && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.quickReplies.map((qr) => (
                      <button
                        key={qr}
                        type="button"
                        onClick={() => sendPrompt(qr)}
                        className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                      >
                        {qr}
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}

            {isTyping && (
              <div className="inline-flex items-center gap-1.5 rounded-2xl bg-slate-100 px-4 py-2.5 text-xs text-slate-500 dark:bg-slate-800">
                <span>LEO AI is matching local catalogue</span>
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:0.3s]" />
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
            className="flex items-center gap-2.5 border-t border-slate-200 p-4 dark:border-slate-800"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Try "Best mobile under ₹15,000" or "15000 kulla best phone"...'
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
            >
              <Send className="h-4 w-4" /> Send
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};
