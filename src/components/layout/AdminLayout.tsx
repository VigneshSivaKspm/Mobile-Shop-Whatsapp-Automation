import React, { useMemo, useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  Bot,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Database,
  FileBarChart2,
  Globe,
  Headphones,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Search,
  Settings,
  Smartphone,
  Sparkles,
  Store,
  Sun,
  Tag,
  User,
  Users,
  Wrench,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { LeoShopLogo } from '../common/BrandLogo';

interface SidebarGroup {
  label: string;
  items: Array<{ label: string; to: string; icon: React.ComponentType<{ className?: string }> }>;
}

const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', to: '/admin', icon: LayoutDashboard },
      { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
    ],
  },
  {
    label: 'Product Management',
    items: [
      { label: 'Mobile Products', to: '/admin/products', icon: Smartphone },
      { label: 'Mobile Brands', to: '/admin/products?tab=brands', icon: Tag },
      { label: 'Categories', to: '/admin/products?tab=categories', icon: Boxes },
      { label: 'Product Variants', to: '/admin/products?tab=variants', icon: Boxes },
      { label: 'Specifications', to: '/admin/products?tab=specs', icon: Smartphone },
      { label: 'Pricing & Offers', to: '/admin/products?tab=pricing', icon: Tag },
      { label: 'Availability', to: '/admin/products?tab=availability', icon: Boxes },
      { label: 'Accessories', to: '/admin/products?tab=accessories', icon: Headphones },
    ],
  },
  {
    label: 'Customer Management',
    items: [
      { label: 'Customers', to: '/admin/customers', icon: Users },
      { label: 'Sales Enquiries', to: '/admin/customers?tab=enquiries', icon: MessageSquare },
      { label: 'Follow-ups', to: '/admin/customers?tab=followups', icon: Bell },
      { label: 'Enquiry History', to: '/admin/customers?tab=history', icon: FileBarChart2 },
    ],
  },
  {
    label: 'Service Management',
    items: [
      { label: 'Repair Requests', to: '/admin/repairs', icon: Wrench },
      { label: 'Service Bookings', to: '/admin/repairs?tab=bookings', icon: Wrench },
      { label: 'Repair Status', to: '/admin/repairs?tab=status', icon: Wrench },
      { label: 'Service Categories', to: '/admin/repairs?tab=categories', icon: Boxes },
      { label: 'Service Pricing', to: '/admin/repairs?tab=pricing', icon: Tag },
      { label: 'Completed Repairs', to: '/admin/repairs?tab=completed', icon: Wrench },
    ],
  },
  {
    label: 'AI & Communication',
    items: [
      { label: 'AI Assistant', to: '/admin/comms?tab=ai', icon: Bot },
      { label: 'WhatsApp Simulator', to: '/whatsapp-simulator', icon: MessageSquare },
      { label: 'Conversations', to: '/admin/comms?tab=conversations', icon: MessageSquare },
      { label: 'Quick Replies', to: '/admin/comms?tab=quickreplies', icon: Sparkles },
      { label: 'FAQ Management', to: '/admin/comms?tab=faqs', icon: HelpCircle },
      { label: 'AI Knowledge Base', to: '/admin/comms?tab=kb', icon: Bot },
    ],
  },
  {
    label: 'Website Management',
    items: [
      { label: 'Hero Banners', to: '/admin/website?tab=banners', icon: Globe },
      { label: 'Featured Products', to: '/admin/website?tab=featured', icon: Smartphone },
      { label: 'Special Offers', to: '/admin/website?tab=offers', icon: Tag },
      { label: 'Testimonials', to: '/admin/website?tab=testimonials', icon: Users },
      { label: 'Website Content', to: '/admin/website?tab=content', icon: Settings },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'Reports', to: '/admin/reports', icon: FileBarChart2 },
      { label: 'Settings', to: '/admin/system?tab=settings', icon: Settings },
      { label: 'Profile', to: '/admin/system?tab=profile', icon: User },
      { label: 'Demo Data Management', to: '/admin/system?tab=data', icon: Database },
    ],
  },
];

export const AdminLayout: React.FC = () => {
  const { state, darkMode, toggleDarkMode, adminSession, logoutAdmin } = useShop();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  const searchResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{ label: string; sub: string; to: string }> = [];
    state.products
      .filter((p) => `${p.brand} ${p.model}`.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((p) => results.push({ label: `${p.brand} ${p.model}`, sub: 'Mobile Product', to: '/admin/products' }));
    state.repairRequests
      .filter((r) => `${r.id} ${r.customerName} ${r.model}`.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((r) => results.push({ label: `${r.id} • ${r.model}`, sub: `Repair (${r.status})`, to: '/admin/repairs' }));
    state.enquiries
      .filter((e) => `${e.id} ${e.customerName} ${e.productName}`.toLowerCase().includes(q))
      .slice(0, 2)
      .forEach((e) => results.push({ label: `${e.id} • ${e.customerName}`, sub: e.productName, to: '/admin/customers?tab=enquiries' }));
    return results;
  }, [globalSearch, state.products, state.repairRequests, state.enquiries]);

  if (!adminSession?.isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const newEnquiriesCount = state.enquiries.filter((e) => e.status === 'New').length;
  const unreadWaCount = state.whatsappConversations.reduce((acc, c) => acc + c.unreadCount, 0);

  return (
    <div className="flex min-h-screen bg-slate-100/80 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Sidebar */}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200 bg-white transition-all duration-200 lg:static dark:border-slate-800 dark:bg-slate-900 ${
          collapsed ? 'w-20' : 'w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <Link to="/admin" className="overflow-hidden">
            <LeoShopLogo compact={collapsed} showTagline={!collapsed} />
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:inline-flex dark:hover:bg-slate-800"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <p className="mb-1.5 px-2.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  {group.label}
                </p>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      end={item.to === '/admin'}
                      onClick={() => setMobileOpen(false)}
                      title={collapsed ? item.label : undefined}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors ${
                          isActive
                            ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-300'
                            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-200 p-3 dark:border-slate-800">
          <button
            type="button"
            onClick={() => {
              logoutAdmin();
              navigate('/admin/login');
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2 text-xs font-bold text-slate-700 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-700 dark:text-slate-300"
          >
            <LogOut className="h-4 w-4" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden"
        />
      )}

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="no-print sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur-md sm:px-6 dark:border-slate-800 dark:bg-slate-900/90">
          <div className="flex flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-xl border border-slate-200 p-2 lg:hidden dark:border-slate-700"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Global search mobiles, LEO-SRV tickets, enquiries..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-11 z-50 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  {searchResults.map((res, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setGlobalSearch('');
                        navigate(res.to);
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <span className="font-bold">{res.label}</span>
                      <span className="text-[11px] text-slate-400">{res.sub}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 sm:inline-flex dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Store className="h-3.5 w-3.5" /> Customer Store
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
              >
                <Bell className="h-4 w-4" />
                {newEnquiriesCount + unreadWaCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white">
                    {newEnquiriesCount + unreadWaCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-11 z-50 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  <p className="text-xs font-extrabold">Live Demo Notifications</p>
                  <div className="mt-2 space-y-2 text-xs">
                    <Link
                      to="/admin/customers?tab=enquiries"
                      onClick={() => setNotifOpen(false)}
                      className="block rounded-xl bg-slate-50 p-2.5 hover:bg-slate-100 dark:bg-slate-800"
                    >
                      <strong>{newEnquiriesCount} New Sales Enquiries</strong> awaiting advisor contact.
                    </Link>
                    <Link
                      to="/whatsapp-simulator"
                      onClick={() => setNotifOpen(false)}
                      className="block rounded-xl bg-slate-50 p-2.5 hover:bg-slate-100 dark:bg-slate-800"
                    >
                      <strong>{unreadWaCount} Unread WhatsApp</strong> simulator messages.
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleDarkMode}
              className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              to="/admin/system?tab=profile"
              className="hidden items-center gap-2 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white md:inline-flex dark:bg-indigo-600"
            >
              <User className="h-3.5 w-3.5" />
              <span>Demo Admin</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>

        <footer className="no-print border-t border-slate-200 bg-white px-6 py-3 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>LEO Mobile Shop Admin • LocalStorage Demo Mode</span>
            <span>Powered by Legendary One</span>
          </div>
        </footer>
      </div>
    </div>
  );
};
