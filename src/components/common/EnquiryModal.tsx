import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageSquare, Send, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { formatINR } from '../../utils/formatters';

interface EnquiryTarget {
  id?: string;
  name: string;
  brand?: string;
  price?: number;
}

interface EnquiryModalProps {
  target: EnquiryTarget | null;
  onClose: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({ target, onClose }) => {
  const { submitEnquiry, createWhatsAppConversation, sendWhatsAppMessage } = useShop();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [source, setSource] = useState<'Website' | 'WhatsApp Simulator'>('Website');
  const [message, setMessage] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (!target) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;

    const created = submitEnquiry({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim() || undefined,
      productId: target.id,
      productName: target.name,
      brand: target.brand,
      budget: target.price,
      source,
      message: message.trim() || `Interested in ${target.name}. Please share exchange & EMI options.`,
    });

    if (source === 'WhatsApp Simulator') {
      const convId = createWhatsAppConversation(customerName.trim(), customerPhone.trim(), 'Sales');
      sendWhatsAppMessage(
        convId,
        {
          id: `wa-u-${Date.now()}`,
          sender: 'user',
          text: `Hi LEO Mobile Shop! I want to enquire about ${target.name}. ${message.trim()}`,
          timestamp: new Date().toISOString(),
        },
        false
      );
      sendWhatsAppMessage(
        convId,
        {
          id: `wa-a-${Date.now() + 1}`,
          sender: 'assistant',
          text: `Vanakkam ${customerName.trim()}! Thanks for your enquiry (${created.id}) for ${target.name}. Instant exchange bonus & 0% EMI options are available today!`,
          timestamp: new Date().toISOString(),
          recommendedProductIds: target.id ? [target.id] : undefined,
        },
        false
      );
    }

    setSubmittedId(created.id);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>

          {submittedId ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                Enquiry Logged! ({submittedId})
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Saved to local demo CRM for <strong>{target.name}</strong>. You can view it in the Admin Enquiries module or continue in the WhatsApp Simulator.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/whatsapp-simulator');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  <MessageSquare className="h-4 w-4" />
                  Open WhatsApp Simulator
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="pr-8">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Demo Product Enquiry
                </span>
                <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  {target.name}
                </h3>
                {target.price && (
                  <p className="mt-0.5 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    Demo Price: {formatINR(target.price)}
                  </p>
                )}
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Karthik Raja"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98400 12345"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="name@example.in"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Enquiry Channel
                    </label>
                    <select
                      value={source}
                      onChange={(e) => setSource(e.target.value as 'Website' | 'WhatsApp Simulator')}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      <option value="Website">Website Enquiry Form</option>
                      <option value="WhatsApp Simulator">WhatsApp Simulator Chat</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Questions / Exchange Details
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about storage variants, EMI, exchange value, or store pickup..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                  >
                    <Send className="h-4 w-4" />
                    Submit Demo Enquiry
                  </button>
                </div>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
