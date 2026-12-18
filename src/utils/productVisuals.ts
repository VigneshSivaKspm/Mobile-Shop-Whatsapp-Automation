import type { AccessoryCategory, MobileBrandName } from '../types';

function encodeSvg(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const BRAND_PALETTES: Record<MobileBrandName, { bg1: string; bg2: string; accent: string }> = {
  Apple: { bg1: '#0f172a', bg2: '#334155', accent: '#60a5fa' },
  Samsung: { bg1: '#1e1b4b', bg2: '#312e81', accent: '#818cf8' },
  OnePlus: { bg1: '#1f1215', bg2: '#7f1d1d', accent: '#f87171' },
  Vivo: { bg1: '#0c192c', bg2: '#1e40af', accent: '#38bdf8' },
  Oppo: { bg1: '#062019', bg2: '#065f46', accent: '#34d399' },
  Xiaomi: { bg1: '#271408', bg2: '#9a3412', accent: '#fb923c' },
  Realme: { bg1: '#251e06', bg2: '#854d0e', accent: '#facc15' },
  Motorola: { bg1: '#0f172a', bg2: '#1d4ed8', accent: '#93c5fd' },
  Nothing: { bg1: '#111827', bg2: '#27272a', accent: '#e4e4e7' },
  'Google Pixel': { bg1: '#0f2419', bg2: '#1e3a5f', accent: '#6ee7b7' },
  iQOO: { bg1: '#18181b', bg2: '#4c1d95', accent: '#f59e0b' },
  POCO: { bg1: '#18181b', bg2: '#422006', accent: '#eab308' },
};

function renderCameraIsland(brand: MobileBrandName, frameColor: string): string {
  if (brand === 'Apple') {
    return `
      <rect x="64" y="54" width="64" height="64" rx="16" fill="${frameColor}" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1.5" />
      <circle cx="82" cy="72" r="11" fill="#090d16" stroke="#475569" stroke-width="2" />
      <circle cx="82" cy="72" r="5" fill="#1d4ed8" fill-opacity="0.7" />
      <circle cx="82" cy="100" r="11" fill="#090d16" stroke="#475569" stroke-width="2" />
      <circle cx="82" cy="100" r="5" fill="#0ea5e9" fill-opacity="0.6" />
      <circle cx="110" cy="86" r="11" fill="#090d16" stroke="#475569" stroke-width="2" />
      <circle cx="110" cy="86" r="5" fill="#6366f1" fill-opacity="0.6" />
      <circle cx="110" cy="66" r="4" fill="#fef08a" />
    `;
  }
  if (brand === 'Google Pixel') {
    return `
      <rect x="52" y="64" width="136" height="36" rx="18" fill="#18181b" stroke="#64748b" stroke-width="1.5" />
      <circle cx="82" cy="82" r="12" fill="#020617" stroke="#475569" stroke-width="2" />
      <circle cx="82" cy="82" r="5" fill="#38bdf8" fill-opacity="0.65" />
      <circle cx="114" cy="82" r="10" fill="#020617" stroke="#475569" stroke-width="2" />
      <circle cx="144" cy="82" r="9" fill="#020617" stroke="#475569" stroke-width="2" />
      <circle cx="168" cy="82" r="4" fill="#fef08a" />
    `;
  }
  if (brand === 'OnePlus' || brand === 'Vivo' || brand === 'Xiaomi' || brand === 'Oppo') {
    return `
      <circle cx="120" cy="96" r="38" fill="#0f172a" stroke="#64748b" stroke-width="2" />
      <circle cx="120" cy="96" r="32" fill="#020617" stroke="#334155" stroke-width="1" />
      <circle cx="105" cy="84" r="10" fill="#111827" stroke="#475569" stroke-width="1.5" />
      <circle cx="105" cy="84" r="4.5" fill="#38bdf8" fill-opacity="0.7" />
      <circle cx="135" cy="84" r="10" fill="#111827" stroke="#475569" stroke-width="1.5" />
      <circle cx="135" cy="84" r="4.5" fill="#818cf8" fill-opacity="0.7" />
      <circle cx="120" cy="112" r="10" fill="#111827" stroke="#475569" stroke-width="1.5" />
      <circle cx="120" cy="112" r="4.5" fill="#f43f5e" fill-opacity="0.6" />
    `;
  }
  if (brand === 'Nothing') {
    return `
      <rect x="64" y="54" width="38" height="72" rx="18" fill="#18181b" stroke="#a1a1aa" stroke-width="1.5" />
      <circle cx="83" cy="73" r="11" fill="#09090b" stroke="#52525b" stroke-width="2" />
      <circle cx="83" cy="107" r="11" fill="#09090b" stroke="#52525b" stroke-width="2" />
      <path d="M116 64 A34 34 0 0 1 154 96" stroke="#f4f4f5" stroke-width="3" stroke-linecap="round" fill="none" stroke-opacity="0.85" />
      <path d="M88 158 A36 36 0 1 0 152 158" stroke="#f4f4f5" stroke-width="3" stroke-linecap="round" fill="none" stroke-opacity="0.75" />
      <line x1="120" y1="212" x2="120" y2="246" stroke="#f4f4f5" stroke-width="3" stroke-linecap="round" stroke-opacity="0.75" />
    `;
  }
  // Samsung, Realme, Motorola, iQOO, POCO vertical sleek rings
  return `
    <rect x="64" y="54" width="38" height="96" rx="14" fill="#090d16" fill-opacity="0.28" />
    <circle cx="83" cy="72" r="11" fill="#020617" stroke="#94a3b8" stroke-width="2" />
    <circle cx="83" cy="72" r="5" fill="#60a5fa" fill-opacity="0.7" />
    <circle cx="83" cy="102" r="11" fill="#020617" stroke="#94a3b8" stroke-width="2" />
    <circle cx="83" cy="102" r="5" fill="#34d399" fill-opacity="0.7" />
    <circle cx="83" cy="132" r="10" fill="#020617" stroke="#94a3b8" stroke-width="2" />
    <circle cx="112" cy="87" r="4" fill="#fef08a" />
  `;
}

export function generatePhoneImage(
  brand: MobileBrandName,
  model: string,
  bodyHex = '#1e293b',
  view: 'front-back' | 'front' | 'back' | 'detail' = 'front-back'
): string {
  const pal = BRAND_PALETTES[brand];
  const shortModel = model.replace(brand, '').trim().slice(0, 18);

  if (view === 'front') {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" width="360" height="360">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="100%" stop-color="#e2e8f0" />
        </linearGradient>
        <linearGradient id="scr" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${pal.bg1}" />
          <stop offset="55%" stop-color="${pal.bg2}" />
          <stop offset="100%" stop-color="${pal.accent}" />
        </linearGradient>
      </defs>
      <rect width="360" height="360" rx="24" fill="url(#bg)" />
      <circle cx="180" cy="180" r="130" fill="${pal.accent}" fill-opacity="0.09" />
      <rect x="108" y="34" width="144" height="292" rx="26" fill="${bodyHex}" stroke="#475569" stroke-width="2.5" />
      <rect x="115" y="41" width="130" height="278" rx="21" fill="url(#scr)" />
      <rect x="155" y="49" width="50" height="10" rx="5" fill="#020617" />
      <circle cx="192" cy="54" r="2.5" fill="#1e293b" />
      <text x="180" y="128" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="28" font-weight="700" opacity="0.95">10:08</text>
      <text x="180" y="150" text-anchor="middle" fill="#e2e8f0" font-family="system-ui, sans-serif" font-size="10" font-weight="600" letter-spacing="1.5">${brand.toUpperCase()}</text>
      <rect x="132" y="246" width="96" height="36" rx="12" fill="#ffffff" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.22" />
      <text x="180" y="268" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="10" font-weight="600">${shortModel}</text>
      <rect x="155" y="308" width="50" height="3.5" rx="2" fill="#ffffff" fill-opacity="0.6" />
    </svg>`;
    return encodeSvg(svg);
  }

  if (view === 'back') {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" width="360" height="360">
      <defs>
        <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f1f5f9" />
          <stop offset="100%" stop-color="#dbeafe" />
        </linearGradient>
        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bodyHex}" />
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.85" />
        </linearGradient>
      </defs>
      <rect width="360" height="360" rx="24" fill="url(#bg2)" />
      <g transform="translate(60, 0)">
        <rect x="46" y="36" width="148" height="288" rx="26" fill="${bodyHex}" stroke="#94a3b8" stroke-width="2" />
        <rect x="50" y="40" width="140" height="280" rx="23" fill="url(#bodyGrad)" fill-opacity="0.88" />
        ${renderCameraIsland(brand, bodyHex)}
        <text x="120" y="248" text-anchor="middle" fill="#ffffff" fill-opacity="0.72" font-family="system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="2">${brand.toUpperCase()}</text>
      </g>
    </svg>`;
    return encodeSvg(svg);
  }

  if (view === 'detail') {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" width="360" height="360">
      <defs>
        <linearGradient id="bg3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${pal.bg1}" />
          <stop offset="100%" stop-color="${pal.bg2}" />
        </linearGradient>
      </defs>
      <rect width="360" height="360" rx="24" fill="url(#bg3)" />
      <circle cx="280" cy="70" r="95" fill="${pal.accent}" fill-opacity="0.18" />
      <circle cx="70" cy="290" r="110" fill="${pal.accent}" fill-opacity="0.12" />
      <rect x="96" y="46" width="168" height="268" rx="28" fill="${bodyHex}" stroke="${pal.accent}" stroke-opacity="0.5" stroke-width="2" />
      <g transform="translate(60, 12)">
        ${renderCameraIsland(brand, bodyHex)}
      </g>
      <text x="180" y="240" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="15" font-weight="700">${brand}</text>
      <text x="180" y="262" text-anchor="middle" fill="${pal.accent}" font-family="system-ui, sans-serif" font-size="12" font-weight="600">${shortModel}</text>
      <text x="180" y="286" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, sans-serif" font-size="9">PRO STUDIO OPTICS • 5G</text>
    </svg>`;
    return encodeSvg(svg);
  }

  // Default: sleek front + back angled pair
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" width="360" height="360">
    <defs>
      <linearGradient id="bgMain" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f8fafc" />
        <stop offset="100%" stop-color="#eef2ff" />
      </linearGradient>
      <linearGradient id="screenMain" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${pal.bg1}" />
        <stop offset="50%" stop-color="${pal.bg2}" />
        <stop offset="100%" stop-color="${pal.accent}" />
      </linearGradient>
    </defs>
    <rect width="360" height="360" rx="24" fill="url(#bgMain)" />
    <circle cx="180" cy="185" r="126" fill="${pal.accent}" fill-opacity="0.12" />
    <!-- Back phone slightly behind left -->
    <g transform="translate(22, 16) scale(0.84)">
      <rect x="46" y="36" width="148" height="288" rx="26" fill="${bodyHex}" stroke="#94a3b8" stroke-width="2" />
      ${renderCameraIsland(brand, bodyHex)}
      <text x="120" y="255" text-anchor="middle" fill="#ffffff" fill-opacity="0.7" font-family="system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="1.5">${brand.toUpperCase()}</text>
    </g>
    <!-- Front phone in foreground right -->
    <g transform="translate(52, 8)">
      <rect x="108" y="34" width="144" height="292" rx="26" fill="#0f172a" stroke="#64748b" stroke-width="2" />
      <rect x="114" y="40" width="132" height="280" rx="21" fill="url(#screenMain)" />
      <rect x="155" y="48" width="50" height="9" rx="4.5" fill="#020617" />
      <text x="180" y="132" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="26" font-weight="700">12:30</text>
      <text x="180" y="154" text-anchor="middle" fill="#e2e8f0" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600" letter-spacing="1.2">${brand.toUpperCase()}</text>
      <rect x="132" y="236" width="96" height="34" rx="10" fill="#ffffff" fill-opacity="0.16" stroke="#ffffff" stroke-opacity="0.28" />
      <text x="180" y="257" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600">${shortModel}</text>
      <rect x="155" y="308" width="50" height="3" rx="1.5" fill="#ffffff" fill-opacity="0.65" />
    </g>
  </svg>`;
  return encodeSvg(svg);
}

export function generateAccessoryImage(
  category: AccessoryCategory,
  title: string,
  accent = '#4f46e5'
): string {
  let art = '';
  switch (category) {
    case 'Chargers':
      art = `
        <rect x="122" y="92" width="116" height="128" rx="22" fill="#ffffff" stroke="#cbd5e1" stroke-width="3" />
        <rect x="148" y="64" width="12" height="30" rx="4" fill="#94a3b8" />
        <rect x="200" y="64" width="12" height="30" rx="4" fill="#94a3b8" />
        <rect x="154" y="182" width="52" height="14" rx="6" fill="#1e293b" />
        <path d="M180 116 L166 142 L180 142 L174 166 L194 136 L180 136 Z" fill="${accent}" />
      `;
      break;
    case 'Charging cables':
      art = `
        <circle cx="180" cy="164" r="66" fill="none" stroke="${accent}" stroke-width="10" />
        <circle cx="180" cy="164" r="52" fill="none" stroke="#334155" stroke-width="8" />
        <rect x="128" y="220" width="24" height="38" rx="6" fill="#1e293b" />
        <rect x="134" y="256" width="12" height="14" rx="2" fill="#94a3b8" />
        <rect x="208" y="220" width="24" height="38" rx="6" fill="#1e293b" />
        <rect x="214" y="256" width="12" height="14" rx="2" fill="#94a3b8" />
      `;
      break;
    case 'Earphones':
      art = `
        <rect x="115" y="112" width="130" height="118" rx="34" fill="#0f172a" stroke="#475569" stroke-width="3" />
        <line x1="115" y1="158" x2="245" y2="158" stroke="#334155" stroke-width="2" />
        <circle cx="180" cy="176" r="4" fill="${accent}" />
        <circle cx="152" cy="100" r="22" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" />
        <rect x="146" y="112" width="12" height="34" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" />
        <circle cx="208" cy="100" r="22" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" />
        <rect x="202" y="112" width="12" height="34" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" />
      `;
      break;
    case 'Headphones':
      art = `
        <path d="M96 184 C96 106, 264 106, 264 184" fill="none" stroke="#1e293b" stroke-width="18" stroke-linecap="round" />
        <path d="M108 178 C108 118, 252 118, 252 178" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round" />
        <rect x="76" y="168" width="38" height="74" rx="18" fill="#0f172a" stroke="#475569" stroke-width="3" />
        <rect x="246" y="168" width="38" height="74" rx="18" fill="#0f172a" stroke="#475569" stroke-width="3" />
      `;
      break;
    case 'Bluetooth speakers':
      art = `
        <rect x="86" y="116" width="188" height="108" rx="34" fill="#1e293b" stroke="#475569" stroke-width="3" />
        <circle cx="136" cy="170" r="32" fill="#090d16" stroke="${accent}" stroke-width="4" />
        <circle cx="136" cy="170" r="14" fill="#334155" />
        <circle cx="224" cy="170" r="32" fill="#090d16" stroke="${accent}" stroke-width="4" />
        <circle cx="224" cy="170" r="14" fill="#334155" />
      `;
      break;
    case 'Power banks':
      art = `
        <rect x="116" y="76" width="128" height="196" rx="22" fill="#0f172a" stroke="#475569" stroke-width="3" />
        <circle cx="180" cy="148" r="34" fill="none" stroke="${accent}" stroke-width="6" stroke-dasharray="160 40" />
        <path d="M182 132 L170 150 L180 150 L176 168 L192 146 L182 146 Z" fill="${accent}" />
        <text x="180" y="218" text-anchor="middle" fill="#e2e8f0" font-family="system-ui, sans-serif" font-size="14" font-weight="700">20000 mAh</text>
      `;
      break;
    case 'Mobile cases':
      art = `
        <rect x="118" y="68" width="124" height="214" rx="26" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="6" />
        <rect x="132" y="84" width="46" height="46" rx="12" fill="#0f172a" fill-opacity="0.15" stroke="${accent}" stroke-width="2" />
        <circle cx="180" cy="180" r="28" fill="none" stroke="${accent}" stroke-width="5" />
        <line x1="180" y1="214" x2="180" y2="232" stroke="${accent}" stroke-width="5" stroke-linecap="round" />
      `;
      break;
    case 'Tempered glass':
      art = `
        <rect x="110" y="70" width="124" height="210" rx="22" fill="#e0f2fe" fill-opacity="0.65" stroke="#38bdf8" stroke-width="3" />
        <rect x="124" y="84" width="124" height="210" rx="22" fill="#bae6fd" fill-opacity="0.55" stroke="${accent}" stroke-width="2.5" />
        <line x1="142" y1="114" x2="210" y2="182" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.8" />
        <line x1="142" y1="142" x2="186" y2="186" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.6" />
        <text x="186" y="254" text-anchor="middle" fill="#0f172a" font-family="system-ui, sans-serif" font-size="13" font-weight="700">9H ARMOR</text>
      `;
      break;
    case 'Smartwatches':
      art = `
        <rect x="150" y="54" width="60" height="58" rx="10" fill="#334155" />
        <rect x="150" y="236" width="60" height="58" rx="10" fill="#334155" />
        <rect x="126" y="102" width="108" height="142" rx="28" fill="#0f172a" stroke="#64748b" stroke-width="4" />
        <rect x="136" y="112" width="88" height="122" rx="22" fill="#020617" />
        <circle cx="180" cy="173" r="30" fill="none" stroke="${accent}" stroke-width="5" stroke-dasharray="140 50" />
        <text x="180" y="178" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="15" font-weight="700">10:08</text>
      `;
      break;
    case 'Mobile holders':
      art = `
        <ellipse cx="180" cy="256" rx="68" ry="16" fill="#1e293b" />
        <rect x="170" y="144" width="20" height="112" rx="6" fill="#475569" />
        <rect x="128" y="84" width="104" height="84" rx="16" fill="#0f172a" stroke="${accent}" stroke-width="4" />
        <rect x="116" y="116" width="16" height="32" rx="5" fill="${accent}" />
        <rect x="228" y="116" width="16" height="32" rx="5" fill="${accent}" />
      `;
      break;
  }

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" width="360" height="360">
    <defs>
      <linearGradient id="accBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f8fafc" />
        <stop offset="100%" stop-color="#eef2ff" />
      </linearGradient>
    </defs>
    <rect width="360" height="360" rx="24" fill="url(#accBg)" />
    <circle cx="180" cy="170" r="120" fill="${accent}" fill-opacity="0.09" />
    ${art}
    <text x="180" y="328" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="11" font-weight="600">${title.slice(0, 28)}</text>
  </svg>`;
  return encodeSvg(svg);
}
