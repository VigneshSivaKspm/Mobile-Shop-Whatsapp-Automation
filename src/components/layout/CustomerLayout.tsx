import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  ArrowLeftRight,
  Bot,
  Heart,
  LayoutDashboard,
  Menu,
  MessageCircle,
  Moon,
  Sun,
  Wrench,
  X,
  Phone,
  MapPin,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { LegendaryOneLogo, LeoShopLogo } from '../common/BrandLogo';
import { FloatingWidgets } from '../common/FloatingWidgets';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/mobiles', label: 'Mobiles' },
  { to: '/accessories', label: 'Accessories' },
  { to: '/repairs', label: 'Service & Repair' },
  { to: '/compare', label: 'Compare' },
  { to: '/ai-assistant', label: 'AI Assistant' },
  { to: '/whatsapp-simulator', label: 'WhatsApp Sim' },
];

export const CustomerLayout: React.FC = () => {
  const { state, darkMode, toggleDarkMode } = useShop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Demo Announcement Bar */}
      {state.websiteSettings.showDemoNotice && (
        <div className="no-print bg-slate-900 px-4 py-1.5 text-center text-[11px] font-medium text-slate-200 dark:bg-indigo-950">
          <span>{state.websiteSettings.announcementText}</span>
        </div>
      )}

      {/* Navbar */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="shrink-0">
            <LeoShopLogo showTagline />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/mobiles?wishlist=true"
              title="Wishlist"
              className="relative rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Heart className="h-4 w-4" />
              {state.wishlistIds.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                  {state.wishlistIds.length}
                </span>
              )}
            </Link>

            <Link
              to="/compare"
              title="Compare Mobiles"
              className="relative rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ArrowLeftRight className="h-4 w-4" />
              {state.compareIds.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                  {state.compareIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              to="/admin"
              className="hidden items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-slate-800 sm:inline-flex dark:bg-indigo-600 dark:hover:bg-indigo-700"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Admin Panel
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="rounded-xl border border-slate-200 p-2 text-slate-600 lg:hidden dark:border-slate-800 dark:text-slate-300"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-950">
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2 text-sm font-semibold ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-300'
                        : 'bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 py-2.5 text-sm font-bold text-white dark:bg-indigo-600"
              >
                <LayoutDashboard className="h-4 w-4" />
                Open Admin Management Dashboard
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="no-print border-t border-slate-200 bg-white pt-12 pb-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <LeoShopLogo showTagline />
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Premium flagship smartphones, genuine accessories, AI mobile concierge, and 90-minute express repair center.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <a
                  href="https://www.legendaryone.in"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900"
                >
                  <LegendaryOneLogo className="h-5 w-auto" />
                </a>
              </div>
              <p className="mt-2 text-xs italic text-slate-500 dark:text-slate-400">
                {state.knowledgeBase.tagline}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Explore Platform</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/mobiles" className="hover:text-indigo-600">All Smartphones (60 Models)</Link></li>
                <li><Link to="/accessories" className="hover:text-indigo-600">Genuine Accessories (30 Items)</Link></li>
                <li><Link to="/compare" className="hover:text-indigo-600">Side-by-Side Comparison</Link></li>
                <li><Link to="/repairs" className="hover:text-indigo-600 inline-flex items-center gap-1.5"><Wrench className="h-3.5 w-3.5" /> Express Repair & Tracking</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Interactive Demos</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/ai-assistant" className="hover:text-indigo-600 inline-flex items-center gap-1.5"><Bot className="h-3.5 w-3.5" /> AI Mobile Recommendation</Link></li>
                <li><Link to="/whatsapp-simulator" className="hover:text-emerald-600 inline-flex items-center gap-1.5"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp Business Simulator</Link></li>
                <li><Link to="/admin/login" className="hover:text-indigo-600 inline-flex items-center gap-1.5"><LayoutDashboard className="h-3.5 w-3.5" /> Admin Dashboard Login</Link></li>
                <li>
                  <a href="https://www.legendaryone.in" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-indigo-600">
                    legendaryone.in <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Store & Support</h4>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                  <span>{state.knowledgeBase.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-indigo-600" />
                  <span>{state.knowledgeBase.phone}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-indigo-600" />
                  <span>{state.knowledgeBase.workingHours}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
            <p>
              © {new Date().getFullYear()} LEO Mobile Shop. Demonstration data only (prices, specs & records are simulated).
            </p>
            <p className="font-semibold text-slate-700 dark:text-slate-300">
              Powered by{' '}
              <a
                href="https://www.legendaryone.in"
                target="_blank"
                rel="noreferrer"
                className="text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Legendary One
              </a>
            </p>
          </div>
        </div>
      </footer>

      <FloatingWidgets />
    </div>
  );
};
