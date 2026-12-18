import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, Heart, MessageCircle, Star, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import type { MobileProduct } from '../../types';
import { formatINR, getDiscountPercent } from '../../utils/formatters';
import { useShop } from '../../context/ShopContext';

interface ProductCardProps {
  product: MobileProduct;
  onEnquire?: (product: MobileProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onEnquire }) => {
  const { state, toggleWishlist, toggleCompare } = useShop();
  const baseVariant = product.variants[0];
  const discount = getDiscountPercent(baseVariant.originalPrice, baseVariant.sellingPrice);
  const isWishlisted = state.wishlistIds.includes(product.id);
  const isCompared = state.compareIds.includes(product.id);

  const availColors: Record<MobileProduct['availability'], string> = {
    'In Stock': 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
    'Limited Stock': 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
    'Out of Stock': 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
    'Pre-Order': 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800',
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-shadow hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Top badges & quick actions */}
      <div className="relative overflow-hidden bg-slate-50/80 p-4 dark:bg-slate-800/40">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {discount > 0 && (
              <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                {discount}% OFF
              </span>
            )}
            {product.isLatestLaunch && (
              <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-semibold text-white dark:bg-slate-700">
                NEW
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`rounded-full p-1.5 transition-colors ${
                isWishlisted
                  ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400'
                  : 'bg-white/90 text-slate-500 hover:text-rose-600 dark:bg-slate-900/90 dark:text-slate-400'
              }`}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => toggleCompare(product.id)}
              aria-label="Compare product"
              title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
              className={`rounded-full p-1.5 transition-colors ${
                isCompared
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white/90 text-slate-500 hover:text-indigo-600 dark:bg-slate-900/90 dark:text-slate-400'
              }`}
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <Link to={`/mobiles/${product.id}`} className="mt-2 block overflow-hidden rounded-xl">
          <img
            src={product.images[0]}
            alt={`${product.brand} ${product.model}`}
            loading="lazy"
            className="mx-auto h-44 w-44 object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Color dots */}
        <div className="mt-2 flex items-center justify-center gap-1.5">
          {product.colors.map((c) => (
            <span
              key={c.name}
              title={c.name}
              className="h-3 w-3 rounded-full border border-slate-300 dark:border-slate-600"
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {product.brand}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={`/mobiles/${product.id}`}
          className="mt-1 line-clamp-1 text-base font-bold text-slate-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
        >
          {product.model}
        </Link>

        <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
          {baseVariant.ram} RAM • {baseVariant.storage} • {product.specs.connectivity}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${availColors[product.availability]}`}>
            {product.availability}
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {product.specs.batteryCapacity}mAh
          </span>
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-slate-900 dark:text-white">
              {formatINR(baseVariant.sellingPrice)}
            </span>
            {discount > 0 && (
              <span className="text-xs text-slate-400 line-through">
                {formatINR(baseVariant.originalPrice)}
              </span>
            )}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              to={`/mobiles/${product.id}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Eye className="h-3.5 w-3.5" />
              View Details
            </Link>
            <button
              type="button"
              onClick={() => onEnquire?.(product)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Enquire Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
