import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Download, Printer, Search } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { downloadCSV, formatINR, formatShortDate } from '../../utils/formatters';

type ReportType =
  | 'enquiries'
  | 'popularity'
  | 'brands'
  | 'repairs'
  | 'completions'
  | 'ai'
  | 'followups';

const REPORT_TABS: Array<{ id: ReportType; label: string }> = [
  { id: 'enquiries', label: 'Customer Enquiries' },
  { id: 'popularity', label: 'Product Popularity' },
  { id: 'brands', label: 'Brand-wise Enquiries' },
  { id: 'repairs', label: 'Service Requests' },
  { id: 'completions', label: 'Repair Completion' },
  { id: 'ai', label: 'AI Conversations' },
  { id: 'followups', label: 'Customer Follow-ups' },
];

export const AdminReportsPage: React.FC = () => {
  const { state } = useShop();
  const [reportType, setReportType] = useState<ReportType>('enquiries');
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('2026-11-01');
  const [toDate, setToDate] = useState('2026-12-31');

  const reportData = useMemo(() => {
    const q = search.trim().toLowerCase();
    const inDateRange = (iso: string) => {
      const d = iso.slice(0, 10);
      return (!fromDate || d >= fromDate) && (!toDate || d <= toDate);
    };

    switch (reportType) {
      case 'enquiries': {
        const rows = state.enquiries
          .filter((e) => inDateRange(e.createdAt))
          .filter((e) => !q || `${e.id} ${e.customerName} ${e.productName}`.toLowerCase().includes(q));
        return {
          headers: ['Enquiry ID', 'Customer', 'Product', 'Channel', 'Status', 'Date'],
          rows: rows.map((e) => [e.id, e.customerName, e.productName, e.source, e.status, formatShortDate(e.createdAt)]),
          chart: ['Website', 'WhatsApp Simulator', 'AI Assistant', 'Walk-in'].map((src) => ({
            name: src,
            value: rows.filter((r) => r.source === src).length,
          })),
        };
      }
      case 'popularity': {
        const rows = [...state.products]
          .sort((a, b) => b.enquiryCount - a.enquiryCount)
          .filter((p) => !q || `${p.brand} ${p.model}`.toLowerCase().includes(q))
          .slice(0, 20);
        return {
          headers: ['Brand', 'Model', 'Price', 'Rating', 'Enquiries', 'Availability'],
          rows: rows.map((p) => [p.brand, p.model, formatINR(p.variants[0].sellingPrice), p.rating, p.enquiryCount, p.availability]),
          chart: rows.slice(0, 8).map((p) => ({ name: p.model.slice(0, 14), value: p.enquiryCount })),
        };
      }
      case 'brands': {
        const rows = state.brands
          .map((b) => {
            const models = state.products.filter((p) => p.brand === b.name);
            const totalEnq = models.reduce((s, m) => s + m.enquiryCount, 0);
            return { brand: b.name, models: models.length, totalEnq };
          })
          .filter((r) => !q || r.brand.toLowerCase().includes(q));
        return {
          headers: ['Brand', 'Total Models', 'Total Enquiries'],
          rows: rows.map((r) => [r.brand, r.models, r.totalEnq]),
          chart: rows.map((r) => ({ name: r.brand, value: r.totalEnq })),
        };
      }
      case 'repairs': {
        const rows = state.repairRequests
          .filter((r) => inDateRange(r.createdAt))
          .filter((r) => !q || `${r.id} ${r.customerName} ${r.model}`.toLowerCase().includes(q));
        return {
          headers: ['Ticket ID', 'Customer', 'Device', 'Service', 'Est. Charge', 'Stage'],
          rows: rows.map((r) => [r.id, r.customerName, `${r.brand} ${r.model}`, r.serviceCategory, formatINR(r.estimatedCharge), r.status]),
          chart: state.serviceCategories.slice(0, 6).map((c) => ({
            name: c.name.slice(0, 14),
            value: rows.filter((r) => r.serviceCategory === c.name).length,
          })),
        };
      }
      case 'completions': {
        const rows = state.repairRequests.filter(
          (r) =>
            (r.status === 'Completed' || r.status === 'Ready for Collection') &&
            (!q || `${r.id} ${r.customerName} ${r.model}`.toLowerCase().includes(q))
        );
        return {
          headers: ['Ticket ID', 'Customer', 'Device', 'Final Charge', 'Status', 'Updated'],
          rows: rows.map((r) => [r.id, r.customerName, `${r.brand} ${r.model}`, formatINR(r.finalCharge ?? r.estimatedCharge), r.status, formatShortDate(r.updatedAt)]),
          chart: [
            { name: 'Completed', value: state.repairRequests.filter((r) => r.status === 'Completed').length },
            { name: 'Ready', value: state.repairRequests.filter((r) => r.status === 'Ready for Collection').length },
            { name: 'In Progress', value: state.repairRequests.filter((r) => r.status === 'Repair in Progress').length },
          ],
        };
      }
      case 'ai': {
        const rows = state.aiConversations.filter(
          (c) => !q || `${c.customerName} ${c.intent} ${c.language}`.toLowerCase().includes(q)
        );
        return {
          headers: ['Session ID', 'Visitor', 'Intent', 'Language', 'Products Suggested', 'Date'],
          rows: rows.map((c) => [c.id, c.customerName, c.intent, c.language, c.recommendedCount, formatShortDate(c.startedAt)]),
          chart: ['English', 'Tanglish', 'Tamil'].map((lang) => ({
            name: lang,
            value: rows.filter((r) => r.language === lang).length,
          })),
        };
      }
      case 'followups': {
        const rows = state.enquiries.filter(
          (e) =>
            (e.status === 'Follow-up Scheduled' || e.status === 'New') &&
            (!q || `${e.id} ${e.customerName} ${e.productName}`.toLowerCase().includes(q))
        );
        return {
          headers: ['Enquiry ID', 'Customer', 'Phone', 'Product', 'Follow-up Date', 'Assigned To'],
          rows: rows.map((e) => [e.id, e.customerName, e.customerPhone, e.productName, e.followUpDate || 'Pending', e.assignedTo]),
          chart: ['New', 'Follow-up Scheduled'].map((s) => ({
            name: s,
            value: rows.filter((r) => r.status === s).length,
          })),
        };
      }
    }
  }, [reportType, state, search, fromDate, toDate]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Exportable Business Intelligence
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            Reports & CSV Analytics
          </h1>
        </div>
        <div className="no-print flex gap-2">
          <button
            type="button"
            onClick={() => downloadCSV(`leo-${reportType}-report.csv`, reportData.headers, reportData.rows)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
          >
            <Download className="h-4 w-4" /> Export CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <Printer className="h-4 w-4" /> Print Report
          </button>
        </div>
      </div>

      <div className="no-print flex flex-wrap gap-1.5">
        {REPORT_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setReportType(t.id)}
            className={`rounded-xl px-3 py-2 text-xs font-bold ${
              reportType === t.id
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="no-print flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter report rows..."
            className="w-full rounded-xl bg-slate-50 py-2 pl-9 pr-3 dark:bg-slate-800"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-500">From:</span>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="rounded-xl border px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-800"
          />
          <span className="font-bold text-slate-500">To:</span>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="rounded-xl border px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
      </div>

      {/* Summary & Chart */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-bold uppercase text-slate-400">Records Matched</p>
          <p className="mt-2 text-3xl font-extrabold text-indigo-600">{reportData.rows.length}</p>
          <p className="mt-1 text-xs text-slate-500">
            Demonstration report generated from live LocalStorage state.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportData.chart}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[720px] text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-950">
            <tr>
              {reportData.headers.map((h) => (
                <th key={h} className="p-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {reportData.rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="p-3.5 font-medium">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
