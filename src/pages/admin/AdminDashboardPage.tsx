import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowUpRight,
  Bot,
  Clock,
  Headphones,
  MessageSquare,
  PackageCheck,
  PackageX,
  Smartphone,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { AnimatedCounter } from '../../components/common/AnimatedCounter';
import { formatINR } from '../../utils/formatters';

const CHART_COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

export const AdminDashboardPage: React.FC<{ mode?: 'overview' | 'analytics' }> = ({
  mode = 'overview',
}) => {
  const { state } = useShop();

  const stats = useMemo(() => {
    const totalProducts = state.products.length;
    const availableProducts = state.products.filter((p) => p.availability !== 'Out of Stock').length;
    const outOfStock = state.products.filter((p) => p.availability === 'Out of Stock').length;
    const activeRepairs = state.repairRequests.filter((r) => r.status !== 'Completed').length;
    const completedRepairs = state.repairRequests.filter((r) => r.status === 'Completed').length;
    const newEnquiries = state.enquiries.filter((e) => e.status === 'New').length;
    const pendingFollowups = state.enquiries.filter((e) => e.status === 'Follow-up Scheduled').length;
    const aiRecs = state.aiConversations.reduce((s, c) => s + c.recommendedCount, 0);
    const topEnquired = [...state.products]
      .sort((a, b) => b.enquiryCount - a.enquiryCount)
      .slice(0, 5);

    return {
      totalProducts,
      availableProducts,
      outOfStock,
      totalAccessories: state.accessories.length,
      totalCustomers: state.customers.length,
      newEnquiries,
      pendingFollowups,
      activeRepairs,
      completedRepairs,
      waConversations: state.whatsappConversations.length,
      aiRecs,
      topEnquired,
    };
  }, [state]);

  // 1. Customer enquiries over time (last 7 days)
  const enquiriesOverTime = useMemo(() => {
    const days = ['Dec 12', 'Dec 13', 'Dec 14', 'Dec 15', 'Dec 16', 'Dec 17', 'Dec 18'];
    return days.map((day, idx) => ({
      day,
      Website: 4 + ((idx * 2) % 5),
      WhatsApp: 3 + ((idx * 3) % 6),
      AI: 2 + ((idx * 2) % 4),
    }));
  }, []);

  // 2. Brand-wise enquiries
  const brandEnquiries = useMemo(() => {
    const counts: Record<string, number> = {};
    state.products.forEach((p) => {
      counts[p.brand] = (counts[p.brand] || 0) + p.enquiryCount;
    });
    return Object.entries(counts)
      .map(([brand, enquiries]) => ({ brand, enquiries }))
      .sort((a, b) => b.enquiries - a.enquiries)
      .slice(0, 8);
  }, [state.products]);

  // 3. Mobile category popularity
  const categoryPopularity = useMemo(() => {
    const map: Record<string, number> = {};
    state.products.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + p.enquiryCount;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [state.products]);

  // 4. Service completion status
  const serviceStatusData = useMemo(() => {
    const map: Record<string, number> = {};
    state.repairRequests.forEach((r) => {
      map[r.status] = (map[r.status] || 0) + 1;
    });
    return Object.entries(map).map(([stage, count]) => ({
      stage: stage.replace('Awaiting Customer Approval', 'Awaiting Approval'),
      count,
    }));
  }, [state.repairRequests]);

  // 5. Repair request trends & Monthly customer activity
  const monthlyActivity = [
    { month: 'Jul', Enquiries: 42, Repairs: 19, Conversions: 16 },
    { month: 'Aug', Enquiries: 51, Repairs: 24, Conversions: 21 },
    { month: 'Sep', Enquiries: 64, Repairs: 28, Conversions: 29 },
    { month: 'Oct', Enquiries: 88, Repairs: 35, Conversions: 41 },
    { month: 'Nov', Enquiries: 96, Repairs: 31, Conversions: 46 },
    { month: 'Dec', Enquiries: 112, Repairs: 38, Conversions: 54 },
  ];

  const kpis = [
    { label: 'Total Mobile Products', value: stats.totalProducts, icon: Smartphone, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60' },
    { label: 'Available Products', value: stats.availableProducts, icon: PackageCheck, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60' },
    { label: 'Out-of-Stock Products', value: stats.outOfStock, icon: PackageX, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/60' },
    { label: 'Total Accessories', value: stats.totalAccessories, icon: Headphones, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/60' },
    { label: 'Total Customers', value: stats.totalCustomers, icon: Users, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60' },
    { label: 'New Enquiries', value: stats.newEnquiries, icon: Sparkles, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60' },
    { label: 'Pending Follow-ups', value: stats.pendingFollowups, icon: Clock, color: 'text-orange-600 bg-orange-50 dark:bg-orange-950/60' },
    { label: 'Active Repair Requests', value: stats.activeRepairs, icon: Wrench, color: 'text-violet-600 bg-violet-50 dark:bg-violet-950/60' },
    { label: 'Completed Repairs', value: stats.completedRepairs, icon: PackageCheck, color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/60' },
    { label: 'WhatsApp Demo Chats', value: stats.waConversations, icon: MessageSquare, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60' },
    { label: 'AI Recommendations', value: stats.aiRecs, icon: Bot, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {mode === 'analytics' ? 'Enterprise Business Intelligence' : 'Operations Control Center'}
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
            {mode === 'analytics' ? 'LEO Shop Analytics & Trends' : 'Executive Overview Dashboard'}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            Manage Products <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/admin/repairs"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            Repair Kanban <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div
              key={k.label}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className={`inline-flex rounded-xl p-2 ${k.color}`}>
                <Icon className="h-4 w-4" />
              </div>
              <p className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
                <AnimatedCounter value={k.value} />
              </p>
              <p className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {k.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Interactive Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Customer Enquiries Over Time (by Channel)
          </h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={enquiriesOverTime}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="Website" stackId="1" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.35} />
                <Area type="monotone" dataKey="WhatsApp" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.35} />
                <Area type="monotone" dataKey="AI" stackId="1" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.35} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Mobile Category Popularity
          </h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryPopularity}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                >
                  {categoryPopularity.map((_, idx) => (
                    <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Interactive Charts Row 2 */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Brand-Wise Customer Enquiries
          </h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={brandEnquiries}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="brand" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="enquiries" fill="#4f46e5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Monthly Activity & Repair Trends
          </h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyActivity}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="Enquiries" stroke="#4f46e5" strokeWidth={2.5} />
                <Line type="monotone" dataKey="Repairs" stroke="#f59e0b" strokeWidth={2.5} />
                <Line type="monotone" dataKey="Conversions" stroke="#10b981" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row: Service Completion Status + Most Enquired Mobile Models */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Service Completion Status Breakdown
          </h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={serviceStatusData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="stage" type="category" width={125} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#10b981" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Most Enquired Mobile Models
            </h2>
            <Link to="/admin/reports" className="text-xs font-semibold text-indigo-600 hover:underline">
              Full Report →
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {stats.topEnquired.map((p, idx) => (
              <div
                key={p.id}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <img src={p.images[0]} alt={p.model} className="h-10 w-10 object-contain" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                    {p.brand} {p.model}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {formatINR(p.variants[0].sellingPrice)} • {p.availability}
                  </p>
                </div>
                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {p.enquiryCount} Enquiries
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
