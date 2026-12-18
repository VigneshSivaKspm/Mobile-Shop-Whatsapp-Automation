import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Database, Download, Moon, RotateCcw, Sun, Upload, User } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { LegendaryOneLogo } from '../../components/common/BrandLogo';

export const AdminSystemPage: React.FC = () => {
  const {
    state,
    darkMode,
    toggleDarkMode,
    adminSession,
    resetDemoData,
    importDemoState,
  } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'data';

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leo-mobile-shop-demo-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') importDemoState(reader.result);
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          System Preferences
        </span>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
          Settings, Admin Profile & Demo Data
        </h1>
      </div>

      <div className="flex gap-2">
        {[
          { id: 'data', label: 'Demo Data Management' },
          { id: 'settings', label: 'Appearance & Settings' },
          { id: 'profile', label: 'Admin Profile' },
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

      {tab === 'data' && (
        <div className="max-w-2xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold">LocalStorage Persistence Controls</h2>
              <p className="text-slate-500">
                All products, accessories, repairs, enquiries, and simulator chats are stored locally in your browser.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-4 dark:bg-slate-800">
            <div><p className="text-slate-400">Mobiles</p><p className="text-lg font-extrabold">{state.products.length}</p></div>
            <div><p className="text-slate-400">Accessories</p><p className="text-lg font-extrabold">{state.accessories.length}</p></div>
            <div><p className="text-slate-400">Repairs</p><p className="text-lg font-extrabold">{state.repairRequests.length}</p></div>
            <div><p className="text-slate-400">Enquiries</p><p className="text-lg font-extrabold">{state.enquiries.length}</p></div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExportJSON}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 font-bold text-white"
            >
              <Download className="h-4 w-4" /> Export Demo JSON
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 font-bold dark:border-slate-700">
              <Upload className="h-4 w-4" /> Import JSON
              <input type="file" accept="application/json" onChange={handleImportJSON} className="hidden" />
            </label>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
            >
              <RotateCcw className="h-4 w-4" /> Reset All Demo Data
            </button>
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div className="max-w-xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-extrabold">Interface Theme</h2>
          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
            <div>
              <p className="font-bold">Dark Mode</p>
              <p className="text-slate-500">Applies across both Customer Website and Admin Dashboard</p>
            </div>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 font-bold text-white"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              {darkMode ? 'Switch to Light' : 'Switch to Dark'}
            </button>
          </div>
        </div>
      )}

      {tab === 'profile' && (
        <div className="max-w-xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white">
              <User className="h-7 w-7" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold">{adminSession?.name}</h2>
              <p className="text-slate-500">{adminSession?.email} • {adminSession?.role}</p>
            </div>
          </div>
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <LegendaryOneLogo className="h-6 w-auto" />
            <p className="mt-2 text-slate-500">
              Legendary One — Where Innovation Meets Excellence • https://www.legendaryone.in
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
