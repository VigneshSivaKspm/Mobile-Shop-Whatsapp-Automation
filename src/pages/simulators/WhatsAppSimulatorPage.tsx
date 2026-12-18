import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Bot,
  ImagePlus,
  MessageSquare,
  Package,
  Plus,
  Search,
  Send,
  Sparkles,
  UserCheck,
  Wrench,
  Zap,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import type { ChatMessage, WhatsAppConversation } from '../../types';
import { generateSimulatedAIReply } from '../../utils/aiEngine';
import { formatINR, formatTime } from '../../utils/formatters';

export const WhatsAppSimulatorPage: React.FC = () => {
  const {
    state,
    sendWhatsAppMessage,
    createWhatsAppConversation,
    toggleWhatsAppMode,
    markWhatsAppRead,
  } = useShop();
  const [searchParams] = useSearchParams();
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [selectedConvId, setSelectedConvId] = useState<string>(
    searchParams.get('conv') || state.whatsappConversations[0]?.id || ''
  );
  const [search, setSearch] = useState('');
  const [filterTag, setFilterTag] = useState<'All' | WhatsAppConversation['tag'] | 'Unread'>('All');
  const [messageText, setMessageText] = useState('');
  const [showCatalogPicker, setShowCatalogPicker] = useState(false);
  const [showRepairPicker, setShowRepairPicker] = useState(false);
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [newCustomerName, setNewCustomerName] = useState('');
  const [newCustomerPhone, setNewCustomerPhone] = useState('');
  const [pendingAttachment, setPendingAttachment] = useState<string | undefined>(undefined);

  const filteredConversations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.whatsappConversations.filter((c) => {
      if (filterTag === 'Unread' && c.unreadCount === 0) return false;
      if (filterTag !== 'All' && filterTag !== 'Unread' && c.tag !== filterTag) return false;
      if (q && !`${c.customerName} ${c.phone} ${c.tag}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [state.whatsappConversations, search, filterTag]);

  const activeConv =
    state.whatsappConversations.find((c) => c.id === selectedConvId) ||
    filteredConversations[0] ||
    state.whatsappConversations[0];

  useEffect(() => {
    if (activeConv && activeConv.unreadCount > 0) {
      markWhatsAppRead(activeConv.id);
    }
  }, [activeConv, markWhatsAppRead]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages.length]);

  const handleSendAgentReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConv || (!messageText.trim() && !pendingAttachment)) return;

    sendWhatsAppMessage(activeConv.id, {
      id: `wa-agent-${Date.now()}`,
      sender: 'agent',
      text: messageText.trim() || 'Shared an attachment from LEO Mobile Shop.',
      attachmentImage: pendingAttachment,
      timestamp: new Date().toISOString(),
    });
    setMessageText('');
    setPendingAttachment(undefined);
  };

  const handleGenerateAIReply = () => {
    if (!activeConv) return;
    const lastUserMsg = [...activeConv.messages].reverse().find((m) => m.sender === 'user');
    const prompt = lastUserMsg?.text || 'Best 5G mobile under ₹30,000';
    const aiReply = generateSimulatedAIReply(prompt, state);
    sendWhatsAppMessage(activeConv.id, {
      ...aiReply,
      id: `wa-ai-${Date.now()}`,
    });
  };

  const handleSimulateIncomingCustomer = () => {
    if (!activeConv) return;
    const sampleIncoming = [
      'Hi, can you suggest a good 5G camera phone under ₹30,000?',
      '15000 kulla nalla battery phone irukka?',
      'What is the screen replacement cost for iPhone 15?',
      'Is OnePlus 13R available for today pickup?',
    ];
    const picked = sampleIncoming[activeConv.messages.length % sampleIncoming.length];
    const incomingMsg: ChatMessage = {
      id: `wa-in-${Date.now()}`,
      sender: 'user',
      text: picked,
      timestamp: new Date().toISOString(),
    };
    sendWhatsAppMessage(activeConv.id, incomingMsg, activeConv.mode === 'Manual');

    if (activeConv.mode === 'Auto AI') {
      setTimeout(() => {
        const autoReply = generateSimulatedAIReply(picked, state);
        sendWhatsAppMessage(activeConv.id, { ...autoReply, id: `wa-auto-${Date.now()}` });
      }, 500);
    }
  };

  const handleShareProduct = (productId: string) => {
    if (!activeConv) return;
    const prod = state.products.find((p) => p.id === productId);
    if (!prod) return;
    sendWhatsAppMessage(activeConv.id, {
      id: `wa-prod-${Date.now()}`,
      sender: 'agent',
      text: `Sharing ${prod.brand} ${prod.model} (${prod.variants[0].ram}/${prod.variants[0].storage}) — Demo Price ${formatINR(prod.variants[0].sellingPrice)}. Reply to reserve or book an exchange demo!`,
      recommendedProductIds: [prod.id],
      timestamp: new Date().toISOString(),
    });
    setShowCatalogPicker(false);
  };

  const handleShareRepairUpdate = (repairId: string) => {
    if (!activeConv) return;
    const rep = state.repairRequests.find((r) => r.id === repairId);
    if (!rep) return;
    sendWhatsAppMessage(activeConv.id, {
      id: `wa-rep-${Date.now()}`,
      sender: 'agent',
      text: `Repair Status Update for ${rep.id} (${rep.brand} ${rep.model}): Currently at "${rep.status}". Estimated charge: ${formatINR(rep.estimatedCharge)}. Notes: ${rep.technicianNotes}`,
      repairReferenceId: rep.id,
      timestamp: new Date().toISOString(),
    });
    setShowRepairPicker(false);
  };

  const handleImageAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPendingAttachment(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const matchingCustomer = activeConv
    ? state.customers.find(
        (c) => c.name === activeConv.customerName || c.phone === activeConv.phone
      )
    : undefined;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
      {/* Top Info Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 dark:border-emerald-900 dark:bg-emerald-950/30">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            Business Messaging Hub • Frontend Demo Simulator (No Real WhatsApp API)
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Test Auto-AI vs Manual replies, share live products, send repair status cards, and simulate incoming customer messages.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowNewChatModal(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" /> New Demo Chat
        </button>
      </div>

      {/* 3-Pane Business Messaging Layout */}
      <div className="grid h-[700px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
        {/* Left: Conversations List */}
        <div className="flex flex-col border-r border-slate-200 lg:col-span-3 dark:border-slate-800">
          <div className="border-b border-slate-200 p-3.5 dark:border-slate-800">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customer or phone..."
                className="w-full rounded-xl bg-slate-100 py-2 pl-9 pr-3 text-xs outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1">
              {(['All', 'Unread', 'Sales', 'Repair', 'Accessory'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilterTag(t)}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    filterTag === t
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
            {filteredConversations.map((conv) => {
              const lastMsg = conv.messages[conv.messages.length - 1];
              const isSelected = activeConv?.id === conv.id;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => setSelectedConvId(conv.id)}
                  className={`flex w-full items-start gap-3 p-3.5 text-left transition-colors ${
                    isSelected
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white dark:bg-indigo-600">
                    {conv.avatarInitials}
                    <span
                      className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-slate-900 ${
                        conv.isOnline ? 'bg-emerald-500' : 'bg-slate-400'
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        {conv.customerName}
                      </p>
                      <span className="text-[10px] text-slate-400">{formatTime(conv.lastMessageAt)}</span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {lastMsg?.text}
                    </p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {conv.tag} • {conv.mode}
                      </span>
                      {conv.unreadCount > 0 && (
                        <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center: Active Chat Stream */}
        {activeConv ? (
          <div className="flex flex-col border-r border-slate-200 lg:col-span-6 dark:border-slate-800">
            {/* Chat Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                  {activeConv.avatarInitials}
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {activeConv.customerName}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {activeConv.phone} •{' '}
                    <span className={activeConv.isOnline ? 'text-emerald-600 font-semibold' : ''}>
                      {activeConv.isOnline ? 'Online (Simulated)' : 'Offline'}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleWhatsAppMode(activeConv.id)}
                  className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-bold ${
                    activeConv.mode === 'Auto AI'
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {activeConv.mode === 'Auto AI' ? <Bot className="h-3.5 w-3.5" /> : <UserCheck className="h-3.5 w-3.5" />}
                  {activeConv.mode} Mode
                </button>
                <button
                  type="button"
                  onClick={handleSimulateIncomingCustomer}
                  className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                >
                  <Zap className="h-3.5 w-3.5" /> Simulate Incoming
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3.5 overflow-y-auto bg-slate-50/70 p-4 dark:bg-slate-950/40">
              {activeConv.messages.map((m) => {
                const isCustomer = m.sender === 'user';
                return (
                  <div
                    key={m.id}
                    className={`flex flex-col ${isCustomer ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed shadow-sm whitespace-pre-line ${
                        isCustomer
                          ? 'border border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                          : m.sender === 'assistant'
                          ? 'bg-indigo-600 text-white'
                          : 'bg-emerald-600 text-white'
                      }`}
                    >
                      <div className="mb-1 text-[10px] font-bold opacity-75">
                        {isCustomer
                          ? activeConv.customerName
                          : m.sender === 'assistant'
                          ? 'LEO Demo AI Auto-Reply'
                          : 'Store Advisor (Manual)'}
                      </div>
                      {m.attachmentImage && (
                        <img
                          src={m.attachmentImage}
                          alt="Attachment"
                          className="mb-2 max-h-40 rounded-xl object-contain"
                        />
                      )}
                      <div>{m.text}</div>

                      {m.recommendedProductIds && m.recommendedProductIds.length > 0 && (
                        <div className="mt-2 space-y-1.5">
                          {m.recommendedProductIds.map((pid) => {
                            const prod = state.products.find((p) => p.id === pid);
                            if (!prod) return null;
                            return (
                              <Link
                                key={pid}
                                to={`/mobiles/${prod.id}`}
                                className="flex items-center gap-2 rounded-xl bg-white/95 p-2 text-slate-900 hover:bg-white"
                              >
                                <img src={prod.images[0]} alt={prod.model} className="h-10 w-10 object-contain" />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-[11px] font-bold">{prod.brand} {prod.model}</p>
                                  <p className="text-[10px] font-extrabold text-indigo-600">
                                    {formatINR(prod.variants[0].sellingPrice)}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                    <span className="mt-1 text-[10px] text-slate-400">{formatTime(m.timestamp)}</span>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Replies Strip */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-slate-200 px-3 py-2 dark:border-slate-800">
              {state.quickReplies.map((qr) => (
                <button
                  key={qr.id}
                  type="button"
                  onClick={() => setMessageText(qr.text)}
                  className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-600 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {qr.title}
                </button>
              ))}
            </div>

            {/* Composer & Action Tools */}
            <div className="border-t border-slate-200 p-3 dark:border-slate-800">
              {pendingAttachment && (
                <div className="mb-2 flex items-center gap-2 rounded-xl bg-slate-100 p-2 dark:bg-slate-800">
                  <img src={pendingAttachment} alt="Preview" className="h-12 w-12 rounded object-cover" />
                  <span className="text-xs font-semibold">Image attached</span>
                  <button
                    type="button"
                    onClick={() => setPendingAttachment(undefined)}
                    className="ml-auto text-xs font-bold text-rose-600"
                  >
                    Remove
                  </button>
                </div>
              )}

              <div className="mb-2 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={handleGenerateAIReply}
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
                >
                  <Sparkles className="h-3 w-3" /> AI Smart Reply
                </button>
                <button
                  type="button"
                  onClick={() => setShowCatalogPicker(true)}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Package className="h-3 w-3" /> Share Product
                </button>
                <button
                  type="button"
                  onClick={() => setShowRepairPicker(true)}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Wrench className="h-3 w-3" /> Share Repair Update
                </button>
                <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200">
                  <ImagePlus className="h-3 w-3" /> Image
                  <input type="file" accept="image/*" onChange={handleImageAttach} className="hidden" />
                </label>
              </div>

              <form onSubmit={handleSendAgentReply} className="flex items-center gap-2">
                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Type a manual reply or pick a quick reply above..."
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <Send className="h-3.5 w-3.5" /> Send
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center lg:col-span-6">
            <p className="text-sm text-slate-500">Select a conversation</p>
          </div>
        )}

        {/* Right: Customer Context Panel */}
        <aside className="hidden flex-col overflow-y-auto p-4 lg:col-span-3 lg:flex">
          {activeConv && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-center dark:border-slate-800 dark:bg-slate-800/40">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-base font-extrabold text-white">
                  {activeConv.avatarInitials}
                </div>
                <h3 className="mt-2.5 text-sm font-extrabold text-slate-900 dark:text-white">
                  {activeConv.customerName}
                </h3>
                <p className="text-xs text-slate-500">{activeConv.phone}</p>
                <div className="mt-2 inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  {matchingCustomer?.segment || activeConv.tag} Customer
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 text-xs dark:border-slate-800">
                <p className="font-bold uppercase tracking-wider text-slate-400">Profile Summary</p>
                <div className="mt-2.5 space-y-2 text-slate-600 dark:text-slate-300">
                  <div className="flex justify-between">
                    <span>City</span>
                    <span className="font-bold">{matchingCustomer?.city || 'Chennai'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Preferred Brand</span>
                    <span className="font-bold">{matchingCustomer?.preferredBrand || 'Apple / Samsung'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Enquiries</span>
                    <span className="font-bold">{matchingCustomer?.totalEnquiries ?? 2}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Repairs Logged</span>
                    <span className="font-bold">{matchingCustomer?.totalRepairs ?? 1}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 text-xs dark:border-slate-800">
                <p className="font-bold uppercase tracking-wider text-slate-400">Quick Shortcuts</p>
                <div className="mt-2.5 space-y-2">
                  <Link
                    to="/mobiles"
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 font-semibold hover:bg-slate-100 dark:bg-slate-800"
                  >
                    <span>Browse Mobile Catalogue</span>
                    <MessageSquare className="h-3.5 w-3.5 text-indigo-500" />
                  </Link>
                  <Link
                    to="/repairs?tab=track"
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 font-semibold hover:bg-slate-100 dark:bg-slate-800"
                  >
                    <span>Repair Status Tracker</span>
                    <Wrench className="h-3.5 w-3.5 text-emerald-500" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Share Product Modal */}
      {showCatalogPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[80vh] w-full max-w-lg overflow-hidden rounded-2xl bg-white p-5 shadow-xl dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">Share Smartphone Card in Chat</h3>
              <button type="button" onClick={() => setShowCatalogPicker(false)} className="text-xs font-bold text-slate-500">
                Close
              </button>
            </div>
            <div className="mt-3 max-h-96 space-y-2 overflow-y-auto">
              {state.products.slice(0, 20).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleShareProduct(p.id)}
                  className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-2.5 text-left hover:border-emerald-400 dark:border-slate-700"
                >
                  <img src={p.images[0]} alt={p.model} className="h-10 w-10 object-contain" />
                  <div className="flex-1">
                    <p className="text-xs font-bold">{p.brand} {p.model}</p>
                    <p className="text-[11px] text-slate-500">{p.variants[0].ram}/{p.variants[0].storage}</p>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-600">{formatINR(p.variants[0].sellingPrice)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Share Repair Update Modal */}
      {showRepairPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[80vh] w-full max-w-lg overflow-hidden rounded-2xl bg-white p-5 shadow-xl dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">Send Live Repair Ticket Update</h3>
              <button type="button" onClick={() => setShowRepairPicker(false)} className="text-xs font-bold text-slate-500">
                Close
              </button>
            </div>
            <div className="mt-3 max-h-96 space-y-2 overflow-y-auto">
              {state.repairRequests.slice(0, 12).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleShareRepairUpdate(r.id)}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-3 text-left hover:border-emerald-400 dark:border-slate-700"
                >
                  <div>
                    <p className="font-mono text-xs font-bold text-indigo-600">{r.id}</p>
                    <p className="text-xs font-bold">{r.brand} {r.model} — {r.customerName}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                    {r.status}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* New Demo Chat Modal */}
      {showNewChatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newCustomerName.trim() || !newCustomerPhone.trim()) return;
              const id = createWhatsAppConversation(newCustomerName.trim(), newCustomerPhone.trim(), 'Sales');
              setSelectedConvId(id);
              setNewCustomerName('');
              setNewCustomerPhone('');
              setShowNewChatModal(false);
            }}
            className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl dark:bg-slate-900"
          >
            <h3 className="text-base font-bold">Start New Demo Conversation</h3>
            <div className="mt-4 space-y-3">
              <input
                required
                type="text"
                value={newCustomerName}
                onChange={(e) => setNewCustomerName(e.target.value)}
                placeholder="Customer Name"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
              <input
                required
                type="tel"
                value={newCustomerPhone}
                onChange={(e) => setNewCustomerPhone(e.target.value)}
                placeholder="+91 98400 12345"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowNewChatModal(false)}
                className="rounded-xl border px-3 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white"
              >
                Create Chat
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
