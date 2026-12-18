import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Edit2,
  Eye,
  EyeOff,
  ImagePlus,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import type {
  AccessoryCategory,
  AccessoryProduct,
  MobileBrandName,
  MobileProduct,
} from '../../types';
import { formatINR, getDiscountPercent } from '../../utils/formatters';
import { generateAccessoryImage, generatePhoneImage } from '../../utils/productVisuals';

export const AdminProductsPage: React.FC = () => {
  const {
    state,
    upsertProduct,
    deleteProduct,
    upsertAccessory,
    deleteAccessory,
    upsertBrand,
  } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'products';

  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState('All');
  const [availFilter, setAvailFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');

  // Mobile Product Modal
  const [editingProduct, setEditingProduct] = useState<MobileProduct | null>(null);
  const [editingAccessory, setEditingAccessory] = useState<AccessoryProduct | null>(null);
  const [newBrandName, setNewBrandName] = useState('');

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = state.products.filter((p) => {
      if (brandFilter !== 'All' && p.brand !== brandFilter) return false;
      if (availFilter !== 'All' && p.availability !== availFilter) return false;
      if (q && !`${p.brand} ${p.model} ${p.specs.processor}`.toLowerCase().includes(q)) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.variants[0].sellingPrice - b.variants[0].sellingPrice;
      if (sortBy === 'price-desc') return b.variants[0].sellingPrice - a.variants[0].sellingPrice;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [state.products, search, brandFilter, availFilter, sortBy]);

  const openNewProductModal = () => {
    const brand: MobileBrandName = 'Samsung';
    const model = 'Galaxy New Demo 5G';
    setEditingProduct({
      id: `mob-${Date.now()}`,
      slug: `samsung-galaxy-new-demo-${Date.now()}`,
      brand,
      model,
      category: 'All-Rounder',
      tagline: '120Hz AMOLED • 50MP OIS • 5500mAh Battery',
      description: 'New demonstration smartphone added via Admin Dashboard.',
      images: [
        generatePhoneImage(brand, model, '#1e293b', 'front-back'),
        generatePhoneImage(brand, model, '#1e293b', 'front'),
      ],
      colors: [
        { name: 'Midnight Black', hex: '#1e293b', image: generatePhoneImage(brand, model, '#1e293b', 'front-back') },
        { name: 'Ocean Blue', hex: '#2563eb', image: generatePhoneImage(brand, model, '#2563eb', 'front-back') },
      ],
      variants: [
        { id: `v-${Date.now()}-1`, ram: '8GB', storage: '128GB', originalPrice: 29999, sellingPrice: 24999, stockCount: 12 },
        { id: `v-${Date.now()}-2`, ram: '12GB', storage: '256GB', originalPrice: 33999, sellingPrice: 28999, stockCount: 8 },
      ],
      specs: {
        processor: 'Snapdragon 7s Gen 3',
        processorTier: 'Mid-Range',
        displaySize: '6.7"',
        displayType: 'AMOLED',
        refreshRate: '120Hz',
        resolution: '2400 x 1080 FHD+',
        rearCamera: '50MP OIS + 12MP Ultra Wide',
        frontCamera: '32MP',
        cameraScore: 84,
        batteryCapacity: 5500,
        chargingSpeed: '67W Fast Charge',
        os: 'Android 15',
        connectivity: '5G',
        connectivityDetails: '5G, Wi-Fi 6E, NFC, USB-C',
        sensors: 'In-Display Fingerprint, Gyro, Accelerometer',
        dimensionsWeight: '162 x 75 x 8.0 mm • 189g',
        warranty: '1 Year Official India Warranty',
      },
      availability: 'In Stock',
      rating: 4.7,
      reviewCount: 1,
      enquiryCount: 0,
      isFeatured: true,
      isBestSeller: false,
      isLatestLaunch: true,
      isPublished: true,
      createdAt: new Date().toISOString(),
    });
  };

  const openNewAccessoryModal = () => {
    const cat: AccessoryCategory = 'Chargers';
    const name = 'LEO 65W GaN Fast Charger';
    setEditingAccessory({
      id: `acc-${Date.now()}`,
      name,
      brand: 'LEO Gear',
      category: cat,
      compatibleWith: 'All USB-C Smartphones',
      originalPrice: 2999,
      sellingPrice: 1999,
      stockStatus: 'In Stock',
      stockCount: 25,
      rating: 4.7,
      image: generateAccessoryImage(cat, name, '#4f46e5'),
      description: 'Compact GaN travel charger added from Admin Portal.',
      highlights: ['65W PD Output', 'BIS Certified'],
      isFeatured: true,
    });
  };

  const handleProductImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProduct) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingProduct({
          ...editingProduct,
          images: [reader.result, ...editingProduct.images.slice(1)],
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const tabs = [
    { id: 'products', label: 'Mobile Products' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'brands', label: 'Brands' },
    { id: 'categories', label: 'Categories' },
    { id: 'variants', label: 'Variants' },
    { id: 'specs', label: 'Specifications' },
    { id: 'pricing', label: 'Pricing & Offers' },
    { id: 'availability', label: 'Availability' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Synchronized Catalogue Manager
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            Product & Inventory Management
          </h1>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={openNewProductModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" /> Add Smartphone
          </button>
          <button
            type="button"
            onClick={openNewAccessoryModal}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <Plus className="h-4 w-4" /> Add Accessory
          </button>
        </div>
      </div>

      {/* Sub-module Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3 dark:border-slate-800">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSearchParams({ tab: t.id })}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
              activeTab === t.id
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ACCESSORIES TAB */}
      {activeTab === 'accessories' ? (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[780px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-950">
              <tr>
                <th className="p-3.5">Accessory</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Price</th>
                <th className="p-3.5">Stock</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {state.accessories.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="flex items-center gap-3 p-3.5">
                    <img src={a.image} alt={a.name} className="h-10 w-10 rounded-lg object-contain" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{a.name}</p>
                      <p className="text-[11px] text-slate-500">{a.brand}</p>
                    </div>
                  </td>
                  <td className="p-3.5 font-semibold">{a.category}</td>
                  <td className="p-3.5 font-bold">{formatINR(a.sellingPrice)}</td>
                  <td className="p-3.5">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      {a.stockStatus} ({a.stockCount})
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setEditingAccessory(a)}
                      className="mr-2 rounded-lg p-1.5 text-indigo-600 hover:bg-indigo-50"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteAccessory(a.id)}
                      className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : activeTab === 'brands' ? (
        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={newBrandName}
              onChange={(e) => setNewBrandName(e.target.value)}
              placeholder="Add tagline or update brand..."
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {state.brands.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="text-sm font-extrabold">{b.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {state.products.filter((p) => p.brand === b.name).length} models • {b.country}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => upsertBrand({ ...b, featured: !b.featured })}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    b.featured ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800'
                  }`}
                >
                  {b.featured ? 'Featured' : 'Standard'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Filter Bar for Products */}
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search model, brand, chipset..."
                className="w-full rounded-xl bg-slate-50 py-2 pl-9 pr-3 text-xs outline-none dark:bg-slate-800 dark:text-white"
              />
            </div>
            <select
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="All">All Brands</option>
              {state.brands.map((b) => (
                <option key={b.id} value={b.name}>{b.name}</option>
              ))}
            </select>
            <select
              value={availFilter}
              onChange={(e) => setAvailFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="All">All Stock</option>
              <option value="In Stock">In Stock</option>
              <option value="Limited Stock">Limited Stock</option>
              <option value="Out of Stock">Out of Stock</option>
              <option value="Pre-Order">Pre-Order</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price Low-High</option>
              <option value="price-desc">Price High-Low</option>
            </select>
          </div>

          {/* Mobile Products Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[920px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-950">
                <tr>
                  <th className="p-3.5">Smartphone</th>
                  <th className="p-3.5">Category & Specs</th>
                  <th className="p-3.5">Variants</th>
                  <th className="p-3.5">Pricing</th>
                  <th className="p-3.5">Availability</th>
                  <th className="p-3.5">Flags</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredProducts.map((p) => {
                  const disc = getDiscountPercent(p.variants[0].originalPrice, p.variants[0].sellingPrice);
                  return (
                    <tr key={p.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="flex items-center gap-3 p-3.5">
                        <img src={p.images[0]} alt={p.model} className="h-11 w-11 rounded-lg bg-slate-50 object-contain p-1 dark:bg-slate-800" />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">{p.brand} {p.model}</p>
                          <p className="text-[11px] text-slate-500">{p.colors.length} colours • {p.specs.connectivity}</p>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <p className="font-semibold">{p.category}</p>
                        <p className="text-[11px] text-slate-500">{p.specs.processor}</p>
                      </td>
                      <td className="p-3.5">
                        {p.variants.map((v) => (
                          <span
                            key={v.id}
                            className="mr-1 mb-1 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold dark:bg-slate-800"
                          >
                            {v.ram}/{v.storage}
                          </span>
                        ))}
                      </td>
                      <td className="p-3.5">
                        <p className="font-extrabold text-slate-900 dark:text-white">
                          {formatINR(p.variants[0].sellingPrice)}
                        </p>
                        {disc > 0 && (
                          <p className="text-[10px] text-emerald-600 font-bold">{disc}% off MRP</p>
                        )}
                      </td>
                      <td className="p-3.5">
                        <select
                          value={p.availability}
                          onChange={(e) =>
                            upsertProduct({
                              ...p,
                              availability: e.target.value as MobileProduct['availability'],
                            })
                          }
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold dark:border-slate-700 dark:bg-slate-800"
                        >
                          <option value="In Stock">In Stock</option>
                          <option value="Limited Stock">Limited Stock</option>
                          <option value="Out of Stock">Out of Stock</option>
                          <option value="Pre-Order">Pre-Order</option>
                        </select>
                      </td>
                      <td className="p-3.5">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => upsertProduct({ ...p, isFeatured: !p.isFeatured })}
                            title="Toggle Featured"
                            className={`rounded-lg p-1.5 ${
                              p.isFeatured ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400 dark:bg-slate-800'
                            }`}
                          >
                            <Star className="h-3.5 w-3.5 fill-current" />
                          </button>
                          <button
                            type="button"
                            onClick={() => upsertProduct({ ...p, isPublished: !p.isPublished })}
                            title={p.isPublished ? 'Published (click to unpublish)' : 'Unpublished (click to publish)'}
                            className={`rounded-lg p-1.5 ${
                              p.isPublished ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-500'
                            }`}
                          >
                            {p.isPublished ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setEditingProduct(p)}
                          className="mr-1.5 rounded-lg p-1.5 text-indigo-600 hover:bg-indigo-50"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(p.id)}
                          className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Edit/Add Mobile Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold">
                Edit Smartphone — {editingProduct.brand} {editingProduct.model}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                upsertProduct(editingProduct);
                setEditingProduct(null);
              }}
              className="mt-5 space-y-4 text-xs"
            >
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-bold">Brand</label>
                  <select
                    value={editingProduct.brand}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, brand: e.target.value as MobileBrandName })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    {state.brands.map((b) => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold">Model Name</label>
                  <input
                    required
                    type="text"
                    value={editingProduct.model}
                    onChange={(e) => setEditingProduct({ ...editingProduct, model: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold">Category</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value as MobileProduct['category'],
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    {['Flagship', 'Camera Centric', 'Gaming', 'All-Rounder', 'Budget 5G', 'Foldable'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Image Preview & Upload */}
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
                <img src={editingProduct.images[0]} alt="Preview" className="h-20 w-20 rounded-xl bg-slate-50 object-contain" />
                <div>
                  <p className="font-bold">Product Image Preview</p>
                  <label className="mt-1.5 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-1.5 font-bold text-indigo-700 hover:bg-indigo-100">
                    <ImagePlus className="h-3.5 w-3.5" /> Upload Custom Image
                    <input type="file" accept="image/*" onChange={handleProductImageUpload} className="hidden" />
                  </label>
                </div>
              </div>

              {/* Variants Editor */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-bold">RAM / Storage Variants & Pricing</span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProduct({
                        ...editingProduct,
                        variants: [
                          ...editingProduct.variants,
                          {
                            id: `v-${Date.now()}`,
                            ram: '12GB',
                            storage: '512GB',
                            originalPrice: 49999,
                            sellingPrice: 44999,
                            stockCount: 5,
                          },
                        ],
                      })
                    }
                    className="rounded-lg bg-indigo-50 px-2.5 py-1 font-bold text-indigo-700"
                  >
                    + Add Variant
                  </button>
                </div>
                <div className="space-y-2">
                  {editingProduct.variants.map((v, idx) => (
                    <div key={v.id} className="grid grid-cols-5 gap-2">
                      <input
                        value={v.ram}
                        onChange={(e) => {
                          const next = [...editingProduct.variants];
                          next[idx] = { ...v, ram: e.target.value };
                          setEditingProduct({ ...editingProduct, variants: next });
                        }}
                        placeholder="RAM"
                        className="rounded-lg border border-slate-200 px-2 py-1.5 dark:border-slate-700 dark:bg-slate-800"
                      />
                      <input
                        value={v.storage}
                        onChange={(e) => {
                          const next = [...editingProduct.variants];
                          next[idx] = { ...v, storage: e.target.value };
                          setEditingProduct({ ...editingProduct, variants: next });
                        }}
                        placeholder="Storage"
                        className="rounded-lg border border-slate-200 px-2 py-1.5 dark:border-slate-700 dark:bg-slate-800"
                      />
                      <input
                        type="number"
                        value={v.originalPrice}
                        onChange={(e) => {
                          const next = [...editingProduct.variants];
                          next[idx] = { ...v, originalPrice: Number(e.target.value) };
                          setEditingProduct({ ...editingProduct, variants: next });
                        }}
                        placeholder="MRP"
                        className="rounded-lg border border-slate-200 px-2 py-1.5 dark:border-slate-700 dark:bg-slate-800"
                      />
                      <input
                        type="number"
                        value={v.sellingPrice}
                        onChange={(e) => {
                          const next = [...editingProduct.variants];
                          next[idx] = { ...v, sellingPrice: Number(e.target.value) };
                          setEditingProduct({ ...editingProduct, variants: next });
                        }}
                        placeholder="Offer Price"
                        className="rounded-lg border border-slate-200 px-2 py-1.5 dark:border-slate-700 dark:bg-slate-800"
                      />
                      <input
                        type="number"
                        value={v.stockCount}
                        onChange={(e) => {
                          const next = [...editingProduct.variants];
                          next[idx] = { ...v, stockCount: Number(e.target.value) };
                          setEditingProduct({ ...editingProduct, variants: next });
                        }}
                        placeholder="Stock"
                        className="rounded-lg border border-slate-200 px-2 py-1.5 dark:border-slate-700 dark:bg-slate-800"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Specs */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-bold">Processor</label>
                  <input
                    value={editingProduct.specs.processor}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        specs: { ...editingProduct.specs, processor: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold">Rear Camera</label>
                  <input
                    value={editingProduct.specs.rearCamera}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        specs: { ...editingProduct.specs, rearCamera: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold">Battery (mAh)</label>
                  <input
                    type="number"
                    value={editingProduct.specs.batteryCapacity}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        specs: { ...editingProduct.specs, batteryCapacity: Number(e.target.value) },
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold">Charging Speed</label>
                  <input
                    value={editingProduct.specs.chargingSpeed}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        specs: { ...editingProduct.specs, chargingSpeed: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-5 py-2 font-bold text-white hover:bg-indigo-700"
                >
                  Save & Sync to Website
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit/Add Accessory Modal */}
      {editingAccessory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              upsertAccessory(editingAccessory);
              setEditingAccessory(null);
            }}
            className="w-full max-w-md space-y-3 rounded-2xl bg-white p-6 text-xs shadow-xl dark:bg-slate-900"
          >
            <h3 className="text-base font-bold">Save Accessory</h3>
            <input
              required
              value={editingAccessory.name}
              onChange={(e) => setEditingAccessory({ ...editingAccessory, name: e.target.value })}
              placeholder="Accessory Name"
              className="w-full rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={editingAccessory.originalPrice}
                onChange={(e) =>
                  setEditingAccessory({ ...editingAccessory, originalPrice: Number(e.target.value) })
                }
                placeholder="Original Price"
                className="rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
              <input
                type="number"
                value={editingAccessory.sellingPrice}
                onChange={(e) =>
                  setEditingAccessory({ ...editingAccessory, sellingPrice: Number(e.target.value) })
                }
                placeholder="Selling Price"
                className="rounded-xl border px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingAccessory(null)} className="rounded-xl border px-3 py-2">
                Cancel
              </button>
              <button type="submit" className="rounded-xl bg-indigo-600 px-4 py-2 font-bold text-white">
                Save Accessory
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
