import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Headphones,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Wrench,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import type { MobileProduct } from '../../types';
import { formatINR, getDiscountPercent } from '../../utils/formatters';
import { ProductCard } from '../../components/common/ProductCard';
import { EnquiryModal } from '../../components/common/EnquiryModal';
import { AnimatedCounter } from '../../components/common/AnimatedCounter';

const BUDGET_TIERS = [
  { label: 'Under ₹15,000', sub: 'Everyday 5G Value', min: 0, max: 15000, accent: 'from-emerald-500 to-teal-600' },
  { label: '₹15,000 – ₹30,000', sub: 'AMOLED & Fast Charge', min: 15000, max: 30000, accent: 'from-blue-500 to-indigo-600' },
  { label: '₹30,000 – ₹55,000', sub: 'Pro Camera & Gaming', min: 30000, max: 55000, accent: 'from-violet-500 to-purple-600' },
  { label: '₹55,000+ Flagships', sub: 'Titanium & AI Titans', min: 55000, max: 300000, accent: 'from-slate-800 to-slate-950' },
];

export const HomePage: React.FC = () => {
  const { state } = useShop();
  const [slideIdx, setSlideIdx] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(state.faqs[0]?.id ?? null);
  const [enquiryTarget, setEnquiryTarget] = useState<{
    id?: string;
    name: string;
    brand?: string;
    price?: number;
  } | null>(null);

  const activeBanners = state.heroBanners.filter((b) => b.isActive);
  const currentBanner = activeBanners[slideIdx % Math.max(activeBanners.length, 1)];

  useEffect(() => {
    if (!state.websiteSettings.heroAutoplay || activeBanners.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % activeBanners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [state.websiteSettings.heroAutoplay, activeBanners.length]);

  const publishedProducts = state.products.filter((p) => p.isPublished);
  const latestLaunches = publishedProducts.filter((p) => p.isLatestLaunch).slice(0, 4);
  const bestSellers = publishedProducts.filter((p) => p.isBestSeller).slice(0, 4);
  const featuredPhones = publishedProducts.filter((p) => p.isFeatured).slice(0, 4);
  const featuredAccessories = state.accessories.filter((a) => a.isFeatured).slice(0, 4);
  const activeOffers = state.offers.filter((o) => o.isActive).slice(0, 4);
  const publishedFaqs = state.faqs.filter((f) => f.isPublished).slice(0, 6);

  const handleEnquireProduct = (p: MobileProduct) => {
    setEnquiryTarget({
      id: p.id,
      name: `${p.brand} ${p.model}`,
      brand: p.brand,
      price: p.variants[0]?.sellingPrice,
    });
  };

  const highlightProduct = currentBanner?.highlightProductId
    ? publishedProducts.find((p) => p.id === currentBanner.highlightProductId) || publishedProducts[0]
    : publishedProducts[0];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Carousel */}
      {currentBanner && (
        <section className="relative overflow-hidden">
          <div className={`bg-gradient-to-br ${currentBanner.themeGradient} text-white`}>
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentBanner.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="grid items-center gap-10 lg:grid-cols-12"
                >
                  <div className="lg:col-span-7">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold tracking-wider text-indigo-200">
                      <Sparkles className="h-3.5 w-3.5" />
                      {currentBanner.badge}
                    </span>
                    <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl lg:leading-[1.12]">
                      {currentBanner.title}
                    </h1>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                      {currentBanner.subtitle}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Link
                        to={currentBanner.ctaLink}
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-lg transition-transform hover:scale-[1.02]"
                      >
                        {currentBanner.ctaText}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        to={currentBanner.secondaryCtaLink}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                      >
                        {currentBanner.secondaryCtaText}
                      </Link>
                    </div>

                    <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 sm:max-w-lg">
                      <div>
                        <p className="text-2xl font-extrabold">
                          <AnimatedCounter value={publishedProducts.length} suffix="+" />
                        </p>
                        <p className="text-xs text-slate-300">Demo Smartphones</p>
                      </div>
                      <div>
                        <p className="text-2xl font-extrabold">
                          <AnimatedCounter value={state.accessories.length} suffix="+" />
                        </p>
                        <p className="text-xs text-slate-300">Genuine Accessories</p>
                      </div>
                      <div>
                        <p className="text-2xl font-extrabold">90 Min</p>
                        <p className="text-xs text-slate-300">Express Care</p>
                      </div>
                    </div>
                  </div>

                  {highlightProduct && (
                    <div className="lg:col-span-5">
                      <div className="relative mx-auto max-w-sm rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold uppercase tracking-wider text-indigo-200">
                            Spotlight Deal (Demo)
                          </span>
                          <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-semibold text-emerald-300">
                            {highlightProduct.availability}
                          </span>
                        </div>
                        <img
                          src={highlightProduct.images[0]}
                          alt={highlightProduct.model}
                          className="mx-auto my-4 h-56 w-56 object-contain drop-shadow-2xl"
                        />
                        <div className="flex items-end justify-between gap-3">
                          <div>
                            <p className="text-xs text-slate-300">{highlightProduct.brand}</p>
                            <p className="text-lg font-bold text-white">{highlightProduct.model}</p>
                            <p className="text-sm font-extrabold text-indigo-300">
                              {formatINR(highlightProduct.variants[0].sellingPrice)}
                            </p>
                          </div>
                          <Link
                            to={`/mobiles/${highlightProduct.id}`}
                            className="rounded-xl bg-indigo-500 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-400"
                          >
                            View Specs
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Carousel Controls */}
              {activeBanners.length > 1 && (
                <div className="mt-8 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {activeBanners.map((b, idx) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === slideIdx ? 'w-8 bg-white' : 'w-2 bg-white/35 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSlideIdx((prev) => (prev - 1 + activeBanners.length) % activeBanners.length)}
                      aria-label="Previous slide"
                      className="rounded-full border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIdx((prev) => (prev + 1) % activeBanners.length)}
                      aria-label="Next slide"
                      className="rounded-full border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Shop by Brand */}
      <section data-aos="fade-up" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              12 Authorized Demo Brands
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              Shop by Brand
            </h2>
          </div>
          <Link
            to="/mobiles"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Browse all {publishedProducts.length} mobiles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {state.brands.map((brand) => {
            const count = publishedProducts.filter((p) => p.brand === brand.name).length;
            return (
              <Link
                key={brand.id}
                to={`/mobiles?brand=${encodeURIComponent(brand.name)}`}
                className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-extrabold text-white shadow-sm"
                  style={{ backgroundColor: brand.accentColor }}
                >
                  {brand.name.slice(0, 2).toUpperCase()}
                </div>
                <p className="mt-2.5 text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white">
                  {brand.name}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{count} Models</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest Launches */}
      <section data-aos="fade-up" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Just Arrived
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              Latest Smartphone Launches
            </h2>
          </div>
          <Link to="/mobiles?sort=newest" className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            View all new arrivals →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {latestLaunches.map((product) => (
            <ProductCard key={product.id} product={product} onEnquire={handleEnquireProduct} />
          ))}
        </div>
      </section>

      {/* Shop by Budget */}
      <section data-aos="fade-up" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Smart Price Brackets
          </span>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
            Shop by Budget
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BUDGET_TIERS.map((tier) => (
            <Link
              key={tier.label}
              to={`/mobiles?minPrice=${tier.min}&maxPrice=${tier.max}`}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${tier.accent} p-6 text-white shadow-md transition-transform hover:-translate-y-1`}
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-white/80">{tier.sub}</p>
              <p className="mt-2 text-xl font-extrabold">{tier.label}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-white/95 group-hover:underline">
                Explore Phones <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Smartphones */}
      <section data-aos="fade-up" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Handpicked Flagships
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              {state.websiteSettings.featuredSectionTitle}
            </h2>
          </div>
          <Link to="/compare" className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            Compare top models →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredPhones.map((product) => (
            <ProductCard key={product.id} product={product} onEnquire={handleEnquireProduct} />
          ))}
        </div>
      </section>

      {/* Best-Selling Mobiles */}
      <section data-aos="fade-up" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Customer Favorites
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              Best-Selling Mobiles
            </h2>
          </div>
          <Link to="/mobiles?sort=popular" className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            See all best sellers →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} onEnquire={handleEnquireProduct} />
          ))}
        </div>
      </section>

      {/* Special Offers & Discounts */}
      <section data-aos="fade-up" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Limited-Time Demo Deals
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              Special Offers & Exchange Discounts
            </h2>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activeOffers.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                    <Tag className="h-3 w-3" /> {offer.discountText}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">{offer.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {offer.subtitle}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
                <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {offer.code}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(offer.code);
                    toast.success(`Promo code ${offer.code} copied!`);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-indigo-600 dark:text-slate-300"
                >
                  <Copy className="h-3 w-3" /> Copy
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mobile Accessories Showcase */}
      <section data-aos="fade-up" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Audio, Power & Protection
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              Genuine Mobile Accessories
            </h2>
          </div>
          <Link to="/accessories" className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            <Headphones className="h-4 w-4" /> Explore all {state.accessories.length} accessories →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredAccessories.map((acc) => {
            const disc = getDiscountPercent(acc.originalPrice, acc.sellingPrice);
            return (
              <div
                key={acc.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="relative rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                  {disc > 0 && (
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      {disc}% OFF
                    </span>
                  )}
                  <img src={acc.image} alt={acc.name} className="mx-auto h-36 w-36 object-contain" />
                </div>
                <span className="mt-3 text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {acc.category}
                </span>
                <h3 className="mt-1 line-clamp-1 text-sm font-bold text-slate-900 dark:text-white">{acc.name}</h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{acc.compatibleWith}</p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div>
                    <span className="text-base font-extrabold text-slate-900 dark:text-white">
                      {formatINR(acc.sellingPrice)}
                    </span>
                    <span className="ml-1.5 text-xs text-slate-400 line-through">
                      {formatINR(acc.originalPrice)}
                    </span>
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
                    className="rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mobile Service & Repair CTA */}
      <section data-aos="fade-up" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Wrench className="h-3.5 w-3.5" /> LEO Express Care & Micro-Soldering Lab
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                Cracked Screen or Weak Battery? Get Certified Repair in 90 Minutes.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Book online in 60 seconds, receive transparent technician quotes before repair starts, and track your device live across all 8 repair stages.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {state.serviceCategories.slice(0, 6).map((srv) => (
                  <div key={srv.id} className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 dark:bg-slate-800/70">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">{srv.name}</span>
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      From {formatINR(srv.startingPrice)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/repairs"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
                >
                  Book Mobile Repair
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/repairs?tab=track"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Track Repair Status
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-slate-900 p-6 text-white dark:bg-slate-950">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  <ShieldCheck className="h-4 w-4" /> 8-Stage Live Repair Promise
                </div>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {[
                    '1. Online Booking & Unique LEO-SRV Ticket ID',
                    '2. ESD-Safe Intake & 24-Point Inspection',
                    '3. Transparent Quote & Customer Approval Gate',
                    '4. OEM-Grade Replacement & Quality Check',
                    '5. Up to 6 Months LEO Care Service Warranty',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-slate-200">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section data-aos="fade-up" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Verified Demo Stories
          </span>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
            What Customers Love About LEO Mobile Shop
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {state.testimonials.filter((t) => t.isFeatured).map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  "{t.comment}"
                </p>
              </div>
              <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{t.customerName}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.purchasedOrService} • {t.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs & Contact Info */}
      <section data-aos="fade-up" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Quick Answers
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <div className="mt-5 space-y-2.5">
              {publishedFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-bold text-slate-900 dark:text-white"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-4 py-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Visit Flagship Store
              </span>
              <h3 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
                {state.knowledgeBase.shopName}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                A Flagship Retail Showcase by {state.knowledgeBase.companyName}
              </p>

              <div className="mt-5 space-y-4 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
                  <span>{state.knowledgeBase.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-indigo-600" />
                  <span>{state.knowledgeBase.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-indigo-600" />
                  <span>{state.knowledgeBase.workingHours}</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Link
                  to="/ai-assistant"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  <Bot className="h-4 w-4" /> Ask AI Finder
                </Link>
                <Link
                  to="/whatsapp-simulator"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryModal target={enquiryTarget} onClose={() => setEnquiryTarget(null)} />
    </div>
  );
};
