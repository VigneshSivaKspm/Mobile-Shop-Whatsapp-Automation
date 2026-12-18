import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Save, Star } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const AdminWebsitePage: React.FC = () => {
  const {
    state,
    upsertBanner,
    upsertOffer,
    upsertProduct,
    upsertTestimonial,
    updateWebsiteSettings,
  } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'banners';
  const [settings, setSettings] = useState(state.websiteSettings);

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          Storefront CMS
        </span>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
          Website Content, Banners & Offers
        </h1>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3 dark:border-slate-800">
        {[
          { id: 'banners', label: 'Hero Banners' },
          { id: 'featured', label: 'Featured Products' },
          { id: 'offers', label: 'Special Offers (8)' },
          { id: 'testimonials', label: 'Testimonials' },
          { id: 'content', label: 'Website Content' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSearchParams({ tab: t.id })}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold ${
              tab === t.id
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'banners' && (
        <div className="space-y-4">
          {state.heroBanners.map((b) => (
            <div
              key={b.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-indigo-600">{b.badge}</span>
                <button
                  type="button"
                  onClick={() => upsertBanner({ ...b, isActive: !b.isActive })}
                  className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                    b.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {b.isActive ? 'Active on Home' : 'Hidden'}
                </button>
              </div>
              <input
                value={b.title}
                onChange={(e) => upsertBanner({ ...b, title: e.target.value })}
                className="mt-2 w-full rounded-xl border px-3 py-2 text-sm font-bold dark:border-slate-700 dark:bg-slate-800"
              />
              <textarea
                rows={2}
                value={b.subtitle}
                onChange={(e) => upsertBanner({ ...b, subtitle: e.target.value })}
                className="mt-2 w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          ))}
        </div>
      )}

      {tab === 'featured' && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {state.products.slice(0, 24).map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <p className="font-bold">{p.brand} {p.model}</p>
                <p className="text-[11px] text-slate-500">{p.category}</p>
              </div>
              <button
                type="button"
                onClick={() => upsertProduct({ ...p, isFeatured: !p.isFeatured })}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-bold ${
                  p.isFeatured ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                }`}
              >
                <Star className="h-3 w-3 fill-current" />
                {p.isFeatured ? 'Featured' : 'Standard'}
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === 'offers' && (
        <div className="grid gap-4 sm:grid-cols-2">
          {state.offers.map((o) => (
            <div
              key={o.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-indigo-600">{o.code}</span>
                <button
                  type="button"
                  onClick={() => upsertOffer({ ...o, isActive: !o.isActive })}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    o.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {o.isActive ? 'Active' : 'Paused'}
                </button>
              </div>
              <p className="mt-2 text-sm font-bold">{o.title}</p>
              <p className="mt-1 text-slate-500">{o.subtitle}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'testimonials' && (
        <div className="grid gap-4 sm:grid-cols-2">
          {state.testimonials.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <p className="font-bold">{t.customerName} ({t.location})</p>
                <button
                  type="button"
                  onClick={() => upsertTestimonial({ ...t, isFeatured: !t.isFeatured })}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    t.isFeatured ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {t.isFeatured ? 'Shown on Home' : 'Hidden'}
                </button>
              </div>
              <p className="mt-2 text-slate-600 dark:text-slate-300">"{t.comment}"</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'content' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateWebsiteSettings(settings);
          }}
          className="max-w-xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs dark:border-slate-800 dark:bg-slate-900"
        >
          <div>
            <label className="mb-1 block font-bold">Top Announcement Banner Text</label>
            <input
              value={settings.announcementText}
              onChange={(e) => setSettings({ ...settings, announcementText: e.target.value })}
              className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="mb-1 block font-bold">Featured Section Heading</label>
            <input
              value={settings.featuredSectionTitle}
              onChange={(e) => setSettings({ ...settings, featuredSectionTitle: e.target.value })}
              className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <label className="flex items-center gap-2 font-semibold">
            <input
              type="checkbox"
              checked={settings.enableAiWidget}
              onChange={(e) => setSettings({ ...settings, enableAiWidget: e.target.checked })}
            />
            Show Floating AI Assistant Widget
          </label>
          <label className="flex items-center gap-2 font-semibold">
            <input
              type="checkbox"
              checked={settings.enableWhatsappWidget}
              onChange={(e) => setSettings({ ...settings, enableWhatsappWidget: e.target.checked })}
            />
            Show Floating WhatsApp Demo Button
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 font-bold text-white"
          >
            <Save className="h-4 w-4" /> Save Website Content
          </button>
        </form>
      )}
    </div>
  );
};
