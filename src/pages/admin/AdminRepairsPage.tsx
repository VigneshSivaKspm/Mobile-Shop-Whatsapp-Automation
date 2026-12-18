import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Kanban, Search, Table as TableIcon, Wrench, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import {
  REPAIR_STATUS_STAGES,
  type RepairRequest,
  type RepairStatusStage,
} from '../../types';
import { formatINR, formatShortDate } from '../../utils/formatters';

export const AdminRepairsPage: React.FC = () => {
  const { state, updateRepairStatus, upsertServiceCategory } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'requests';

  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table');
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState<'All' | RepairStatusStage>('All');
  const [selectedRepair, setSelectedRepair] = useState<RepairRequest | null>(null);

  const [notesInput, setNotesInput] = useState('');
  const [estChargeInput, setEstChargeInput] = useState(0);
  const [finalChargeInput, setFinalChargeInput] = useState<number | undefined>(undefined);
  const [estDateInput, setEstDateInput] = useState('');
  const [approvalInput, setApprovalInput] = useState<RepairRequest['customerApproval']>('Pending');
  const [stageInput, setStageInput] = useState<RepairStatusStage>('Request Submitted');

  const openInspector = (r: RepairRequest) => {
    setSelectedRepair(r);
    setNotesInput(r.technicianNotes);
    setEstChargeInput(r.estimatedCharge);
    setFinalChargeInput(r.finalCharge);
    setEstDateInput(r.estimatedCompletionDate);
    setApprovalInput(r.customerApproval);
    setStageInput(r.status);
  };

  const filteredRepairs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.repairRequests.filter((r) => {
      if (tab === 'completed' && r.status !== 'Completed') return false;
      if (stageFilter !== 'All' && r.status !== stageFilter) return false;
      if (q && !`${r.id} ${r.customerName} ${r.brand} ${r.model} ${r.serviceCategory}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [state.repairRequests, tab, stageFilter, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Synced Live with Customer Repair Tracker
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            Repair & Service Management
          </h1>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
              viewMode === 'table' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <TableIcon className="h-3.5 w-3.5" /> Table View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('kanban')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
              viewMode === 'kanban' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Kanban className="h-3.5 w-3.5" /> Kanban Board
          </button>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3 dark:border-slate-800">
        {[
          { id: 'requests', label: `All Requests (${state.repairRequests.length})` },
          { id: 'completed', label: 'Completed Repairs' },
          { id: 'categories', label: 'Service Categories & Pricing' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSearchParams({ tab: t.id })}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold ${
              tab === t.id || (t.id === 'requests' && !['completed', 'categories', 'pricing'].includes(tab))
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'categories' || tab === 'pricing' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {state.serviceCategories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold">{cat.name}</h3>
                <span className="text-xs font-extrabold text-indigo-600">
                  From {formatINR(cat.startingPrice)}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{cat.description}</p>
              <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                <input
                  type="number"
                  value={cat.startingPrice}
                  onChange={(e) =>
                    upsertServiceCategory({ ...cat, startingPrice: Number(e.target.value) })
                  }
                  className="w-28 rounded-lg border border-slate-200 px-2 py-1 font-bold dark:border-slate-700 dark:bg-slate-800"
                />
                <button
                  type="button"
                  onClick={() => upsertServiceCategory({ ...cat, isActive: !cat.isActive })}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    cat.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {cat.isActive ? 'Active' : 'Disabled'}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search LEO-SRV ID, customer, model..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value as typeof stageFilter)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="All">All 8 Stages</option>
              {REPAIR_STATUS_STAGES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {viewMode === 'table' ? (
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <table className="w-full min-w-[920px] text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-950">
                  <tr>
                    <th className="p-3.5">Ticket ID</th>
                    <th className="p-3.5">Customer</th>
                    <th className="p-3.5">Device & Issue</th>
                    <th className="p-3.5">Est. / Final Charge</th>
                    <th className="p-3.5">Approval</th>
                    <th className="p-3.5">Live Stage</th>
                    <th className="p-3.5 text-right">Manage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredRepairs.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="p-3.5 font-mono font-extrabold text-indigo-600">{r.id}</td>
                      <td className="p-3.5">
                        <p className="font-bold">{r.customerName}</p>
                        <p className="text-[11px] text-slate-500">{r.mobileNumber}</p>
                      </td>
                      <td className="p-3.5">
                        <p className="font-bold">{r.brand} {r.model}</p>
                        <p className="text-[11px] text-slate-500">{r.serviceCategory}</p>
                      </td>
                      <td className="p-3.5 font-bold">
                        {formatINR(r.finalCharge ?? r.estimatedCharge)}
                        <span className="block text-[10px] font-normal text-slate-400">
                          Est. {formatShortDate(r.estimatedCompletionDate)}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            r.customerApproval === 'Approved'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {r.customerApproval}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <select
                          value={r.status}
                          onChange={(e) => updateRepairStatus(r.id, e.target.value as RepairStatusStage)}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold dark:border-slate-700 dark:bg-slate-800"
                        >
                          {REPAIR_STATUS_STAGES.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => openInspector(r)}
                          className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300"
                        >
                          <Wrench className="h-3 w-3" /> Inspect
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* Kanban Board across 8 stages */
            <div className="flex gap-4 overflow-x-auto pb-4">
              {REPAIR_STATUS_STAGES.map((stage) => {
                const items = filteredRepairs.filter((r) => r.status === stage);
                return (
                  <div
                    key={stage}
                    className="w-72 shrink-0 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
                        {stage}
                      </span>
                      <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        {items.length}
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => openInspector(item)}
                          className="cursor-pointer rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
                        >
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-mono font-bold text-indigo-600">{item.id}</span>
                            <span className="font-bold">{formatINR(item.estimatedCharge)}</span>
                          </div>
                          <p className="mt-1 text-xs font-bold">{item.brand} {item.model}</p>
                          <p className="text-[11px] text-slate-500">{item.customerName} • {item.serviceCategory}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Repair Inspection & Update Modal */}
      {selectedRepair && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 text-xs shadow-2xl dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-indigo-600">{selectedRepair.id}</span>
                <h2 className="text-lg font-extrabold">
                  {selectedRepair.brand} {selectedRepair.model} — {selectedRepair.customerName}
                </h2>
              </div>
              <button type="button" onClick={() => setSelectedRepair(null)} className="rounded-lg p-1.5 text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
              <p className="font-bold text-slate-500">Reported Issue</p>
              <p className="mt-1 text-slate-800 dark:text-slate-200">{selectedRepair.problemDescription}</p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateRepairStatus(selectedRepair.id, stageInput, {
                  technicianNotes: notesInput,
                  estimatedCharge: estChargeInput,
                  finalCharge: finalChargeInput,
                  estimatedCompletionDate: estDateInput,
                  customerApproval: approvalInput,
                });
                setSelectedRepair(null);
              }}
              className="mt-4 space-y-3"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold">Repair Stage</label>
                  <select
                    value={stageInput}
                    onChange={(e) => setStageInput(e.target.value as RepairStatusStage)}
                    className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    {REPAIR_STATUS_STAGES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold">Customer Approval</label>
                  <select
                    value={approvalInput}
                    onChange={(e) =>
                      setApprovalInput(e.target.value as RepairRequest['customerApproval'])
                    }
                    className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Declined">Declined</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block font-bold">Estimated Charge (₹)</label>
                  <input
                    type="number"
                    value={estChargeInput}
                    onChange={(e) => setEstChargeInput(Number(e.target.value))}
                    className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold">Final Charge (₹)</label>
                  <input
                    type="number"
                    value={finalChargeInput ?? ''}
                    onChange={(e) =>
                      setFinalChargeInput(e.target.value ? Number(e.target.value) : undefined)
                    }
                    className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold">Est. Completion</label>
                  <input
                    type="date"
                    value={estDateInput}
                    onChange={(e) => setEstDateInput(e.target.value)}
                    className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold">Technician Bench Notes</label>
                <textarea
                  rows={3}
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setSelectedRepair(null)} className="rounded-xl border px-4 py-2 font-bold">
                  Cancel
                </button>
                <button type="submit" className="rounded-xl bg-indigo-600 px-5 py-2 font-bold text-white">
                  Update & Sync Tracker
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
