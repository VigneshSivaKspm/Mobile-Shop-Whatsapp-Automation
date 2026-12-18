import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Bot, ExternalLink, Plus, Save, Trash2 } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import type { FAQItem, QuickReplyTemplate } from '../../types';
import { formatShortDate } from '../../utils/formatters';

export const AdminCommsPage: React.FC = () => {
  const {
    state,
    updateKnowledgeBase,
    upsertFAQ,
    deleteFAQ,
    upsertQuickReply,
    deleteQuickReply,
  } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'kb';

  const [kb, setKb] = useState(state.knowledgeBase);
  const [newKbKw, setNewKbKw] = useState('');
  const [newKbQ, setNewKbQ] = useState('');
  const [newKbA, setNewKbA] = useState('');

  const [newFaqQ, setNewFaqQ] = useState('');
  const [newFaqA, setNewFaqA] = useState('');
  const [newFaqCat, setNewFaqCat] = useState<FAQItem['category']>('Sales & Pricing');

  const [newQrTitle, setNewQrTitle] = useState('');
  const [newQrText, setNewQrText] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            AI & Messaging Configuration
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            AI Knowledge Base, FAQs & Quick Replies
          </h1>
        </div>
        <div className="flex gap-2">
          <Link
            to="/ai-assistant"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white"
          >
            <Bot className="h-3.5 w-3.5" /> Test AI Assistant <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3 dark:border-slate-800">
        {[
          { id: 'kb', label: 'AI Knowledge Base' },
          { id: 'faqs', label: `FAQ Management (${state.faqs.length})` },
          { id: 'quickreplies', label: `Quick Replies (${state.quickReplies.length})` },
          { id: 'ai', label: `AI Conversations (${state.aiConversations.length})` },
          { id: 'conversations', label: `WhatsApp Logs (${state.whatsappConversations.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSearchParams({ tab: t.id })}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold ${
              tab === t.id
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'kb' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateKnowledgeBase(kb);
            }}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs lg:col-span-7 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="text-base font-extrabold">Shop & Policy Knowledge Base</h2>
            <p className="text-slate-500">
              Changes saved here immediately power the simulated AI Assistant & WhatsApp auto-responder.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-bold">Working Hours</label>
                <input
                  value={kb.workingHours}
                  onChange={(e) => setKb({ ...kb, workingHours: e.target.value })}
                  className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold">Store Address</label>
                <input
                  value={kb.address}
                  onChange={(e) => setKb({ ...kb, address: e.target.value })}
                  className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block font-bold">Return Policy</label>
              <textarea
                rows={2}
                value={kb.returnPolicy}
                onChange={(e) => setKb({ ...kb, returnPolicy: e.target.value })}
                className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="mb-1 block font-bold">Warranty Policy</label>
              <textarea
                rows={2}
                value={kb.warrantyPolicy}
                onChange={(e) => setKb({ ...kb, warrantyPolicy: e.target.value })}
                className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="mb-1 block font-bold">Repair Turnaround & Pricing Summary</label>
              <textarea
                rows={2}
                value={kb.repairTurnaround}
                onChange={(e) => setKb({ ...kb, repairTurnaround: e.target.value })}
                className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 font-bold text-white"
            >
              <Save className="h-4 w-4" /> Save Knowledge Base
            </button>
          </form>

          {/* Custom Q&A Triggers */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-extrabold">Custom AI Keyword Q&A</h2>
            <div className="space-y-2">
              <input
                placeholder="Keywords (comma-separated, e.g. sunday, parking)"
                value={newKbKw}
                onChange={(e) => setNewKbKw(e.target.value)}
                className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
              <input
                placeholder="Customer Question"
                value={newKbQ}
                onChange={(e) => setNewKbQ(e.target.value)}
                className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
              <textarea
                rows={2}
                placeholder="Simulated AI Answer"
                value={newKbA}
                onChange={(e) => setNewKbA(e.target.value)}
                className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newKbKw.trim() || !newKbA.trim()) return;
                  const updated = {
                    ...kb,
                    customEntries: [
                      {
                        id: `kb-${Date.now()}`,
                        keywords: newKbKw.trim(),
                        question: newKbQ.trim() || newKbKw.trim(),
                        answer: newKbA.trim(),
                      },
                      ...kb.customEntries,
                    ],
                  };
                  setKb(updated);
                  updateKnowledgeBase(updated);
                  setNewKbKw('');
                  setNewKbQ('');
                  setNewKbA('');
                }}
                className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-4 py-2 font-bold text-white"
              >
                <Plus className="h-3.5 w-3.5" /> Add AI Trigger
              </button>
            </div>

            <div className="space-y-2 pt-2">
              {kb.customEntries.map((entry) => (
                <div key={entry.id} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-indigo-600">{entry.keywords}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = {
                          ...kb,
                          customEntries: kb.customEntries.filter((c) => c.id !== entry.id),
                        };
                        setKb(updated);
                        updateKnowledgeBase(updated);
                      }}
                      className="text-rose-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1 font-bold">{entry.question}</p>
                  <p className="text-slate-500">{entry.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'faqs' && (
        <div className="space-y-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newFaqQ.trim() || !newFaqA.trim()) return;
              upsertFAQ({
                id: `faq-${Date.now()}`,
                question: newFaqQ.trim(),
                answer: newFaqA.trim(),
                category: newFaqCat,
                isPublished: true,
              });
              setNewFaqQ('');
              setNewFaqA('');
            }}
            className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs sm:grid-cols-12 dark:border-slate-800 dark:bg-slate-900"
          >
            <input
              required
              value={newFaqQ}
              onChange={(e) => setNewFaqQ(e.target.value)}
              placeholder="New FAQ Question"
              className="rounded-xl border px-3 py-2 sm:col-span-4 dark:border-slate-700 dark:bg-slate-800"
            />
            <input
              required
              value={newFaqA}
              onChange={(e) => setNewFaqA(e.target.value)}
              placeholder="FAQ Answer"
              className="rounded-xl border px-3 py-2 sm:col-span-5 dark:border-slate-700 dark:bg-slate-800"
            />
            <select
              value={newFaqCat}
              onChange={(e) => setNewFaqCat(e.target.value as FAQItem['category'])}
              className="rounded-xl border px-3 py-2 sm:col-span-2 dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="Sales & Pricing">Sales & Pricing</option>
              <option value="Warranty & Returns">Warranty & Returns</option>
              <option value="Repair & Service">Repair & Service</option>
              <option value="Delivery & Store">Delivery & Store</option>
            </select>
            <button type="submit" className="rounded-xl bg-indigo-600 px-3 py-2 font-bold text-white">
              Add FAQ
            </button>
          </form>

          <div className="space-y-2.5">
            {state.faqs.map((f) => (
              <div
                key={f.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700">
                    {f.category}
                  </span>
                  <p className="mt-1 font-bold text-slate-900 dark:text-white">{f.question}</p>
                  <p className="mt-0.5 text-slate-500">{f.answer}</p>
                </div>
                <button type="button" onClick={() => deleteFAQ(f.id)} className="text-rose-500">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'quickreplies' && (
        <div className="space-y-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newQrTitle.trim() || !newQrText.trim()) return;
              const qr: QuickReplyTemplate = {
                id: `qr-${Date.now()}`,
                title: newQrTitle.trim(),
                category: 'Greeting',
                text: newQrText.trim(),
              };
              upsertQuickReply(qr);
              setNewQrTitle('');
              setNewQrText('');
            }}
            className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <input
              required
              value={newQrTitle}
              onChange={(e) => setNewQrTitle(e.target.value)}
              placeholder="Shortcut Title"
              className="rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
            <input
              required
              value={newQrText}
              onChange={(e) => setNewQrText(e.target.value)}
              placeholder="Quick Reply Message Text"
              className="flex-1 rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
            <button type="submit" className="rounded-xl bg-emerald-600 px-4 py-2 font-bold text-white">
              Add Template
            </button>
          </form>

          <div className="grid gap-3 sm:grid-cols-2">
            {state.quickReplies.map((qr) => (
              <div
                key={qr.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{qr.title}</p>
                  <p className="mt-1 text-slate-500">{qr.text}</p>
                </div>
                <button type="button" onClick={() => deleteQuickReply(qr.id)} className="text-rose-500">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {(tab === 'ai' || tab === 'conversations') && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-950">
              <tr>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Intent / Tag</th>
                <th className="p-3.5">Preview</th>
                <th className="p-3.5">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {tab === 'ai'
                ? state.aiConversations.map((c) => (
                    <tr key={c.id}>
                      <td className="p-3.5 font-bold">{c.customerName}</td>
                      <td className="p-3.5">{c.intent} ({c.language})</td>
                      <td className="p-3.5 text-slate-500">{c.messages[0]?.text}</td>
                      <td className="p-3.5">{formatShortDate(c.startedAt)}</td>
                    </tr>
                  ))
                : state.whatsappConversations.map((w) => (
                    <tr key={w.id}>
                      <td className="p-3.5 font-bold">{w.customerName} ({w.phone})</td>
                      <td className="p-3.5">{w.tag} • {w.mode}</td>
                      <td className="p-3.5 text-slate-500">{w.messages[w.messages.length - 1]?.text}</td>
                      <td className="p-3.5">{formatShortDate(w.lastMessageAt)}</td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
