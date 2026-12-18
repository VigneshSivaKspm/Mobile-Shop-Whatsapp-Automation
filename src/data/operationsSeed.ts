import {
  REPAIR_STATUS_STAGES,
  type AIConversationLog,
  type AIKnowledgeBase,
  type CustomerRecord,
  type FAQItem,
  type HeroBanner,
  type MobileProduct,
  type PromoOffer,
  type QuickReplyTemplate,
  type RepairRequest,
  type RepairStatusStage,
  type SalesEnquiry,
  type ServiceCategory,
  type Testimonial,
  type WebsiteSettings,
  type WhatsAppConversation,
} from '../types';

export const SEED_SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: 'srv-1', name: 'Display replacement', description: 'Original OEM & high-refresh AMOLED/OLED display assembly replacement with TrueTone/fingerprint calibration.', startingPrice: 2499, estimatedTime: '90 mins', warrantyPeriod: '6 Months', iconName: 'MonitorSmartphone', isActive: true },
  { id: 'srv-2', name: 'Touch screen replacement', description: 'Precision OCA glass & digitizer restoration when display panel is intact but outer glass is cracked.', startingPrice: 1299, estimatedTime: '2 hours', warrantyPeriod: '3 Months', iconName: 'Fingerprint', isActive: true },
  { id: 'srv-3', name: 'Battery replacement', description: 'Zero-cycle BIS-certified battery replacement with thermal adhesive sealing and health reset.', startingPrice: 999, estimatedTime: '45 mins', warrantyPeriod: '6 Months', iconName: 'BatteryCharging', isActive: true },
  { id: 'srv-4', name: 'Charging port repair', description: 'USB-C / Lightning sub-board replacement, fast-charge IC diagnostics, and micro-cleaning.', startingPrice: 799, estimatedTime: '60 mins', warrantyPeriod: '3 Months', iconName: 'PlugZap', isActive: true },
  { id: 'srv-5', name: 'Speaker repair', description: 'Earpiece & bottom loudspeaker module replacement and acoustic mesh ultrasonic cleaning.', startingPrice: 699, estimatedTime: '45 mins', warrantyPeriod: '3 Months', iconName: 'Volume2', isActive: true },
  { id: 'srv-6', name: 'Microphone repair', description: 'Primary & noise-cancellation secondary microphone flex replacement for crystal-clear calls.', startingPrice: 649, estimatedTime: '45 mins', warrantyPeriod: '3 Months', iconName: 'Mic', isActive: true },
  { id: 'srv-7', name: 'Camera repair', description: 'Rear OIS camera module, sapphire lens glass replacement, and focus calibration.', startingPrice: 1499, estimatedTime: '2 hours', warrantyPeriod: '6 Months', iconName: 'Camera', isActive: true },
  { id: 'srv-8', name: 'Software issues', description: 'OS bootloop recovery, firmware flashing, FRP/account assistance, and data backup.', startingPrice: 499, estimatedTime: '60 mins', warrantyPeriod: '30 Days', iconName: 'Cpu', isActive: true },
  { id: 'srv-9', name: 'Connectivity issues', description: '5G/4G antenna flex repair, Wi-Fi/Bluetooth IC diagnostics, and SIM tray restoration.', startingPrice: 899, estimatedTime: '2 hours', warrantyPeriod: '3 Months', iconName: 'Wifi', isActive: true },
  { id: 'srv-10', name: 'Water damage inspection', description: 'Ultrasonic PCB chemical wash, corrosion removal, and short-circuit board recovery.', startingPrice: 799, estimatedTime: '4–6 hours', warrantyPeriod: '30 Days', iconName: 'Droplets', isActive: true },
  { id: 'srv-11', name: 'General mobile servicing', description: 'Complete internal dust clean, thermal paste refresh, port cleaning, and 24-point health report.', startingPrice: 399, estimatedTime: '30 mins', warrantyPeriod: '30 Days', iconName: 'Wrench', isActive: true },
  { id: 'srv-12', name: 'Motherboard & IC micro-soldering', description: 'L3 chip-level PMIC, CPU reballing, and backlight filter repair under stereo microscope.', startingPrice: 2499, estimatedTime: '1–2 days', warrantyPeriod: '3 Months', iconName: 'CircuitBoard', isActive: true },
];

const CUSTOMER_NAMES = [
  'Arjun Karthikeyan', 'Priya Dharshini', 'Vikramaditya Sundar', 'Divya Bharathi', 'Surya Prakash',
  'Meenakshi Sundaram', 'Karthik Raja', 'Ananya Krishnan', 'Praveen Kumar', 'Nandhini Balasubramanian',
  'Rohan Sharma', 'Sneha Venkataraman', 'Harishankar Mani', 'Keerthana Selvam', 'Deepak Rajendran',
  'Aishwarya Natarajan', 'Manoj Prabhu', 'Swathi Narayanan', 'Vigneshwaran S', 'Pavithra Loganathan',
  'Siddharth Iyer', 'Lavanya Ramesh', 'Gowtham Chakravarthy', 'Janani Mohan', 'Ashwin Subramanian',
  'Kavya Senthil', 'Nithin Gopal', 'Shruthi Ragavan', 'Balaji Murugan', 'Harini Veerappan',
];

const CITIES = ['Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem', 'Bengaluru', 'Erode', 'Vellore'];

export function createSeedCustomers(): CustomerRecord[] {
  const brands = ['Apple', 'Samsung', 'OnePlus', 'Vivo', 'Oppo', 'Xiaomi', 'Realme', 'Nothing', 'Google Pixel', 'iQOO'] as const;
  const segments: CustomerRecord['segment'][] = ['VIP', 'Repeat', 'New', 'Service Client'];
  return CUSTOMER_NAMES.map((name, i) => {
    const slug = name.toLowerCase().replace(/[^a-z]+/g, '.');
    return {
      id: `cust-${i + 1}`,
      name,
      phone: `+91 9${800000000 + i * 317241}`,
      email: `${slug}@example.in`,
      city: CITIES[i % CITIES.length],
      segment: segments[i % segments.length],
      totalEnquiries: 1 + (i % 5),
      totalRepairs: i % 3 === 0 ? 2 : i % 2,
      preferredBrand: brands[i % brands.length],
      lastActive: new Date(2026, 11, 18 - (i % 17)).toISOString(),
      notes: i % 4 === 0 ? 'Prefers WhatsApp updates & flagship trade-in offers.' : 'Walk-in and online enquiry verified.',
    };
  });
}

export function createSeedEnquiries(products: MobileProduct[], customers: CustomerRecord[]): SalesEnquiry[] {
  const sources: SalesEnquiry['source'][] = ['Website', 'WhatsApp Simulator', 'AI Assistant', 'Walk-in'];
  const statuses: SalesEnquiry['status'][] = ['New', 'Contacted', 'Follow-up Scheduled', 'Converted', 'Closed'];
  const staff = ['Aravind (Sales Lead)', 'Nisha (Advisor)', 'Kiran (Store Exec)'];
  const messages = [
    'Looking for zero-down EMI & exchange bonus on my old phone.',
    'Please share final on-road price with GST invoice and free tempered glass.',
    'Is 256GB variant ready for pickup today evening?',
    'Comparing camera quality and battery backup before upgrading.',
    'Need corporate bulk quote / HDFC bank instant cashback details.',
  ];

  return Array.from({ length: 40 }, (_, i) => {
    const customer = customers[i % customers.length];
    const product = products[(i * 3) % products.length];
    const status = statuses[i % statuses.length];
    const dayOffset = i % 22;
    const createdDate = new Date(2026, 11, 18 - dayOffset, 10 + (i % 9), (i * 11) % 60);
    return {
      id: `ENQ-${202600 + i + 1}`,
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      customerEmail: customer.email,
      productId: product.id,
      productName: `${product.brand} ${product.model}`,
      brand: product.brand,
      source: sources[i % sources.length],
      status,
      followUpDate: status === 'Follow-up Scheduled' || status === 'New'
        ? new Date(2026, 11, 19 + (i % 5)).toISOString().slice(0, 10)
        : undefined,
      budget: product.variants[0].sellingPrice,
      message: messages[i % messages.length],
      assignedTo: staff[i % staff.length],
      createdAt: createdDate.toISOString(),
    };
  });
}

export function createSeedRepairs(customers: CustomerRecord[]): RepairRequest[] {
  const models: Array<{ brand: string; model: string }> = [
    { brand: 'Apple', model: 'iPhone 15 Pro' },
    { brand: 'Samsung', model: 'Galaxy S24 Ultra' },
    { brand: 'OnePlus', model: 'OnePlus 12R' },
    { brand: 'Vivo', model: 'Vivo V30 Pro' },
    { brand: 'Xiaomi', model: 'Redmi Note 13 Pro+' },
    { brand: 'Google Pixel', model: 'Pixel 8' },
    { brand: 'Nothing', model: 'Nothing Phone (2)' },
    { brand: 'Motorola', model: 'Edge 50 Pro' },
    { brand: 'Realme', model: 'Realme GT 6T' },
    { brand: 'iQOO', model: 'iQOO Neo 9 Pro' },
  ];
  const problems = [
    'Display cracked with green vertical line after accidental drop.',
    'Battery draining from 100% to 20% within 3 hours; slight swelling.',
    'USB-C charging port loose; fast charging disconnects intermittently.',
    'Speaker audio muffled after rain exposure; mic volume very low.',
    'Phone stuck in bootloop after overnight software update.',
    'Main rear camera lens glass shattered; OIS rattling sound.',
  ];

  return Array.from({ length: 25 }, (_, i) => {
    const cust = customers[(i + 2) % customers.length];
    const dev = models[i % models.length];
    const srv = SEED_SERVICE_CATEGORIES[i % SEED_SERVICE_CATEGORIES.length];
    const stageIndex = i % REPAIR_STATUS_STAGES.length;
    const currentStage: RepairStatusStage = REPAIR_STATUS_STAGES[stageIndex];
    const created = new Date(2026, 11, 18 - (i % 14), 9 + (i % 8), 15);
    const estCharge = srv.startingPrice + ((i % 4) * 750);

    const history = REPAIR_STATUS_STAGES.slice(0, stageIndex + 1).map((st, sIdx) => ({
      stage: st,
      timestamp: new Date(created.getTime() + sIdx * 3600 * 1000 * 3).toISOString(),
      note:
        sIdx === 0
          ? 'Online booking logged with LEO Express Care.'
          : sIdx === 2
          ? 'Diagnostic check completed; genuine spare verified in stock.'
          : sIdx === 7
          ? 'Delivered to customer with 6-month service warranty card.'
          : `Status updated to ${st} by service desk.`,
      updatedBy: sIdx === 0 ? 'Customer Portal' : 'Senthil (Lead Technician)',
    }));

    return {
      id: `LEO-SRV-${1041 + i}`,
      customerName: cust.name,
      mobileNumber: cust.phone,
      email: cust.email,
      brand: dev.brand,
      model: dev.model,
      serviceCategory: srv.name,
      problemDescription: problems[i % problems.length],
      preferredDate: new Date(2026, 11, 18 + (i % 4)).toISOString().slice(0, 10),
      status: currentStage,
      technicianNotes: stageIndex >= 2 ? 'Board diagnostics clean. Genuine replacement part allocated from Bay B.' : 'Awaiting initial bench intake.',
      estimatedCharge: estCharge,
      finalCharge: stageIndex >= 6 ? estCharge : undefined,
      estimatedCompletionDate: new Date(2026, 11, 19 + (i % 3)).toISOString().slice(0, 10),
      customerApproval: stageIndex >= 4 ? 'Approved' : stageIndex === 3 ? 'Pending' : 'Approved',
      createdAt: created.toISOString(),
      updatedAt: history[history.length - 1].timestamp,
      history,
    };
  });
}

export function createSeedAIConversations(products: MobileProduct[], customers: CustomerRecord[]): AIConversationLog[] {
  const samplePrompts: Array<{ text: string; intent: string; lang: AIConversationLog['language']; pids: string[] }> = [
    { text: 'Best mobile under ₹15,000', intent: 'Budget Recommendation', lang: 'English', pids: [products[9]?.id, products[44]?.id, products[53]?.id].filter(Boolean) },
    { text: 'Best camera mobile under ₹30,000', intent: 'Camera Recommendation', lang: 'English', pids: [products[37]?.id, products[49]?.id, products[27]?.id].filter(Boolean) },
    { text: 'Best gaming smartphone', intent: 'Gaming Recommendation', lang: 'English', pids: [products[50]?.id, products[11]?.id, products[35]?.id].filter(Boolean) },
    { text: '15000 kulla nalla 5G phone sollunga bro', intent: 'Tanglish Budget 5G', lang: 'Tanglish', pids: [products[9]?.id, products[44]?.id].filter(Boolean) },
    { text: 'நல்ல கேமரா உள்ள 5G போன் பரிந்துரைக்கவும்', intent: 'Tamil Camera Query', lang: 'Tamil', pids: [products[17]?.id, products[46]?.id].filter(Boolean) },
    { text: 'Compare iPhone and Samsung flagship', intent: 'Brand Comparison', lang: 'English', pids: [products[0]?.id, products[5]?.id].filter(Boolean) },
    { text: 'Which mobile has good battery backup?', intent: 'Battery Query', lang: 'English', pids: [products[56]?.id, products[27]?.id, products[10]?.id].filter(Boolean) },
    { text: 'How much does screen replacement cost?', intent: 'Repair Pricing', lang: 'English', pids: [] },
  ];

  return Array.from({ length: 20 }, (_, i) => {
    const sample = samplePrompts[i % samplePrompts.length];
    const cust = customers[i % customers.length];
    const ts = new Date(2026, 11, 18 - (i % 10), 11 + (i % 8), 20).toISOString();
    return {
      id: `ai-log-${i + 1}`,
      customerName: cust.name,
      startedAt: ts,
      intent: sample.intent,
      language: sample.lang,
      recommendedCount: sample.pids.length,
      messages: [
        { id: `m-${i}-1`, sender: 'user', text: sample.text, timestamp: ts },
        {
          id: `m-${i}-2`,
          sender: 'assistant',
          text:
            sample.intent === 'Repair Pricing'
              ? 'Demo AI Estimate: Display replacements at LEO Mobile Shop start from ₹2,499 with a 6-month warranty and 90-minute express turnaround.'
              : `Demo AI Match: Based on your request (${sample.intent}), here are our top-rated demo recommendations in stock at LEO Mobile Shop.`,
          timestamp: ts,
          recommendedProductIds: sample.pids,
        },
      ],
    };
  });
}

export function createSeedWhatsAppConversations(products: MobileProduct[], customers: CustomerRecord[]): WhatsAppConversation[] {
  const tags: WhatsAppConversation['tag'][] = ['Sales', 'Repair', 'Accessory', 'General'];
  const sampleMsgs = [
    'Hi LEO Mobile Shop, is iPhone 16 Pro Desert Titanium in stock?',
    'Bro, OnePlus 13R exchange offer irukka?',
    'My repair ID LEO-SRV-1042 status update please.',
    'Do you have Anker 67W GaN charger & Spigen case for S25 Ultra?',
    'Need best 5G phone under ₹20,000 for college student.',
  ];

  return Array.from({ length: 15 }, (_, i) => {
    const cust = customers[i % customers.length];
    const prod = products[(i * 4) % products.length];
    const initials = cust.name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase();
    const ts = new Date(2026, 11, 18, 15 - (i % 12), (i * 7) % 55).toISOString();
    const tag = tags[i % tags.length];

    return {
      id: `wa-${i + 1}`,
      customerName: cust.name,
      phone: cust.phone,
      avatarInitials: initials,
      isOnline: i % 3 !== 0,
      unreadCount: i < 4 ? (i % 2) + 1 : 0,
      mode: i % 2 === 0 ? 'Auto AI' : 'Manual',
      tag,
      lastMessageAt: ts,
      messages: [
        {
          id: `wa-m-${i}-1`,
          sender: 'user',
          text: sampleMsgs[i % sampleMsgs.length],
          timestamp: ts,
        },
        {
          id: `wa-m-${i}-2`,
          sender: 'assistant',
          text:
            tag === 'Repair'
              ? `Hello ${cust.name.split(' ')[0]}! Your repair ticket is actively progressing through our QC bench. Tap Repair Tracker anytime or reply here for technician notes.`
              : `Vanakkam ${cust.name.split(' ')[0]}! Yes, we have great demo stock & instant exchange offers on ${prod.brand} ${prod.model}. Sharing details below!`,
          timestamp: ts,
          recommendedProductIds: tag === 'Repair' ? undefined : [prod.id],
        },
      ],
    };
  });
}

export const SEED_QUICK_REPLIES: QuickReplyTemplate[] = [
  { id: 'qr-1', title: 'Warm Welcome', category: 'Greeting', text: 'Vanakkam! Welcome to LEO Mobile Shop (Legendary One). How can we help you with smartphones, accessories, or express repair today?' },
  { id: 'qr-2', title: 'EMI & Exchange Info', category: 'Pricing', text: 'Zero-down EMI via Bajaj Finserv, HDFC, ICICI & SBI cards is available in-store! Bring your old phone for up to ₹35,000 instant exchange bonus.' },
  { id: 'qr-3', title: 'Repair Status Check', category: 'Repair', text: 'Please share your LEO-SRV-XXXX ticket ID so I can pull up live bench inspection notes and completion timing.' },
  { id: 'qr-4', title: 'Warranty Assurance', category: 'Warranty', text: 'All new phones include 1-year official brand India warranty + GST bill. All LEO repairs carry up to 6 months part & service warranty.' },
  { id: 'qr-5', title: 'Store Pickup Ready', category: 'Exchange', text: 'Your device is reserved at our Anna Nagar flagship showroom! Open Mon–Sun, 10:00 AM to 9:30 PM.' },
];

export const SEED_FAQS: FAQItem[] = [
  { id: 'faq-1', category: 'Sales & Pricing', isPublished: true, question: 'Are all prices shown on LEO Mobile Shop inclusive of GST?', answer: 'Yes, all demonstration retail prices shown include GST, and every purchase generates an official GST tax invoice eligible for business input credit.' },
  { id: 'faq-2', category: 'Sales & Pricing', isPublished: true, question: 'Do you offer No-Cost EMI and bank cashback?', answer: 'Yes, we support 3 to 12 month No-Cost EMI on HDFC, ICICI, SBI, Axis cards and Bajaj Finserv EMI Network (subject to demo bank terms).' },
  { id: 'faq-3', category: 'Sales & Pricing', isPublished: true, question: 'Can I exchange my old smartphone at LEO Mobile Shop?', answer: 'Yes! Bring your existing smartphone for a 5-minute diagnostic valuation and get instant exchange deduction plus brand exchange bonuses.' },
  { id: 'faq-4', category: 'Sales & Pricing', isPublished: true, question: 'Are the smartphones Indian retail sealed-box units?', answer: '100% of our smartphones are sealed-box Indian retail units with valid IMEI registration and official manufacturer warranty.' },
  { id: 'faq-5', category: 'Sales & Pricing', isPublished: true, question: 'Are the prices and specs on this site live market prices?', answer: 'No — all product prices, stock levels, and customer records in this platform are curated demonstration data showcasing LEO Mobile Shop.' },
  { id: 'faq-6', category: 'Warranty & Returns', isPublished: true, question: 'What warranty is included on new smartphones?', answer: 'Every smartphone carries a standard 1-year official brand India warranty (6 months for in-box accessories).' },
  { id: 'faq-7', category: 'Warranty & Returns', isPublished: true, question: 'What is your return or replacement policy?', answer: 'Dead-on-arrival (DOA) hardware defects reported within 7 days with original packaging are eligible for brand-authorized replacement.' },
  { id: 'faq-8', category: 'Warranty & Returns', isPublished: true, question: 'Do repairs come with a service warranty?', answer: 'Yes! Display, battery, and camera replacements carry a 6-month LEO Care warranty; ports, speakers, and mics carry 3 months.' },
  { id: 'faq-9', category: 'Warranty & Returns', isPublished: true, question: 'Do you provide accidental damage protection plans?', answer: 'Yes, LEO Shield Care+ covers 1-year screen breakage and liquid spill protection at nominal add-on rates.' },
  { id: 'faq-10', category: 'Warranty & Returns', isPublished: true, question: 'Are accessories genuine brand originals?', answer: 'Yes, we stock authorized accessories from Apple, Samsung, Anker, Spigen, Sony, JBL, and OnePlus with full brand warranty.' },
  { id: 'faq-11', category: 'Repair & Service', isPublished: true, question: 'How long does a screen or battery replacement take?', answer: 'Most battery replacements complete in 45 minutes and AMOLED display swaps in 90 minutes at our express service bay.' },
  { id: 'faq-12', category: 'Repair & Service', isPublished: true, question: 'Will my phone data remain safe during repair?', answer: 'For hardware repairs like display, battery, or charging port, your data stays untouched. Still, we recommend backing up before intake.' },
  { id: 'faq-13', category: 'Repair & Service', isPublished: true, question: 'How can I track my phone repair status?', answer: 'Use your unique Service Request ID (e.g., LEO-SRV-1041) on our Repair Tracking page for an 8-stage live timeline.' },
  { id: 'faq-14', category: 'Repair & Service', isPublished: true, question: 'Do you ask for approval before charging for repairs?', answer: 'Always! After inspection, our technician sends the estimated charge and waits at Awaiting Customer Approval before proceeding.' },
  { id: 'faq-15', category: 'Repair & Service', isPublished: true, question: 'Can you repair water-damaged phones?', answer: 'Yes, we perform ultrasonic PCB chemical cleaning and chip-level short-circuit recovery with transparent success assessment.' },
  { id: 'faq-16', category: 'Delivery & Store', isPublished: true, question: 'Where is LEO Mobile Shop located?', answer: 'We are located at 42, 2nd Avenue, Anna Nagar East, Chennai – 600102, Tamil Nadu, India.' },
  { id: 'faq-17', category: 'Delivery & Store', isPublished: true, question: 'What are your showroom and service center timings?', answer: 'We are open all 7 days from 10:00 AM to 9:30 PM, including Sundays.' },
  { id: 'faq-18', category: 'Delivery & Store', isPublished: true, question: 'Do you offer same-day local delivery?', answer: 'Yes, orders/enquiries confirmed before 5:00 PM qualify for same-day express courier within city limits.' },
  { id: 'faq-19', category: 'Delivery & Store', isPublished: true, question: 'Can I chat with your assistant in Tamil or Tanglish?', answer: 'Yes! Our simulated AI Assistant understands English, Tamil, and Tanglish queries like "15000 kulla best 5G phone".' },
  { id: 'faq-20', category: 'Delivery & Store', isPublished: true, question: 'Who built the LEO Mobile Shop platform?', answer: 'LEO Mobile Shop is powered by Legendary One — Where Innovation Meets Excellence (https://www.legendaryone.in).' },
];

export const SEED_OFFERS: PromoOffer[] = [
  { id: 'off-1', title: 'Flagship Exchange Carnival', subtitle: 'Up to ₹12,000 extra exchange bonus on iPhone 16 & Galaxy S25 Ultra', code: 'LEOEXCHANGE', discountText: 'Up to ₹12,000 Bonus', validUntil: '2026-12-31', applicableOn: 'Flagship Smartphones', accent: 'indigo', isActive: true },
  { id: 'off-2', title: 'HDFC & ICICI Instant Cashback', subtitle: 'Flat ₹5,000 instant bank discount on flagship smartphones above ₹50,000', code: 'LEOBANK5K', discountText: '₹5,000 Instant Off', validUntil: '2026-12-31', applicableOn: 'Credit Card EMI & Full Swipe', accent: 'emerald', isActive: true },
  { id: 'off-3', title: 'Express Screen Care Festival', subtitle: '20% OFF Display & Battery Replacements + Free 9H Tempered Glass', code: 'CARE20', discountText: '20% OFF + Free Glass', validUntil: '2026-12-30', applicableOn: 'All Mobile Repairs', accent: 'amber', isActive: true },
  { id: 'off-4', title: 'Student 5G Upgrade Deal', subtitle: 'Flat ₹1,500 off + Free TWS Pouch on Budget 5G phones under ₹25,000', code: 'CAMPUS5G', discountText: '₹1,500 OFF', validUntil: '2027-01-15', applicableOn: 'Budget 5G Mobiles', accent: 'cyan', isActive: true },
  { id: 'off-5', title: 'Audio & Wearables Combo', subtitle: 'Buy any Smartphone & get 25% OFF AirPods, Buds, or Smartwatches', code: 'BUNDLE25', discountText: '25% OFF Add-ons', validUntil: '2026-12-31', applicableOn: 'Accessories', accent: 'rose', isActive: true },
  { id: 'off-6', title: 'Weekend Power Saver', subtitle: 'Flat ₹400 off on 20,000mAh Power Banks & 67W GaN Chargers', code: 'POWER400', discountText: '₹400 OFF', validUntil: '2026-12-28', applicableOn: 'Chargers & Power Banks', accent: 'amber', isActive: true },
  { id: 'off-7', title: 'Zero-Cost 12M Bajaj Finserv', subtitle: 'Walk out with your dream phone at ₹0 down payment & 0% interest', code: 'ZERODOWN', discountText: '0% EMI', validUntil: '2027-01-31', applicableOn: 'Phones above ₹15,000', accent: 'indigo', isActive: true },
  { id: 'off-8', title: 'Free 24-Point Phone Spa', subtitle: 'Complimentary ultrasonic speaker & USB-C port cleaning on any visit', code: 'LEOSPA', discountText: 'FREE Service', validUntil: '2026-12-31', applicableOn: 'In-Store Walk-ins', accent: 'emerald', isActive: true },
];

export function createSeedBanners(products: MobileProduct[]): HeroBanner[] {
  return [
    {
      id: 'hero-1',
      badge: 'NEW FLAGSHIP ARRIVALS',
      title: 'iPhone 16 Pro Max & Galaxy S25 Ultra',
      subtitle: 'Experience next-gen AI cameras, Grade 5 Titanium builds, and up to ₹12,000 exchange bonus at LEO Mobile Shop.',
      ctaText: 'Explore Flagships',
      ctaLink: '/mobiles?category=Flagship',
      secondaryCtaText: 'Ask AI Assistant',
      secondaryCtaLink: '/ai-assistant',
      highlightProductId: products[0]?.id,
      themeGradient: 'from-slate-950 via-indigo-950 to-slate-900',
      isActive: true,
    },
    {
      id: 'hero-2',
      badge: '90-MINUTE EXPRESS SERVICE',
      title: 'Certified Mobile Repair & Live 8-Stage Tracking',
      subtitle: 'OEM-grade displays, zero-cycle batteries, chip-level diagnostics, and up to 6 months warranty with transparent quotes.',
      ctaText: 'Book a Repair',
      ctaLink: '/repairs',
      secondaryCtaText: 'Track Ticket ID',
      secondaryCtaLink: '/repairs?tab=track',
      highlightProductId: products[5]?.id,
      themeGradient: 'from-emerald-950 via-teal-900 to-slate-950',
      isActive: true,
    },
    {
      id: 'hero-3',
      badge: 'AI + WHATSAPP CONCIERGE DEMO',
      title: 'Smart Phone Finder in English, தமிழ் & Tanglish',
      subtitle: 'Tell our AI assistant your budget, gaming, or camera needs and compare up to 4 phones side by side instantly.',
      ctaText: 'Launch AI Finder',
      ctaLink: '/ai-assistant',
      secondaryCtaText: 'Compare Mobiles',
      secondaryCtaLink: '/compare',
      highlightProductId: products[10]?.id,
      themeGradient: 'from-indigo-950 via-violet-950 to-slate-950',
      isActive: true,
    },
  ];
}

export const SEED_TESTIMONIALS: Testimonial[] = [
  { id: 'test-1', customerName: 'Karthik Subramanian', location: 'Anna Nagar, Chennai', rating: 5, purchasedOrService: 'iPhone 16 Pro (256GB)', comment: 'Got ₹9,500 exchange value for my old iPhone 13 plus instant HDFC discount. Data transfer was done right in front of me in 20 mins!', date: '2026-12-12', isFeatured: true },
  { id: 'test-2', customerName: 'Divya Krishnan', location: 'RS Puram, Coimbatore', rating: 5, purchasedOrService: 'Galaxy S24 Ultra Display Repair', comment: 'Tracked all 8 stages online from inspection to QC. Original AMOLED display replaced in under 2 hours with 6-month warranty.', date: '2026-12-10', isFeatured: true },
  { id: 'test-3', customerName: 'Vignesh Raja', location: 'Madurai', rating: 5, purchasedOrService: 'iQOO 13 5G + Spigen Case', comment: 'The AI assistant suggested iQOO 13 vs OnePlus 13R in Tanglish and helped me pick the best 144Hz gaming phone.', date: '2026-12-08', isFeatured: true },
  { id: 'test-4', customerName: 'Ananya Iyer', location: 'Adyar, Chennai', rating: 5, purchasedOrService: 'Vivo X200 Pro', comment: 'Best ZEISS camera phone demo in the city! Staff let me test portrait shots indoors before deciding.', date: '2026-12-05', isFeatured: true },
];

export const SEED_KNOWLEDGE_BASE: AIKnowledgeBase = {
  shopName: 'LEO Mobile Shop',
  companyName: 'Legendary One',
  tagline: 'Where Innovation Meets Excellence',
  website: 'https://www.legendaryone.in',
  phone: '+91 98400 12345',
  whatsappNumber: '+91 98400 12345',
  email: 'care@leomobileshop.in',
  address: '42, 2nd Avenue, Anna Nagar East, Chennai – 600102, Tamil Nadu',
  workingHours: 'Monday to Sunday: 10:00 AM – 9:30 PM (Open all 7 days)',
  returnPolicy: '7-day DOA replacement on sealed retail units with original box & GST bill. Accessories carry 7-day replacement for manufacturing defects.',
  warrantyPolicy: '1 Year official brand India warranty on all smartphones. 6 Months LEO Care warranty on display, battery & camera repairs.',
  exchangePolicy: 'Instant 5-minute valuation for old smartphones with up to ₹12,000 additional exchange bonus on flagship upgrades.',
  emiInfo: 'Zero-down EMI via Bajaj Finserv, HDFC, ICICI, SBI & Axis cards for 3 to 12 months.',
  repairTurnaround: 'Battery & speaker repairs: 45 mins | Display replacement: 90 mins | Water damage & motherboard IC: 6–24 hours.',
  customEntries: [
    { id: 'kb-1', keywords: 'gst, invoice, bill, corporate', question: 'Do you provide GST invoice?', answer: 'Yes! Every purchase and repair at LEO Mobile Shop comes with an official GST tax invoice.' },
    { id: 'kb-2', keywords: 'screen, display, broken, crack, glass', question: 'How much does screen replacement cost?', answer: 'Display replacements start from ₹2,499 (LCD/AMOLED) and outer touch glass starts from ₹1,299 depending on model, with 6 months warranty.' },
    { id: 'kb-3', keywords: 'timing, open, sunday, hours, location, address', question: 'Where is the shop and what are the timings?', answer: 'LEO Mobile Shop is at 42, 2nd Avenue, Anna Nagar East, Chennai. Open Mon–Sun, 10:00 AM to 9:30 PM.' },
  ],
};

export const SEED_WEBSITE_SETTINGS: WebsiteSettings = {
  heroAutoplay: true,
  showDemoNotice: true,
  enableAiWidget: true,
  enableWhatsappWidget: true,
  featuredSectionTitle: 'Flagship & Trending Smartphones',
  announcementText: 'DEMO PLATFORM • Festive Exchange Bonus up to ₹12,000 + 90-Min Express Repair • Powered by Legendary One',
};
