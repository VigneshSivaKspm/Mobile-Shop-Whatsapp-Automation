import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, Award, Plus, Sparkles, Trash2, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import type { MobileProduct } from '../../types';
import { formatINR } from '../../utils/formatters';

export const ComparePage: React.FC = () => {
  const { state, toggleCompare, clearCompare } = useShop();

  const comparedPhones: MobileProduct[] = useMemo(
    () =>
      state.compareIds
        .map((id) => state.products.find((p) => p.id === id))
        .filter((p): p is MobileProduct => Boolean(p)),
    [state.compareIds, state.products]
  );

  const availableToAdd = state.products.filter(
    (p) => p.isPublished && !state.compareIds.includes(p.id)
  );

  // Rule-based winners
  const lowestPriceId = useMemo(() => {
    if (comparedPhones.length < 2) return null;
    return [...comparedPhones].sort(
      (a, b) => a.variants[0].sellingPrice - b.variants[0].sellingPrice
    )[0]?.id;
  }, [comparedPhones]);

  const bestCameraId = useMemo(() => {
    if (comparedPhones.length < 2) return null;
    return [...comparedPhones].sort((a, b) => b.specs.cameraScore - a.specs.cameraScore)[0]?.id;
  }, [comparedPhones]);

  const bestBatteryId = useMemo(() => {
    if (comparedPhones.length < 2) return null;
    return [...comparedPhones].sort(
      (a, b) => b.specs.batteryCapacity - a.specs.batteryCapacity
    )[0]?.id;
  }, [comparedPhones]);

  const bestGamingId = useMemo(() => {
    if (comparedPhones.length < 2) return null;
    const score = (p: MobileProduct) =>
      (p.specs.processorTier === 'Flagship' ? 50 : p.specs.processorTier === 'Upper-Mid' ? 30 : 10) +
      (parseInt(p.specs.refreshRate, 10) || 60) * 0.25 +
      (p.category === 'Gaming' ? 15 : 0);
    return [...comparedPhones].sort((a, b) => score(b) - score(a))[0]?.id;
  }, [comparedPhones]);

  const bestRamId = useMemo(() => {
    if (comparedPhones.length < 2) return null;
    return [...comparedPhones].sort(
      (a, b) => parseInt(b.variants[0].ram, 10) - parseInt(a.variants[0].ram, 10)
    )[0]?.id;
  }, [comparedPhones]);

  const rows: Array<{
    label: string;
    winnerId?: string | null;
    render: (p: MobileProduct) => string;
  }> = [
    { label: 'Starting Price', winnerId: lowestPriceId, render: (p) => formatINR(p.variants[0].sellingPrice) },
    { label: 'Processor', winnerId: bestGamingId, render: (p) => p.specs.processor },
    { label: 'RAM (Base)', winnerId: bestRamId, render: (p) => p.variants.map((v) => v.ram).join(' / ') },
    { label: 'Storage Options', render: (p) => p.variants.map((v) => v.storage).join(' / ') },
    { label: 'Display', render: (p) => `${p.specs.displaySize} ${p.specs.displayType}` },
    { label: 'Refresh Rate', render: (p) => p.specs.refreshRate },
    { label: 'Camera', winnerId: bestCameraId, render: (p) => `${p.specs.rearCamera} (Front: ${p.specs.frontCamera})` },
    { label: 'Battery Capacity', winnerId: bestBatteryId, render: (p) => `${p.specs.batteryCapacity} mAh` },
    { label: 'Charging Speed', render: (p) => p.specs.chargingSpeed },
    { label: 'Operating System', render: (p) => p.specs.os },
    { label: 'Connectivity', render: (p) => `${p.specs.connectivity} • ${p.specs.connectivityDetails}` },
    { label: 'Warranty', render: (p) => p.specs.warranty },
  ];

  const getPhoneName = (id: string | null | undefined) => {
    const p = comparedPhones.find((c) => c.id === id);
    return p ? `${p.brand} ${p.model}` : '—';
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Side-by-Side Spec Analyzer
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
            Compare Smartphones ({comparedPhones.length}/4)
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {comparedPhones.length < 4 && (
            <div className="flex items-center gap-2">
              <Plus className="h-4 w-4 text-indigo-600" />
              <select
                value=""
                onChange={(e) => {
                  if (e.target.value) toggleCompare(e.target.value);
                }}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                <option value="">+ Add smartphone to compare...</option>
                {availableToAdd.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.brand} {p.model} ({formatINR(p.variants[0].sellingPrice)})
                  </option>
                ))}
              </select>
            </div>
          )}

          {comparedPhones.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear All
            </button>
          )}
        </div>
      </div>

      {comparedPhones.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <ArrowLeftRight className="mx-auto h-10 w-10 text-indigo-500" />
          <h2 className="mt-3 text-xl font-bold">Select up to 4 phones to compare</h2>
          <p className="mt-1 text-sm text-slate-500">
            Use the dropdown above or tap the Compare icon on any smartphone card.
          </p>
          <Link
            to="/mobiles"
            className="mt-5 inline-flex rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white"
          >
            Browse Mobile Catalogue
          </Link>
        </div>
      ) : (
        <>
          {/* Rule-based Recommendation Banner */}
          {comparedPhones.length >= 2 && (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/40">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" /> Best Value Pick
                </p>
                <p className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                  {getPhoneName(lowestPriceId)}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">Most budget-friendly starting price</p>
              </div>
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  <Award className="h-3.5 w-3.5" /> Best Camera Optics
                </p>
                <p className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                  {getPhoneName(bestCameraId)}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">Highest rear/portrait imaging score</p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900 dark:bg-amber-950/40">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  <Award className="h-3.5 w-3.5" /> Best Gaming & Speed
                </p>
                <p className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                  {getPhoneName(bestGamingId)}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">Top processor tier & refresh rate</p>
              </div>
              <div className="rounded-2xl border border-cyan-200 bg-cyan-50/70 p-4 dark:border-cyan-900 dark:bg-cyan-950/40">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                  <Award className="h-3.5 w-3.5" /> Best Battery Backup
                </p>
                <p className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                  {getPhoneName(bestBatteryId)}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">Largest battery mAh capacity</p>
              </div>
            </div>
          )}

          {/* Comparison Table */}
          <div className="mt-6 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className="w-48 p-5 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Specification
                  </th>
                  {comparedPhones.map((phone) => (
                    <th key={phone.id} className="relative p-5 align-top">
                      <button
                        type="button"
                        onClick={() => toggleCompare(phone.id)}
                        aria-label={`Remove ${phone.model}`}
                        className="absolute right-3 top-3 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-800"
                      >
                        <X className="h-4 w-4" />
                      </button>
                      <Link to={`/mobiles/${phone.id}`} className="block text-center">
                        <img
                          src={phone.images[0]}
                          alt={phone.model}
                          className="mx-auto h-32 w-32 object-contain"
                        />
                        <span className="mt-2 block text-[11px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                          {phone.brand}
                        </span>
                        <span className="block text-sm font-extrabold text-slate-900 dark:text-white">
                          {phone.model}
                        </span>
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {rows.map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                    <td className="p-4 text-xs font-bold text-slate-600 dark:text-slate-400">
                      {row.label}
                    </td>
                    {comparedPhones.map((phone) => {
                      const isWinner = row.winnerId === phone.id;
                      return (
                        <td key={phone.id} className="p-4 text-xs font-medium text-slate-800 dark:text-slate-200">
                          <div
                            className={`rounded-xl p-2.5 ${
                              isWinner
                                ? 'border border-emerald-200 bg-emerald-50/80 font-bold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                                : ''
                            }`}
                          >
                            {isWinner && (
                              <span className="mb-1 inline-block rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                                TOP PICK
                              </span>
                            )}
                            <div>{row.render(phone)}</div>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};
