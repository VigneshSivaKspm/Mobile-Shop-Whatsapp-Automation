import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowLeftRight,
  BatteryCharging,
  Camera,
  Check,
  Cpu,
  Heart,
  Layers,
  MessageCircle,
  Monitor,
  Radio,
  Ruler,
  ShieldCheck,
  Smartphone,
  Star,
  Wifi,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { formatINR, getDiscountPercent } from '../../utils/formatters';
import { ProductCard } from '../../components/common/ProductCard';
import { EnquiryModal } from '../../components/common/EnquiryModal';

export const MobileDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    state,
    toggleWishlist,
    toggleCompare,
    createWhatsAppConversation,
    sendWhatsAppMessage,
  } = useShop();

  const product = state.products.find((p) => p.id === id);

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [enquiryTarget, setEnquiryTarget] = useState<{
    id?: string;
    name: string;
    brand?: string;
    price?: number;
  } | null>(null);

  const relatedMobiles = useMemo(() => {
    if (!product) return [];
    return state.products
      .filter(
        (p) =>
          p.id !== product.id &&
          p.isPublished &&
          (p.brand === product.brand || p.category === product.category)
      )
      .slice(0, 4);
  }, [state.products, product]);

  const recommendedAccessories = useMemo(() => {
    if (!product) return [];
    return state.accessories
      .filter(
        (a) =>
          a.compatibleWith.toLowerCase().includes(product.brand.toLowerCase()) ||
          a.compatibleWith.toLowerCase().includes('universal') ||
          a.isFeatured
      )
      .slice(0, 4);
  }, [state.accessories, product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <Smartphone className="mx-auto h-12 w-12 text-slate-400" />
        <h1 className="mt-4 text-2xl font-bold">Smartphone not found</h1>
        <Link
          to="/mobiles"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Catalogue
        </Link>
      </div>
    );
  }

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const discount = getDiscountPercent(activeVariant.originalPrice, activeVariant.sellingPrice);
  const isWishlisted = state.wishlistIds.includes(product.id);
  const isCompared = state.compareIds.includes(product.id);

  const galleryImages = [
    activeColor?.image || product.images[0],
    ...product.images.slice(1),
  ].filter(Boolean);

  const handleWhatsAppEnquire = () => {
    const convId = createWhatsAppConversation('Website Customer', '+91 98400 99887', 'Sales');
    sendWhatsAppMessage(
      convId,
      {
        id: `wa-u-${Date.now()}`,
        sender: 'user',
        text: `Hi LEO Mobile Shop! I want details for ${product.brand} ${product.model} (${activeVariant.ram}/${activeVariant.storage}, ${activeColor?.name}). Demo price ${formatINR(activeVariant.sellingPrice)}.`,
        timestamp: new Date().toISOString(),
      },
      false
    );
    sendWhatsAppMessage(
      convId,
      {
        id: `wa-a-${Date.now() + 1}`,
        sender: 'assistant',
        text: `Vanakkam! ${product.brand} ${product.model} (${activeVariant.ram}/${activeVariant.storage}) in ${activeColor?.name} is currently ${product.availability}. You can avail up to ₹12,000 exchange bonus + 0% EMI!`,
        timestamp: new Date().toISOString(),
        recommendedProductIds: [product.id],
      },
      false
    );
    navigate(`/whatsapp-simulator?conv=${convId}`);
  };

  const specGroups = [
    { icon: Cpu, label: 'Processor & Performance', value: `${product.specs.processor} (${product.specs.processorTier} Tier) • ${activeVariant.ram} RAM / ${activeVariant.storage} Storage` },
    { icon: Monitor, label: 'Display Specifications', value: `${product.specs.displaySize} ${product.specs.displayType} • ${product.specs.refreshRate} Refresh • ${product.specs.resolution}` },
    { icon: Camera, label: 'Camera Specifications', value: `Rear: ${product.specs.rearCamera} | Front: ${product.specs.frontCamera} (Optics Score: ${product.specs.cameraScore}/100)` },
    { icon: BatteryCharging, label: 'Battery & Charging', value: `${product.specs.batteryCapacity} mAh • ${product.specs.chargingSpeed}` },
    { icon: Layers, label: 'Operating System', value: product.specs.os },
    { icon: Wifi, label: 'Connectivity', value: `${product.specs.connectivity} Supported • ${product.specs.connectivityDetails}` },
    { icon: Radio, label: 'Sensors', value: product.specs.sensors },
    { icon: Ruler, label: 'Dimensions & Weight', value: product.specs.dimensionsWeight },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <span>/</span>
        <Link to="/mobiles" className="hover:text-indigo-600">Mobiles</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-white">{product.brand} {product.model}</span>
      </div>

      {/* Main Product Panel */}
      <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-12 lg:p-8 dark:border-slate-800 dark:bg-slate-900">
        {/* Image Gallery */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-800/40">
            <img
              src={galleryImages[activeImageIdx] || galleryImages[0]}
              alt={`${product.brand} ${product.model}`}
              className="mx-auto h-80 w-80 object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2.5">
            {galleryImages.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImageIdx(i)}
                className={`overflow-hidden rounded-xl border p-2 transition-all ${
                  activeImageIdx === i
                    ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20 dark:bg-indigo-950/30'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800'
                }`}
              >
                <img src={img} alt={`Angle ${i + 1}`} className="mx-auto h-14 w-14 object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Configuration & Pricing */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                {product.brand} • {product.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {product.rating} ({product.reviewCount} demo reviews)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${
                  isWishlisted
                    ? 'border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900 dark:bg-rose-950/50'
                    : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
                {isWishlisted ? 'Wishlisted' : 'Wishlist'}
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${
                  isCompared
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                <ArrowLeftRight className="h-4 w-4" />
                {isCompared ? 'In Compare' : 'Compare'}
              </button>
            </div>
          </div>

          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">
            {product.model}
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">{product.tagline}</p>

          {/* Dynamic Price Block */}
          <div className="mt-5 flex flex-wrap items-baseline gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {formatINR(activeVariant.sellingPrice)}
            </span>
            {discount > 0 && (
              <>
                <span className="text-base text-slate-400 line-through">
                  {formatINR(activeVariant.originalPrice)}
                </span>
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-bold text-white">
                  Save {discount}%
                </span>
              </>
            )}
            <span className="ml-auto text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {product.availability} ({activeVariant.stockCount} demo units)
            </span>
          </div>

          {/* Color Selector */}
          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Colour: <span className="text-slate-900 dark:text-white">{activeColor?.name}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => {
                    setSelectedColorIdx(idx);
                    setActiveImageIdx(0);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                    selectedColorIdx === idx
                      ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700 ring-2 ring-indigo-500/20 dark:bg-indigo-950/50 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-slate-300"
                    style={{ backgroundColor: c.hex }}
                  />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* RAM & Storage Variant Selector */}
          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              RAM & Storage Variant
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.variants.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`rounded-xl border px-4 py-2.5 text-left transition-all ${
                    selectedVariantIdx === idx
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-extrabold">
                    {selectedVariantIdx === idx && <Check className="h-3.5 w-3.5" />}
                    {v.ram} / {v.storage}
                  </div>
                  <div className={`text-[11px] ${selectedVariantIdx === idx ? 'text-indigo-100' : 'text-slate-500'}`}>
                    {formatINR(v.sellingPrice)}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Warranty & Description */}
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>{product.specs.warranty} • GST Invoice & 7-Day DOA Replacement (Demo Policy)</span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {product.description}
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleWhatsAppEnquire}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Simulator Enquiry
            </button>
            <button
              type="button"
              onClick={() =>
                setEnquiryTarget({
                  id: product.id,
                  name: `${product.brand} ${product.model} (${activeVariant.ram}/${activeVariant.storage})`,
                  brand: product.brand,
                  price: activeVariant.sellingPrice,
                })
              }
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-700"
            >
              Request Callback / Offer
            </button>
          </div>
        </div>
      </div>

      {/* Complete Specifications */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Technical Specifications ({activeVariant.ram} / {activeVariant.storage})
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {specGroups.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recommended Accessories */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Recommended Accessories for {product.model}
          </h2>
          <Link to="/accessories" className="text-sm font-semibold text-indigo-600 hover:underline">
            All Accessories →
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recommendedAccessories.map((acc) => (
            <div
              key={acc.id}
              className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <img src={acc.image} alt={acc.name} className="h-16 w-16 shrink-0 rounded-xl bg-slate-50 object-contain p-1 dark:bg-slate-800" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-slate-900 dark:text-white">{acc.name}</p>
                <p className="text-[11px] text-slate-500">{acc.category}</p>
                <div className="mt-1.5 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                    {formatINR(acc.sellingPrice)}
                  </span>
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
                    className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white dark:bg-indigo-600"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Mobiles */}
      <section className="mt-12">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Related Smartphones</h2>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {relatedMobiles.map((m) => (
            <ProductCard
              key={m.id}
              product={m}
              onEnquire={(p) =>
                setEnquiryTarget({
                  id: p.id,
                  name: `${p.brand} ${p.model}`,
                  brand: p.brand,
                  price: p.variants[0]?.sellingPrice,
                })
              }
            />
          ))}
        </div>
      </section>

      <EnquiryModal target={enquiryTarget} onClose={() => setEnquiryTarget(null)} />
    </div>
  );
};
