import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ImagePlus,
  Search,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { REPAIR_STATUS_STAGES, type RepairRequest } from '../../types';
import { formatINR, formatShortDate } from '../../utils/formatters';

export const RepairPortalPage: React.FC = () => {
  const { state, submitRepairBooking } = useShop();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<'book' | 'track'>(
    searchParams.get('tab') === 'track' ? 'track' : 'book'
  );

  // Booking Form State
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [brand, setBrand] = useState('Apple');
  const [model, setModel] = useState('');
  const [serviceCategory, setServiceCategory] = useState(
    state.serviceCategories[0]?.name || 'Display replacement'
  );
  const [problemDescription, setProblemDescription] = useState('');
  const [preferredDate, setPreferredDate] = useState(
    new Date(Date.now() + 86400000).toISOString().slice(0, 10)
  );
  const [deviceImage, setDeviceImage] = useState<string | undefined>(undefined);
  const [confirmedTicket, setConfirmedTicket] = useState<RepairRequest | null>(null);

  // Tracking State
  const [trackIdInput, setTrackIdInput] = useState(
    searchParams.get('id') || state.repairRequests[0]?.id || 'LEO-SRV-1041'
  );
  const [searchedId, setSearchedId] = useState(
    searchParams.get('id') || state.repairRequests[0]?.id || 'LEO-SRV-1041'
  );

  const trackedTicket = state.repairRequests.find(
    (r) => r.id.toUpperCase() === searchedId.trim().toUpperCase()
  );

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setDeviceImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !mobileNumber.trim() || !model.trim()) return;
    const created = submitRepairBooking({
      customerName: customerName.trim(),
      mobileNumber: mobileNumber.trim(),
      email: email.trim(),
      brand,
      model: model.trim(),
      serviceCategory,
      problemDescription: problemDescription.trim() || 'Requested inspection and repair estimate.',
      preferredDate,
      deviceImage,
    });
    setConfirmedTicket(created);
    setTrackIdInput(created.id);
    setSearchedId(created.id);
  };

  const currentStageIdx = trackedTicket
    ? REPAIR_STATUS_STAGES.indexOf(trackedTicket.status)
    : -1;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <Wrench className="h-3.5 w-3.5" /> LEO Express Care Service Lab
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
            Mobile Service & Repair Portal
          </h1>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setActiveTab('book')}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
              activeTab === 'book'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            Book a Repair
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('track')}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
              activeTab === 'track'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            Track Repair Status
          </button>
        </div>
      </div>

      {/* Service Categories Grid */}
      <section className="mt-8">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
          Certified Repair Services ({state.serviceCategories.filter((s) => s.isActive).length} Categories)
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {state.serviceCategories.filter((s) => s.isActive).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setServiceCategory(cat.name);
                setActiveTab('book');
                setConfirmedTicket(null);
              }}
              className={`flex flex-col rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 ${
                serviceCategory === cat.name && activeTab === 'book'
                  ? 'border-indigo-500 bg-indigo-50/60 ring-2 ring-indigo-500/20 dark:bg-indigo-950/30'
                  : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-white">{cat.name}</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  From {formatINR(cat.startingPrice)}
                </span>
              </div>
              <p className="mt-1.5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                {cat.description}
              </p>
              <div className="mt-3 flex items-center gap-3 text-[11px] font-semibold text-slate-500">
                <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {cat.estimatedTime}</span>
                <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-emerald-500" /> {cat.warrantyPeriod}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Main Booking OR Tracking Panel */}
      {activeTab === 'book' ? (
        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          {confirmedTicket ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mx-auto max-w-xl py-6 text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h2 className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">
                Service Booking Confirmed!
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Your repair request has been saved locally and synced with the Admin Repair Board.
              </p>
              <div className="mt-5 rounded-2xl border border-indigo-200 bg-indigo-50 p-5 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                  Unique Service Request ID
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                  {confirmedTicket.id}
                </p>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                  Device: {confirmedTicket.brand} {confirmedTicket.model} • {confirmedTicket.serviceCategory} • Est. Start {formatINR(confirmedTicket.estimatedCharge)}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('track')}
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
                >
                  Track Live Status
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedTicket(null);
                    setModel('');
                    setProblemDescription('');
                    setDeviceImage(undefined);
                  }}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Submit Another Request
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleBookSubmit} className="space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Book Express Repair Service
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Fill in your device details to generate a live Service Request ID (`LEO-SRV-XXXX`).
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Customer Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Priya Dharshini"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Mobile Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="+91 98400 12345"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya@example.in"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Mobile Brand *
                  </label>
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    {state.brands.map((b) => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Mobile Model *
                  </label>
                  <input
                    required
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    placeholder="e.g. iPhone 15 Pro"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Service Category *
                  </label>
                  <select
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    {state.serviceCategories.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Preferred Service Date *
                  </label>
                  <input
                    required
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-12">
                <div className="sm:col-span-8">
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Problem Description *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={problemDescription}
                    onChange={(e) => setProblemDescription(e.target.value)}
                    placeholder="Describe the issue (e.g., screen flickering, battery draining fast, water spill)..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Optional Device Photo
                  </label>
                  <label className="flex h-[88px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 text-center hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800">
                    {deviceImage ? (
                      <img src={deviceImage} alt="Uploaded preview" className="h-16 w-auto rounded object-contain" />
                    ) : (
                      <>
                        <ImagePlus className="h-5 w-5 text-slate-400" />
                        <span className="mt-1 text-[11px] font-medium text-slate-500">
                          Click to attach device photo
                        </span>
                      </>
                    )}
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-700"
                >
                  Generate Service Request ID
                </button>
              </div>
            </form>
          )}
        </section>
      ) : (
        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Live 8-Stage Repair Status Tracker
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Enter your Service Request ID or click a demo ticket below to inspect live progress.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchedId(trackIdInput);
              }}
              className="flex items-center gap-2"
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={trackIdInput}
                  onChange={(e) => setTrackIdInput(e.target.value)}
                  placeholder="LEO-SRV-1041"
                  className="rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 font-mono text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
              >
                Track
              </button>
            </form>
          </div>

          {/* Quick Demo Ticket Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase text-slate-400">Sample Tickets:</span>
            {state.repairRequests.slice(0, 6).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setTrackIdInput(r.id);
                  setSearchedId(r.id);
                }}
                className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
                  searchedId.toUpperCase() === r.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {r.id} ({r.status.split(' ')[0]})
              </button>
            ))}
          </div>

          {!trackedTicket ? (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-700">
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                No repair request found for ID "{searchedId}"
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Check the ticket ID or pick one of the sample tickets above.
              </p>
            </div>
          ) : (
            <div className="mt-8 space-y-8">
              {/* Ticket Summary Header */}
              <div className="grid gap-4 rounded-2xl bg-slate-50 p-5 sm:grid-cols-4 dark:bg-slate-800/60">
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-400">Ticket & Device</p>
                  <p className="mt-1 font-mono text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                    {trackedTicket.id}
                  </p>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {trackedTicket.brand} {trackedTicket.model}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-400">Customer & Service</p>
                  <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                    {trackedTicket.customerName}
                  </p>
                  <p className="text-xs text-slate-500">{trackedTicket.serviceCategory}</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-400">Charges & Approval</p>
                  <p className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                    {formatINR(trackedTicket.finalCharge ?? trackedTicket.estimatedCharge)}
                  </p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400">
                    Approval: {trackedTicket.customerApproval}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-400">Est. Completion</p>
                  <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                    {formatShortDate(trackedTicket.estimatedCompletionDate)}
                  </p>
                  <span className="mt-1 inline-block rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {trackedTicket.status}
                  </span>
                </div>
              </div>

              {/* Animated 8-Stage Visual Timeline */}
              <div>
                <h3 className="mb-4 text-sm font-bold text-slate-900 dark:text-white">
                  8-Stage Repair Progress Timeline
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                  {REPAIR_STATUS_STAGES.map((stage, idx) => {
                    const isDone = idx < currentStageIdx;
                    const isCurrent = idx === currentStageIdx;
                    return (
                      <motion.div
                        key={stage}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`relative rounded-2xl border p-3 text-center transition-all ${
                          isCurrent
                            ? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                            : isDone
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/40'
                        }`}
                      >
                        <div
                          className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold ${
                            isCurrent
                              ? 'bg-white text-indigo-600'
                              : isDone
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 text-slate-500 dark:bg-slate-700'
                          }`}
                        >
                          {isDone ? '✓' : idx + 1}
                        </div>
                        <p className="mt-2 text-[11px] font-bold leading-tight">{stage}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Technician Notes & History */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Technician Bench Notes
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                    {trackedTicket.technicianNotes}
                  </p>
                  <p className="mt-3 text-xs text-slate-500">
                    Reported Problem: {trackedTicket.problemDescription}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Activity Log
                  </p>
                  <div className="mt-2 max-h-40 space-y-2 overflow-y-auto pr-1">
                    {[...trackedTicket.history].reverse().map((h, i) => (
                      <div key={i} className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2 text-xs last:border-0 dark:border-slate-800">
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white">{h.stage}</span>
                          <p className="text-[11px] text-slate-500">{h.note}</p>
                        </div>
                        <span className="shrink-0 text-[10px] text-slate-400">
                          {formatShortDate(h.timestamp)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
