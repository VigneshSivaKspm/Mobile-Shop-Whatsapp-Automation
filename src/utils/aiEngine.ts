import type { ChatMessage, MobileBrandName, MobileProduct, ShopState } from '../types';
import { formatINR } from './formatters';

export interface PreferenceProfile {
  budgetMax?: number;
  preferredBrand?: MobileBrandName | 'Any';
  usage?: 'All-Rounder' | 'Camera' | 'Gaming' | 'Battery' | 'Compact' | 'Business';
  gamingLevel?: 'Casual' | 'Competitive';
  cameraPriority?: 'Standard' | 'Pro Photography';
  batteryPriority?: 'Standard' | 'Heavy 5500mAh+';
  minStorageGB?: number;
}

function detectLanguage(text: string): 'en' | 'ta' | 'tanglish' {
  if (/[\u0B80-\u0BFF]/.test(text)) return 'ta';
  const tanglishTokens = [
    'kulla', 'nalla', 'sollunga', 'venum', 'irukka', 'evlo', 'bro', 'anna', 'boss',
    'pannunga', 'pa', 'la', 'oda', 'ku', 'enna', 'best ah', 'edhu', 'vanakkam',
  ];
  const lower = text.toLowerCase();
  if (tanglishTokens.some((t) => new RegExp(`\\b${t}\\b`, 'i').test(lower) || lower.includes(t))) {
    return 'tanglish';
  }
  return 'en';
}

function extractBudget(text: string): number | undefined {
  const cleaned = text.replace(/,/g, '').replace(/₹/g, '').toLowerCase();
  const kMatch = cleaned.match(/(\d+(?:\.\d+)?)\s*k\b/);
  if (kMatch) return Math.round(parseFloat(kMatch[1]) * 1000);
  const numMatch = cleaned.match(/\b(\d{4,6})\b/);
  if (numMatch) {
    const val = parseInt(numMatch[1], 10);
    if (val >= 5000 && val <= 250000) return val;
  }
  return undefined;
}

function detectBrands(text: string): MobileBrandName[] {
  const lower = text.toLowerCase();
  const map: Array<[string[], MobileBrandName]> = [
    [['apple', 'iphone'], 'Apple'],
    [['samsung', 'galaxy'], 'Samsung'],
    [['oneplus', 'nord'], 'OnePlus'],
    [['vivo'], 'Vivo'],
    [['oppo', 'reno', 'find x'], 'Oppo'],
    [['xiaomi', 'redmi', 'mi '], 'Xiaomi'],
    [['realme', 'narzo'], 'Realme'],
    [['motorola', 'moto', 'razr'], 'Motorola'],
    [['nothing', 'cmf'], 'Nothing'],
    [['pixel', 'google'], 'Google Pixel'],
    [['iqoo'], 'iQOO'],
    [['poco'], 'POCO'],
  ];
  const found: MobileBrandName[] = [];
  for (const [keys, brand] of map) {
    if (keys.some((k) => lower.includes(k))) found.push(brand);
  }
  return found;
}

export function recommendByPreferences(products: MobileProduct[], prefs: PreferenceProfile): MobileProduct[] {
  const published = products.filter((p) => p.isPublished && p.availability !== 'Out of Stock');
  const scored = published.map((p) => {
    const price = p.variants[0]?.sellingPrice ?? 0;
    let score = p.rating * 10;

    if (prefs.budgetMax) {
      if (price <= prefs.budgetMax) score += 35;
      else if (price <= prefs.budgetMax * 1.12) score += 10;
      else score -= 40;
    }
    if (prefs.preferredBrand && prefs.preferredBrand !== 'Any') {
      if (p.brand === prefs.preferredBrand) score += 35;
      else score -= 10;
    }
    if (prefs.usage === 'Camera' || prefs.cameraPriority === 'Pro Photography') {
      score += p.specs.cameraScore * 0.45;
      if (p.category === 'Camera Centric') score += 15;
    }
    if (prefs.usage === 'Gaming' || prefs.gamingLevel === 'Competitive') {
      if (p.category === 'Gaming') score += 25;
      if (p.specs.processorTier === 'Flagship') score += 20;
      if (p.specs.refreshRate.includes('144')) score += 10;
    }
    if (prefs.usage === 'Battery' || prefs.batteryPriority === 'Heavy 5500mAh+') {
      if (p.specs.batteryCapacity >= 5500) score += 25;
      if (p.specs.batteryCapacity >= 6000) score += 15;
    }
    if (prefs.minStorageGB) {
      const hasStorage = p.variants.some((v) => parseInt(v.storage, 10) >= (prefs.minStorageGB ?? 0));
      score += hasStorage ? 12 : -15;
    }
    return { product: p, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.product);
}

export function generateSimulatedAIReply(
  userText: string,
  state: ShopState,
  activePrefs?: PreferenceProfile
): ChatMessage {
  const lower = userText.toLowerCase().trim();
  const lang = detectLanguage(userText);
  const now = new Date().toISOString();
  const kb = state.knowledgeBase;

  const published = state.products.filter((p) => p.isPublished);

  // 1. Check ticket ID tracking
  const ticketMatch = userText.match(/LEO-SRV-\d+/i);
  if (ticketMatch) {
    const ticketId = ticketMatch[0].toUpperCase();
    const ticket = state.repairRequests.find((r) => r.id.toUpperCase() === ticketId);
    if (ticket) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        timestamp: now,
        language: lang,
        repairReferenceId: ticket.id,
        text: `Repair Ticket ${ticket.id} (${ticket.brand} ${ticket.model}): Current stage is "${ticket.status}". Estimated charge: ${formatINR(ticket.estimatedCharge)}. Technician note: ${ticket.technicianNotes}`,
        quickReplies: ['Open Repair Tracker', 'Book another repair', 'Talk to store desk'],
      };
    }
  }

  // 2. Check Admin custom Knowledge Base entries
  for (const entry of kb.customEntries) {
    const kws = entry.keywords.split(',').map((k) => k.trim().toLowerCase()).filter(Boolean);
    if (kws.some((kw) => lower.includes(kw))) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        timestamp: now,
        language: lang,
        text: `${entry.answer} (Demo Knowledge Base)`,
        quickReplies: ['Best mobile under ₹15,000', 'Show available 5G mobiles', 'Store timings & address'],
      };
    }
  }

  // 3. Direct model name lookup
  const exactModel = published.find((p) => lower.includes(p.model.toLowerCase()));
  if (exactModel) {
    const baseVar = exactModel.variants[0];
    const reply =
      lang === 'ta'
        ? `${exactModel.brand} ${exactModel.model} (${baseVar.ram}/${baseVar.storage}) டெமோ விலை ${formatINR(baseVar.sellingPrice)}. ${exactModel.specs.processor}, ${exactModel.specs.rearCamera} கேமரா மற்றும் ${exactModel.specs.batteryCapacity}mAh பேட்டரி உள்ளது.`
        : lang === 'tanglish'
        ? `${exactModel.brand} ${exactModel.model} (${baseVar.ram}/${baseVar.storage}) demo price ${formatINR(baseVar.sellingPrice)} bro! ${exactModel.specs.processor} chip, ${exactModel.specs.batteryCapacity}mAh battery & ${exactModel.availability} status-la irukku.`
        : `${exactModel.brand} ${exactModel.model} (${baseVar.ram}/${baseVar.storage}) is listed at ${formatINR(baseVar.sellingPrice)} (MRP ${formatINR(baseVar.originalPrice)}). Powered by ${exactModel.specs.processor} with ${exactModel.specs.rearCamera} and ${exactModel.specs.batteryCapacity}mAh battery.`;
    return {
      id: `ai-${Date.now()}`,
      sender: 'assistant',
      timestamp: now,
      language: lang,
      text: reply,
      recommendedProductIds: [exactModel.id],
      quickReplies: ['Compare with another phone', 'Exchange & EMI options', 'Show similar phones'],
    };
  }

  // 4. Repair / screen replacement / service cost
  if (/screen|display|battery\s*replace|repair|broken|crack|water\s*damage|charging\s*port|service/i.test(lower)) {
    const matchedServices = state.serviceCategories.filter((s) =>
      lower.includes('screen') || lower.includes('display')
        ? s.name.toLowerCase().includes('display') || s.name.toLowerCase().includes('touch')
        : lower.includes('battery')
        ? s.name.toLowerCase().includes('battery')
        : true
    ).slice(0, 3);
    const listText = matchedServices
      .map((s) => `• ${s.name}: from ${formatINR(s.startingPrice)} (${s.estimatedTime}, ${s.warrantyPeriod} warranty)`)
      .join('\n');
    return {
      id: `ai-${Date.now()}`,
      sender: 'assistant',
      timestamp: now,
      language: lang,
      text:
        lang === 'tanglish'
          ? `LEO Express Repair-la genuine parts & warranty kidaikkum:\n${listText}\nRepair booking page-la book pannunga!`
          : `Here are our demo repair service estimates at LEO Mobile Shop:\n${listText}\n${kb.repairTurnaround}`,
      quickReplies: ['Book a repair online', 'Track my repair ID', 'Best mobile under ₹25,000'],
    };
  }

  // 5. Store info / warranty / return / EMI
  if (/address|location|timing|open|hours|where|shop|contact|phone/i.test(lower)) {
    return {
      id: `ai-${Date.now()}`,
      sender: 'assistant',
      timestamp: now,
      language: lang,
      text: `${kb.shopName} (${kb.companyName}): ${kb.address}. Hours: ${kb.workingHours}. Phone/WhatsApp: ${kb.phone}.`,
      quickReplies: ['EMI & Exchange policy', 'Return & Warranty info', 'Latest flagship launches'],
    };
  }
  if (/warranty|return|exchange|emi|finance|bajaj/i.test(lower)) {
    return {
      id: `ai-${Date.now()}`,
      sender: 'assistant',
      timestamp: now,
      language: lang,
      text: `Warranty: ${kb.warrantyPolicy}\nReturns: ${kb.returnPolicy}\nEMI & Exchange: ${kb.emiInfo} ${kb.exchangePolicy}`,
      quickReplies: ['Best mobile under ₹30,000', 'Compare iPhone and Samsung', 'Active bank offers'],
    };
  }

  // 6. Compare two brands (e.g., "Compare iPhone and Samsung")
  const brandsMentioned = detectBrands(lower);
  if ((lower.includes('compare') || lower.includes('vs')) && brandsMentioned.length >= 2) {
    const picks = brandsMentioned
      .map((b) => published.find((p) => p.brand === b && p.isFeatured) || published.find((p) => p.brand === b))
      .filter((p): p is MobileProduct => Boolean(p))
      .slice(0, 3);
    return {
      id: `ai-${Date.now()}`,
      sender: 'assistant',
      timestamp: now,
      language: lang,
      text: `Demo Comparison Ready: Here are the flagship contenders from ${brandsMentioned.join(' vs ')}. Tap "View" or open our side-by-side Compare page to inspect processor, camera, and battery highlights.`,
      recommendedProductIds: picks.map((p) => p.id),
      quickReplies: ['Best gaming smartphone', 'Best camera mobile under ₹30,000', 'Open Comparison Page'],
    };
  }

  // 7. Budget / Camera / Gaming / Battery / 5G recommendations
  const budget = extractBudget(lower) ?? activePrefs?.budgetMax;
  const wantsCamera = /camera|photo|selfie|portrait|zeiss|leica|கேமரா/i.test(lower) || activePrefs?.usage === 'Camera';
  const wantsGaming = /gaming|bgmi|pubg|fps|snapdragon|performance|கேமிங்/i.test(lower) || activePrefs?.usage === 'Gaming';
  const wantsBattery = /battery|backup|mah|charging|பேட்டரி/i.test(lower) || activePrefs?.usage === 'Battery';
  const wants5G = /5g/i.test(lower);

  let pool = published.filter((p) => p.availability !== 'Out of Stock');
  if (brandsMentioned.length > 0) {
    pool = pool.filter((p) => brandsMentioned.includes(p.brand));
  }
  if (budget) {
    const withinBudget = pool.filter((p) => (p.variants[0]?.sellingPrice ?? 0) <= budget);
    if (withinBudget.length > 0) pool = withinBudget;
  }
  if (wants5G) {
    pool = pool.filter((p) => p.specs.connectivity === '5G');
  }

  pool = [...pool].sort((a, b) => {
    if (wantsCamera) return b.specs.cameraScore - a.specs.cameraScore;
    if (wantsBattery) return b.specs.batteryCapacity - a.specs.batteryCapacity;
    if (wantsGaming) {
      const aScore = (a.category === 'Gaming' ? 30 : 0) + (a.specs.processorTier === 'Flagship' ? 20 : 10) + a.rating * 5;
      const bScore = (b.category === 'Gaming' ? 30 : 0) + (b.specs.processorTier === 'Flagship' ? 20 : 10) + b.rating * 5;
      return bScore - aScore;
    }
    return b.rating * 10 + (b.isBestSeller ? 5 : 0) - (a.rating * 10 + (a.isBestSeller ? 5 : 0));
  });

  const topPicks = pool.slice(0, 3);
  if (topPicks.length > 0) {
    const criteria: string[] = [];
    if (brandsMentioned.length) criteria.push(brandsMentioned.join('/'));
    if (wantsCamera) criteria.push('top camera');
    if (wantsGaming) criteria.push('high-FPS gaming');
    if (wantsBattery) criteria.push('long battery backup');
    if (wants5G) criteria.push('5G');
    if (budget) criteria.push(`under ${formatINR(budget)}`);

    const summaryLabel = criteria.length ? criteria.join(' • ') : 'best overall value';
    const text =
      lang === 'ta'
        ? `வணக்கம்! உங்கள் தேவைக்கு (${summaryLabel}) சிறந்த LEO Mobile Shop டெமோ பரிந்துரைகள் கீழே உள்ளன:`
        : lang === 'tanglish'
        ? `Super choice bro! Ungaloda requirement (${summaryLabel}) ku match aagura top LEO demo phones itho:`
        : `Demo AI Recommendation (${summaryLabel}): Here are the top matching smartphones from our live local catalogue:`;

    return {
      id: `ai-${Date.now()}`,
      sender: 'assistant',
      timestamp: now,
      language: lang,
      text,
      recommendedProductIds: topPicks.map((p) => p.id),
      quickReplies: [
        'Best mobile under ₹15,000',
        'Best camera mobile under ₹30,000',
        'Which mobile has good battery backup?',
        'How much does screen replacement cost?',
      ],
    };
  }

  return {
    id: `ai-${Date.now()}`,
    sender: 'assistant',
    timestamp: now,
    language: lang,
    text: `Vanakkam! I am the LEO Mobile Shop Demo AI Assistant (English / தமிழ் / Tanglish). Tell me your budget (e.g., "Best mobile under ₹15,000"), usage (Gaming / Camera / Battery), or ask about repair pricing!`,
    quickReplies: [
      'Best mobile under ₹15,000',
      'Best camera mobile under ₹30,000',
      '15000 kulla nalla 5G phone sollunga bro',
      'Compare iPhone and Samsung',
    ],
  };
}
