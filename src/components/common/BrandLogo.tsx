import React, { useState } from 'react';

interface BrandLogoProps {
  compact?: boolean;
  showTagline?: boolean;
}

export const LegendaryOneLogo: React.FC<{ className?: string }> = ({ className = 'h-7 w-auto' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold tracking-wide text-white dark:bg-white dark:text-slate-900">
        <span className="inline-block h-2 w-2 rounded-full bg-indigo-500" />
        LEGENDARY ONE
      </span>
    );
  }

  return (
    <img
      src="https://www.legendaryone.in/logo.png"
      alt="Legendary One"
      onError={() => setImgFailed(true)}
      className={className}
    />
  );
};

export const LeoShopLogo: React.FC<BrandLogoProps> = ({ compact = false, showTagline = false }) => {
  return (
    <div className="inline-flex items-center gap-2.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-sm font-extrabold tracking-tight text-white shadow-sm shadow-indigo-500/30">
        LEO
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              LEO Mobile Shop
            </span>
          </div>
          {showTagline && (
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              By Legendary One
            </p>
          )}
        </div>
      )}
    </div>
  );
};
