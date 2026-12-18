import React, { useMemo, useState } from 'react';
import { Headphones, MessageCircle, Search, Star } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import type { AccessoryCategory } from '../../types';
import { formatINR, getDiscountPercent } from '../../utils/formatters';
import { EnquiryModal } from '../../components/common/EnquiryModal';

const CATEGORIES: Array<'All' | AccessoryCategory> = [
  'All',
  'Chargers',
  'Charging cables',
  'Earphones',
  'Headphones',
  'Bluetooth speakers',
  'Power banks',
  'Mobile cases',
  'Tempered glass',
  'Smartwatches',
  'Mobile holders',
];

export const AccessoriesPage: React.FC = () => {
  const { state } = useShop();
  const [selectedCategory, setSelectedCategory] = useState<'All' | AccessoryCategory>('All');
  const [search, setSearch] = useState('');
  const [stockFilter, setStockFilter] = useState<'All' | 'In Stock' | 'Limited Stock' | 'Out of Stock'>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [enquiryTarget, setEnquiryTarget] = useState<{
    id?: string;
    name: string;
    brand?: string;
    price?: number;
  } | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = state.accessories.filter((a) => {
      if (selectedCategory !== 'All' && a.category !== selectedCategory) return false;
      if (stockFilter !== 'All' && a.stockStatus !== stockFilter) return false;
      if (q) {
        const hay = `${a.name} ${a.brand} ${a.category} ${a.compatibleWith} ${a.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.sellingPrice - b.sellingPrice;
      if (sortBy === 'price-desc') return b.sellingPrice - a.sellingPrice;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0) || b.rating - a.rating;
    });
  }, [state.accessories, selectedCategory, stockFilter, search, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Audio, Power, Cases & Wearables
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
            Mobile Accessories ({filtered.length})
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search charger, TWS, Spigen..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value as typeof stockFilter)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          >
            <option value="All">All Stock</option>
            <option value="In Stock">In Stock</option>
            <option value="Limited Stock">Limited Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          >
            <option value="featured">Featured First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <Headphones className="mx-auto h-10 w-10 text-indigo-500" />
          <h3 className="mt-3 text-lg font-bold">No accessories found</h3>
          <p className="mt-1 text-xs text-slate-500">Try clearing your search or choosing another category.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((acc) => {
            const disc = getDiscountPercent(acc.originalPrice, acc.sellingPrice);
            return (
              <div
                key={acc.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="relative bg-slate-50 p-4 dark:bg-slate-800/50">
                  <div className="flex items-center justify-between">
                    {disc > 0 ? (
                      <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        {disc}% OFF
                      </span>
                    ) : <span />}
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        acc.stockStatus === 'In Stock'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : acc.stockStatus === 'Limited Stock'
                          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                          : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                      }`}
                    >
                      {acc.stockStatus}
                    </span>
                  </div>
                  <img
                    src={acc.image}
                    alt={acc.name}
                    loading="lazy"
                    className="mx-auto mt-2 h-40 w-40 object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      {acc.brand} • {acc.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {acc.rating}
                    </span>
                  </div>

                  <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{acc.name}</h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{acc.description}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {acc.highlights.slice(0, 2).map((h) => (
                      <span
                        key={h}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div>
                      <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                        {formatINR(acc.sellingPrice)}
                      </span>
                      {disc > 0 && (
                        <span className="ml-1.5 text-xs text-slate-400 line-through">
                          {formatINR(acc.originalPrice)}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setEnquiryTarget({
                          id: acc.id,
                          name: acc.name,
                          brand: acc.brand,
                          price: acc.sellingPrice,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <EnquiryModal target={enquiryTarget} onClose={() => setEnquiryTarget(null)} />
    </div>
  );
};
