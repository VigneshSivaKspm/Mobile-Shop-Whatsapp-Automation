import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, RotateCcw, Search, SlidersHorizontal, Smartphone, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import type { MobileProduct } from '../../types';
import { ProductCard } from '../../components/common/ProductCard';
import { EnquiryModal } from '../../components/common/EnquiryModal';

const PAGE_SIZE = 12;

export const MobilesCataloguePage: React.FC = () => {
  const { state } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || 'All');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [minPrice, setMinPrice] = useState(Number(searchParams.get('minPrice')) || 0);
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get('maxPrice')) || 200000);
  const [ramFilter, setRamFilter] = useState('All');
  const [storageFilter, setStorageFilter] = useState('All');
  const [batteryFilter, setBatteryFilter] = useState('All');
  const [processorFilter, setProcessorFilter] = useState('All');
  const [cameraFilter, setCameraFilter] = useState('All');
  const [displayFilter, setDisplayFilter] = useState('All');
  const [connectivityFilter, setConnectivityFilter] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');
  const [wishlistOnly, setWishlistOnly] = useState(searchParams.get('wishlist') === 'true');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'newest'>(
    (searchParams.get('sort') as 'popular' | 'newest') || 'popular'
  );
  const [page, setPage] = useState(1);
  const [filtersOpenMobile, setFiltersOpenMobile] = useState(false);
  const [enquiryTarget, setEnquiryTarget] = useState<{
    id?: string;
    name: string;
    brand?: string;
    price?: number;
  } | null>(null);

  const resetFilters = () => {
    setSearch('');
    setSelectedBrand('All');
    setSelectedCategory('All');
    setMinPrice(0);
    setMaxPrice(200000);
    setRamFilter('All');
    setStorageFilter('All');
    setBatteryFilter('All');
    setProcessorFilter('All');
    setCameraFilter('All');
    setDisplayFilter('All');
    setConnectivityFilter('All');
    setAvailabilityFilter('All');
    setWishlistOnly(false);
    setSortBy('popular');
    setPage(1);
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = state.products.filter((p) => {
      if (!p.isPublished) return false;
      if (wishlistOnly && !state.wishlistIds.includes(p.id)) return false;
      if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;

      const basePrice = p.variants[0]?.sellingPrice ?? 0;
      if (basePrice < minPrice || basePrice > maxPrice) return false;

      if (ramFilter !== 'All' && !p.variants.some((v) => v.ram === ramFilter)) return false;
      if (storageFilter !== 'All' && !p.variants.some((v) => v.storage === storageFilter)) return false;

      if (batteryFilter === '5000+' && p.specs.batteryCapacity < 5000) return false;
      if (batteryFilter === '5500+' && p.specs.batteryCapacity < 5500) return false;
      if (batteryFilter === '6000+' && p.specs.batteryCapacity < 6000) return false;

      if (processorFilter !== 'All') {
        if (processorFilter === 'Snapdragon' && !p.specs.processor.toLowerCase().includes('snapdragon')) return false;
        if (processorFilter === 'Dimensity' && !p.specs.processor.toLowerCase().includes('dimensity')) return false;
        if (processorFilter === 'Apple / Tensor / Exynos' && /snapdragon|dimensity/i.test(p.specs.processor)) return false;
      }

      if (cameraFilter === 'Pro (90+)' && p.specs.cameraScore < 90) return false;
      if (cameraFilter === '200MP' && !p.specs.rearCamera.includes('200MP')) return false;
      if (cameraFilter === '50MP+' && !/(50MP|64MP|108MP|200MP)/.test(p.specs.rearCamera)) return false;

      if (displayFilter !== 'All' && p.specs.displayType !== displayFilter) return false;
      if (connectivityFilter !== 'All' && p.specs.connectivity !== connectivityFilter) return false;
      if (availabilityFilter !== 'All' && p.availability !== availabilityFilter) return false;

      if (q) {
        const hay = `${p.brand} ${p.model} ${p.tagline} ${p.specs.processor} ${p.specs.rearCamera}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const pa = a.variants[0]?.sellingPrice ?? 0;
      const pb = b.variants[0]?.sellingPrice ?? 0;
      if (sortBy === 'price-asc') return pa - pb;
      if (sortBy === 'price-desc') return pb - pa;
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return b.enquiryCount + b.rating * 10 - (a.enquiryCount + a.rating * 10);
    });
  }, [
    state.products,
    state.wishlistIds,
    wishlistOnly,
    selectedBrand,
    selectedCategory,
    minPrice,
    maxPrice,
    ramFilter,
    storageFilter,
    batteryFilter,
    processorFilter,
    cameraFilter,
    displayFilter,
    connectivityFilter,
    availabilityFilter,
    search,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleEnquire = (p: MobileProduct) => {
    setEnquiryTarget({
      id: p.id,
      name: `${p.brand} ${p.model}`,
      brand: p.brand,
      price: p.variants[0]?.sellingPrice,
    });
  };

  const FilterPanel = (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
          <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
          Smart Filters
        </h3>
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      {/* Wishlist toggle */}
      <label className="flex cursor-pointer items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold dark:bg-slate-800">
        <span>Saved Wishlist Only ({state.wishlistIds.length})</span>
        <input
          type="checkbox"
          checked={wishlistOnly}
          onChange={(e) => {
            setWishlistOnly(e.target.checked);
            setPage(1);
          }}
          className="h-4 w-4 accent-indigo-600"
        />
      </label>

      {/* Brand */}
      <div>
        <label className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">Brand</label>
        <select
          value={selectedBrand}
          onChange={(e) => { setSelectedBrand(e.target.value); setPage(1); }}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          <option value="All">All 12 Brands</option>
          {state.brands.map((b) => (
            <option key={b.id} value={b.name}>{b.name}</option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>Max Price</span>
          <span className="text-indigo-600 dark:text-indigo-400">₹{maxPrice.toLocaleString('en-IN')}</span>
        </div>
        <input
          type="range"
          min={10000}
          max={200000}
          step={5000}
          value={maxPrice}
          onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }}
          className="w-full accent-indigo-600"
        />
        <div className="mt-1 flex justify-between text-[10px] text-slate-400">
          <span>₹10,000</span>
          <span>₹2,00,000</span>
        </div>
      </div>

      {/* RAM & Storage */}
      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">RAM</label>
          <select
            value={ramFilter}
            onChange={(e) => { setRamFilter(e.target.value); setPage(1); }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="All">Any</option>
            {['4GB', '6GB', '8GB', '12GB', '16GB'].map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Storage</label>
          <select
            value={storageFilter}
            onChange={(e) => { setStorageFilter(e.target.value); setPage(1); }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="All">Any</option>
            {['64GB', '128GB', '256GB', '512GB', '1TB'].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Battery */}
      <div>
        <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Battery Capacity</label>
        <select
          value={batteryFilter}
          onChange={(e) => { setBatteryFilter(e.target.value); setPage(1); }}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          <option value="All">All Capacities</option>
          <option value="5000+">5,000 mAh & above</option>
          <option value="5500+">5,500 mAh & above</option>
          <option value="6000+">6,000 mAh Monster</option>
        </select>
      </div>

      {/* Processor */}
      <div>
        <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Processor Family</label>
        <select
          value={processorFilter}
          onChange={(e) => { setProcessorFilter(e.target.value); setPage(1); }}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          <option value="All">All Processors</option>
          <option value="Snapdragon">Qualcomm Snapdragon</option>
          <option value="Dimensity">MediaTek Dimensity</option>
          <option value="Apple / Tensor / Exynos">Apple Bionic / Tensor / Exynos</option>
        </select>
      </div>

      {/* Camera */}
      <div>
        <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Camera Grade</label>
        <select
          value={cameraFilter}
          onChange={(e) => { setCameraFilter(e.target.value); setPage(1); }}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          <option value="All">All Cameras</option>
          <option value="Pro (90+)">Pro Flagship Optics (90+ Score)</option>
          <option value="200MP">200MP Ultra-High Res</option>
          <option value="50MP+">50MP+ OIS Sensors</option>
        </select>
      </div>

      {/* Display & Connectivity */}
      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Display</label>
          <select
            value={displayFilter}
            onChange={(e) => { setDisplayFilter(e.target.value); setPage(1); }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="All">All</option>
            {['AMOLED', 'LTPO OLED', 'Super Retina XDR', 'pOLED', 'IPS LCD'].map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Network</label>
          <select
            value={connectivityFilter}
            onChange={(e) => { setConnectivityFilter(e.target.value); setPage(1); }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="All">4G & 5G</option>
            <option value="5G">5G Only</option>
            <option value="4G">4G Only</option>
          </select>
        </div>
      </div>

      {/* Availability */}
      <div>
        <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Availability</label>
        <select
          value={availabilityFilter}
          onChange={(e) => { setAvailabilityFilter(e.target.value); setPage(1); }}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          <option value="All">All Statuses</option>
          <option value="In Stock">In Stock</option>
          <option value="Limited Stock">Limited Stock</option>
          <option value="Pre-Order">Pre-Order</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Demonstration Smartphone Store
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
            All Smartphones ({filtered.length})
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search model, Snapdragon, 200MP..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          >
            <option value="popular">Sort: Popularity</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest Arrivals</option>
          </select>

          <button
            type="button"
            onClick={() => setFiltersOpenMobile(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold lg:hidden dark:border-slate-800 dark:bg-slate-900"
          >
            <Filter className="h-4 w-4" /> Filters
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {['All', 'Flagship', 'Camera Centric', 'Gaming', 'All-Rounder', 'Budget 5G', 'Foldable'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => { setSelectedCategory(cat); setPage(1); }}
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

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">{FilterPanel}</aside>

        <div className="lg:col-span-9">
          {paginated.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                <Smartphone className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                No smartphones match those filters
              </h3>
              <p className="mt-1 max-w-sm text-xs text-slate-500 dark:text-slate-400">
                Try relaxing your price ceiling, RAM, or brand filter to explore all 60 demo smartphones.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {paginated.map((p) => (
                  <ProductCard key={p.id} product={p} onEnquire={handleEnquire} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold disabled:opacity-40 dark:border-slate-800 dark:bg-slate-900"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPage(idx + 1)}
                      className={`h-9 w-9 rounded-xl text-xs font-bold ${
                        safePage === idx + 1
                          ? 'bg-indigo-600 text-white'
                          : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold disabled:opacity-40 dark:border-slate-800 dark:bg-slate-900"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {filtersOpenMobile && (
        <div className="fixed inset-0 z-50 flex bg-slate-950/60 backdrop-blur-sm lg:hidden">
          <div className="ml-auto h-full w-full max-w-xs overflow-y-auto bg-slate-50 p-4 dark:bg-slate-950">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold">Filter Mobiles</span>
              <button
                type="button"
                onClick={() => setFiltersOpenMobile(false)}
                className="rounded-lg p-1.5 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}

      <EnquiryModal target={enquiryTarget} onClose={() => setEnquiryTarget(null)} />
    </div>
  );
};
