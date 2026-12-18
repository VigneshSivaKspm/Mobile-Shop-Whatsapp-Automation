import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, KeyRound, Lock, Mail, ShieldAlert, Sparkles } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { LegendaryOneLogo, LeoShopLogo } from '../../components/common/BrandLogo';

export const AdminLoginPage: React.FC = () => {
  const { adminSession, loginAdmin } = useShop();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@legendaryone.in');
  const [password, setPassword] = useState('Demo@123');

  if (adminSession?.isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAdmin(email, password)) {
      navigate('/admin');
    }
  };

  const handleQuickDemoLogin = () => {
    if (loginAdmin('admin@legendaryone.in', 'Demo@123')) {
      navigate('/admin');
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-10 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <LeoShopLogo showTagline />
          <LegendaryOneLogo className="h-6 w-auto" />
        </div>

        <div className="mt-6">
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Admin Management Login
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Access inventory, repair Kanban, WhatsApp simulator & analytics.
          </p>
        </div>

        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <div className="flex items-start gap-2">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="font-bold">Frontend Demo Authentication</p>
              <p className="mt-0.5 text-[11px] opacity-90">
                Session is simulated locally using LocalStorage (not production security).
              </p>
              <p className="mt-1.5 font-mono text-[11px]">
                Email: <strong>admin@legendaryone.in</strong><br />
                Password: <strong>Demo@123</strong>
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-700"
          >
            <KeyRound className="h-4 w-4" /> Sign In to Dashboard
          </button>
        </form>

        <button
          type="button"
          onClick={handleQuickDemoLogin}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
        >
          <Sparkles className="h-4 w-4" /> One-Click Demo Login
        </button>

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
          <Link to="/" className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-indigo-600 dark:text-slate-400">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Customer Store
          </Link>
          <span className="text-[11px] text-slate-400">Powered by Legendary One</span>
        </div>
      </div>
    </div>
  );
};
