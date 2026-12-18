import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import type { CustomerRecord, SalesEnquiry } from '../../types';
import { formatINR, formatShortDate } from '../../utils/formatters';

export const AdminCustomersPage: React.FC = () => {
  const { state, updateEnquiry, upsertCustomer } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'customers';
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [newCustomer, setNewCustomer] = useState<Partial<CustomerRecord>>({
    name: '',
    phone: '',
    email: '',
    city: 'Chennai',
    segment: 'New',
  });

  const filteredCustomers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.customers.filter(
      (c) => !q || `${c.name} ${c.phone} ${c.city} ${c.segment}`.toLowerCase().includes(q)
    );
  }, [state.customers, search]);

  const filteredEnquiries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.enquiries.filter((e) => {
      if (tab === 'followups' && e.status !== 'Follow-up Scheduled' && e.status !== 'New') return false;
      if (statusFilter !== 'All' && e.status !== statusFilter) return false;
      if (q && !`${e.id} ${e.customerName} ${e.productName} ${e.source}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [state.enquiries, tab, statusFilter, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            CRM & Lead Pipeline
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            Customers, Enquiries & Follow-ups
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowAddCustomer(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white"
        >
          <Plus className="h-4 w-4" /> Add Customer
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5">
          {[
            { id: 'customers', label: `Customers (${state.customers.length})` },
            { id: 'enquiries', label: `Sales Enquiries (${state.enquiries.length})` },
            { id: 'followups', label: 'Follow-ups' },
            { id: 'history', label: 'Enquiry History' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSearchParams({ tab: t.id })}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                tab === t.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, model..."
              className="rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          {tab !== 'customers' && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="All">All Statuses</option>
              {['New', 'Contacted', 'Follow-up Scheduled', 'Converted', 'Closed'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          )}
        </div>
      </div>

      {tab === 'customers' ? (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[760px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-950">
              <tr>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Phone & Email</th>
                <th className="p-3.5">City</th>
                <th className="p-3.5">Segment</th>
                <th className="p-3.5">Enquiries / Repairs</th>
                <th className="p-3.5">Preferred Brand</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredCustomers.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="p-3.5 font-bold text-slate-900 dark:text-white">{c.name}</td>
                  <td className="p-3.5">
                    <p>{c.phone}</p>
                    <p className="text-[11px] text-slate-500">{c.email}</p>
                  </td>
                  <td className="p-3.5">{c.city}</td>
                  <td className="p-3.5">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {c.segment}
                    </span>
                  </td>
                  <td className="p-3.5 font-semibold">{c.totalEnquiries} Enquiries • {c.totalRepairs} Repairs</td>
                  <td className="p-3.5">{c.preferredBrand || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[860px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-950">
              <tr>
                <th className="p-3.5">Enquiry ID</th>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Product / Budget</th>
                <th className="p-3.5">Channel</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Follow-up Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredEnquiries.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="p-3.5 font-mono font-bold text-indigo-600">{e.id}</td>
                  <td className="p-3.5">
                    <p className="font-bold">{e.customerName}</p>
                    <p className="text-[11px] text-slate-500">{e.customerPhone}</p>
                  </td>
                  <td className="p-3.5">
                    <p className="font-bold">{e.productName}</p>
                    <p className="text-[11px] text-slate-500">
                      {e.budget ? formatINR(e.budget) : '—'} • {formatShortDate(e.createdAt)}
                    </p>
                  </td>
                  <td className="p-3.5">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold dark:bg-slate-800">
                      {e.source}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <select
                      value={e.status}
                      onChange={(ev) =>
                        updateEnquiry(e.id, { status: ev.target.value as SalesEnquiry['status'] })
                      }
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold dark:border-slate-700 dark:bg-slate-800"
                    >
                      {['New', 'Contacted', 'Follow-up Scheduled', 'Converted', 'Closed'].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-3.5">
                    <input
                      type="date"
                      value={e.followUpDate || ''}
                      onChange={(ev) => updateEnquiry(e.id, { followUpDate: ev.target.value })}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] dark:border-slate-700 dark:bg-slate-800"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showAddCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newCustomer.name || !newCustomer.phone) return;
              upsertCustomer({
                id: `cust-${Date.now()}`,
                name: newCustomer.name,
                phone: newCustomer.phone,
                email: newCustomer.email || 'customer@example.in',
                city: newCustomer.city || 'Chennai',
                segment: (newCustomer.segment as CustomerRecord['segment']) || 'New',
                totalEnquiries: 0,
                totalRepairs: 0,
                lastActive: new Date().toISOString(),
                notes: 'Added via Admin CRM.',
              });
              setShowAddCustomer(false);
            }}
            className="w-full max-w-md space-y-3 rounded-2xl bg-white p-6 text-xs shadow-xl dark:bg-slate-900"
          >
            <h3 className="text-base font-bold">Add Demo Customer</h3>
            <input
              required
              placeholder="Customer Name"
              value={newCustomer.name}
              onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
              className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
            <input
              required
              placeholder="Phone (+91...)"
              value={newCustomer.phone}
              onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
              className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
            <input
              placeholder="City"
              value={newCustomer.city}
              onChange={(e) => setNewCustomer({ ...newCustomer, city: e.target.value })}
              className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowAddCustomer(false)} className="rounded-xl border px-3 py-2">
                Cancel
              </button>
              <button type="submit" className="rounded-xl bg-indigo-600 px-4 py-2 font-bold text-white">
                Save Customer
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
