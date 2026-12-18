import type {
  AccessoryCategory,
  AccessoryProduct,
  MobileBrand,
  MobileBrandName,
  MobileProduct,
  MobileSpecs,
} from '../types';
import { generateAccessoryImage, generatePhoneImage } from '../utils/productVisuals';

export const SEED_BRANDS: MobileBrand[] = [
  { id: 'brand-apple', name: 'Apple', country: 'USA', tagline: 'Think Different', accentColor: '#1e293b', featured: true },
  { id: 'brand-samsung', name: 'Samsung', country: 'South Korea', tagline: 'Galaxy AI & Beyond', accentColor: '#312e81', featured: true },
  { id: 'brand-oneplus', name: 'OnePlus', country: 'China', tagline: 'Never Settle', accentColor: '#dc2626', featured: true },
  { id: 'brand-vivo', name: 'Vivo', country: 'China', tagline: 'ZEISS Co-Engineered Imaging', accentColor: '#2563eb', featured: true },
  { id: 'brand-oppo', name: 'Oppo', country: 'China', tagline: 'Inspiration Ahead', accentColor: '#059669', featured: true },
  { id: 'brand-xiaomi', name: 'Xiaomi', country: 'China', tagline: 'Leica Optics & HyperOS', accentColor: '#ea580c', featured: true },
  { id: 'brand-realme', name: 'Realme', country: 'China', tagline: 'Make It Real', accentColor: '#ca8a04', featured: false },
  { id: 'brand-motorola', name: 'Motorola', country: 'USA', tagline: 'Hello Moto Edge', accentColor: '#1d4ed8', featured: false },
  { id: 'brand-nothing', name: 'Nothing', country: 'UK', tagline: 'Pure Instinct & Glyph', accentColor: '#3f3f46', featured: true },
  { id: 'brand-pixel', name: 'Google Pixel', country: 'USA', tagline: 'The Only Phone Engineered by Google', accentColor: '#0f766e', featured: true },
  { id: 'brand-iqoo', name: 'iQOO', country: 'China', tagline: 'I Quest On and On', accentColor: '#6d28d9', featured: false },
  { id: 'brand-poco', name: 'POCO', country: 'China', tagline: 'Everything You Need', accentColor: '#eab308', featured: false },
];

interface RawPhoneTemplate {
  brand: MobileBrandName;
  model: string;
  category: MobileProduct['category'];
  tagline: string;
  baseRam: string;
  baseStorage: string;
  basePrice: number;
  originalPrice: number;
  colors: Array<{ name: string; hex: string }>;
  specs: MobileSpecs;
  availability?: MobileProduct['availability'];
  rating?: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isLatestLaunch?: boolean;
}

const RAW_PHONES: RawPhoneTemplate[] = [
  // APPLE (5)
  {
    brand: 'Apple', model: 'iPhone 16 Pro Max', category: 'Flagship',
    tagline: 'Grade 5 Titanium • A18 Pro • 4K120 Dolby Vision',
    baseRam: '8GB', baseStorage: '256GB', basePrice: 139900, originalPrice: 144900,
    colors: [{ name: 'Desert Titanium', hex: '#c2a68c' }, { name: 'Black Titanium', hex: '#1f2937' }, { name: 'Natural Titanium', hex: '#94a3b8' }],
    specs: {
      processor: 'Apple A18 Pro (3nm)', processorTier: 'Flagship', displaySize: '6.9"',
      displayType: 'Super Retina XDR', refreshRate: '120Hz', resolution: '2868 x 1320',
      rearCamera: '48MP Fusion + 48MP Ultra Wide + 12MP 5x Telephoto', frontCamera: '12MP TrueDepth',
      cameraScore: 98, batteryCapacity: 4685, chargingSpeed: '45W Wired / 25W MagSafe',
      os: 'iOS 18', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, Bluetooth 5.3, USB-C 3.2, Dual eSIM',
      sensors: 'Face ID, LiDAR, Barometer, Crash Detection', dimensionsWeight: '163 x 77.6 x 8.25 mm • 227g',
      warranty: '1 Year Apple India Official Warranty',
    },
    isFeatured: true, isBestSeller: true, isLatestLaunch: true, rating: 4.9,
  },
  {
    brand: 'Apple', model: 'iPhone 16 Pro', category: 'Camera Centric',
    tagline: 'Pro Camera Control • 5x Tetraprism Telephoto',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 114900, originalPrice: 119900,
    colors: [{ name: 'Natural Titanium', hex: '#94a3b8' }, { name: 'White Titanium', hex: '#e2e8f0' }, { name: 'Black Titanium', hex: '#1f2937' }],
    specs: {
      processor: 'Apple A18 Pro (3nm)', processorTier: 'Flagship', displaySize: '6.3"',
      displayType: 'Super Retina XDR', refreshRate: '120Hz', resolution: '2622 x 1206',
      rearCamera: '48MP Fusion + 48MP Ultra Wide + 12MP 5x Telephoto', frontCamera: '12MP TrueDepth',
      cameraScore: 97, batteryCapacity: 3582, chargingSpeed: '45W Wired / 25W MagSafe',
      os: 'iOS 18', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, Bluetooth 5.3, USB-C',
      sensors: 'Face ID, LiDAR, Gyro, Proximity', dimensionsWeight: '149.6 x 71.5 x 8.25 mm • 199g',
      warranty: '1 Year Apple India Official Warranty',
    },
    isFeatured: true, isLatestLaunch: true, rating: 4.9,
  },
  {
    brand: 'Apple', model: 'iPhone 16', category: 'All-Rounder',
    tagline: 'A18 Chip • Action Button • Camera Control',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 74900, originalPrice: 79900,
    colors: [{ name: 'Ultramarine', hex: '#3b82f6' }, { name: 'Teal', hex: '#14b8a6' }, { name: 'Black', hex: '#111827' }],
    specs: {
      processor: 'Apple A18 (3nm)', processorTier: 'Flagship', displaySize: '6.1"',
      displayType: 'Super Retina XDR', refreshRate: '60Hz', resolution: '2556 x 1179',
      rearCamera: '48MP Fusion + 12MP Ultra Wide', frontCamera: '12MP TrueDepth',
      cameraScore: 91, batteryCapacity: 3561, chargingSpeed: '30W Wired / 25W MagSafe',
      os: 'iOS 18', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, Bluetooth 5.3, USB-C',
      sensors: 'Face ID, Barometer, Accelerometer', dimensionsWeight: '147.6 x 71.6 x 7.8 mm • 170g',
      warranty: '1 Year Apple India Official Warranty',
    },
    isBestSeller: true, isLatestLaunch: true, rating: 4.8,
  },
  {
    brand: 'Apple', model: 'iPhone 15', category: 'All-Rounder',
    tagline: 'Dynamic Island • 48MP Main • USB-C',
    baseRam: '6GB', baseStorage: '128GB', basePrice: 61900, originalPrice: 69900,
    colors: [{ name: 'Blue', hex: '#93c5fd' }, { name: 'Pink', hex: '#f9a8d4' }, { name: 'Black', hex: '#1f2937' }],
    specs: {
      processor: 'Apple A16 Bionic', processorTier: 'Upper-Mid', displaySize: '6.1"',
      displayType: 'Super Retina XDR', refreshRate: '60Hz', resolution: '2556 x 1179',
      rearCamera: '48MP Main + 12MP Ultra Wide', frontCamera: '12MP TrueDepth',
      cameraScore: 88, batteryCapacity: 3349, chargingSpeed: '20W Wired / 15W MagSafe',
      os: 'iOS 18', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, Bluetooth 5.3, USB-C',
      sensors: 'Face ID, Gyro, Compass', dimensionsWeight: '147.6 x 71.6 x 7.8 mm • 171g',
      warranty: '1 Year Apple India Official Warranty',
    },
    isBestSeller: true, rating: 4.8,
  },
  {
    brand: 'Apple', model: 'iPhone 13', category: 'All-Rounder',
    tagline: 'Value iOS Entry • Cinematic Mode • A15 Bionic',
    baseRam: '4GB', baseStorage: '128GB', basePrice: 44900, originalPrice: 49900,
    colors: [{ name: 'Midnight', hex: '#0f172a' }, { name: 'Starlight', hex: '#f1f5f9' }],
    specs: {
      processor: 'Apple A15 Bionic', processorTier: 'Mid-Range', displaySize: '6.1"',
      displayType: 'Super Retina XDR', refreshRate: '60Hz', resolution: '2532 x 1170',
      rearCamera: '12MP Dual OIS Camera', frontCamera: '12MP TrueDepth',
      cameraScore: 82, batteryCapacity: 3240, chargingSpeed: '20W Wired / 15W MagSafe',
      os: 'iOS 18', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, Lightning, Dual SIM',
      sensors: 'Face ID, Gyro, Barometer', dimensionsWeight: '146.7 x 71.5 x 7.65 mm • 174g',
      warranty: '1 Year Apple India Official Warranty',
    },
    availability: 'Limited Stock', rating: 4.7,
  },

  // SAMSUNG (5)
  {
    brand: 'Samsung', model: 'Galaxy S25 Ultra', category: 'Flagship',
    tagline: 'Galaxy AI • 200MP Quad Tele • Built-in S Pen',
    baseRam: '12GB', baseStorage: '256GB', basePrice: 124999, originalPrice: 129999,
    colors: [{ name: 'Titanium Silverblue', hex: '#64748b' }, { name: 'Titanium Black', hex: '#18181b' }, { name: 'Titanium Jade', hex: '#4d7c6f' }],
    specs: {
      processor: 'Snapdragon 8 Elite for Galaxy', processorTier: 'Flagship', displaySize: '6.9"',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '3120 x 1440 QHD+',
      rearCamera: '200MP OIS + 50MP UW + 50MP 5x + 10MP 3x', frontCamera: '12MP Dual Pixel',
      cameraScore: 99, batteryCapacity: 5000, chargingSpeed: '45W Wired / 15W Wireless',
      os: 'Android 15 (One UI 7)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, UWB, USB-C 3.2',
      sensors: 'Ultrasonic Fingerprint, S Pen, Gyro, Barometer', dimensionsWeight: '162.8 x 77.6 x 8.2 mm • 218g',
      warranty: '1 Year Samsung India Warranty',
    },
    isFeatured: true, isBestSeller: true, isLatestLaunch: true, rating: 4.9,
  },
  {
    brand: 'Samsung', model: 'Galaxy Z Fold 6', category: 'Foldable',
    tagline: 'Ultra-Thin Dual AMOLED • PC-Grade Multitasking',
    baseRam: '12GB', baseStorage: '256GB', basePrice: 154999, originalPrice: 164999,
    colors: [{ name: 'Silver Shadow', hex: '#94a3b8' }, { name: 'Navy', hex: '#1e3a8a' }],
    specs: {
      processor: 'Snapdragon 8 Gen 3 for Galaxy', processorTier: 'Flagship', displaySize: '7.6" Main + 6.3" Cover',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '2160 x 1856',
      rearCamera: '50MP OIS + 12MP UW + 10MP 3x Tele', frontCamera: '10MP Cover + 4MP UDC',
      cameraScore: 90, batteryCapacity: 4400, chargingSpeed: '25W Wired / 15W Wireless',
      os: 'Android 14 (One UI 6.1.1)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6E, UWB, USB-C',
      sensors: 'Side Fingerprint, Hall, Gyro', dimensionsWeight: '153.5 x 132.6 x 5.6 mm • 239g',
      warranty: '1 Year Samsung India Care',
    },
    availability: 'Limited Stock', isFeatured: true, rating: 4.7,
  },
  {
    brand: 'Samsung', model: 'Galaxy S24 FE', category: 'All-Rounder',
    tagline: 'Flagship Galaxy AI • Triple Pro Camera • IP68',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 44999, originalPrice: 59999,
    colors: [{ name: 'Graphite', hex: '#334155' }, { name: 'Mint', hex: '#6ee7b7' }, { name: 'Blue', hex: '#60a5fa' }],
    specs: {
      processor: 'Exynos 2400e Deca-Core', processorTier: 'Upper-Mid', displaySize: '6.7"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2340 x 1080 FHD+',
      rearCamera: '50MP OIS + 12MP UW + 8MP 3x Tele', frontCamera: '10MP',
      cameraScore: 87, batteryCapacity: 4700, chargingSpeed: '25W Fast Charge / Wireless',
      os: 'Android 14 (One UI 6.1)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6E, NFC, USB-C',
      sensors: 'In-Display Fingerprint, Gyro, Virtual Proximity', dimensionsWeight: '162 x 77.3 x 8 mm • 213g',
      warranty: '1 Year Samsung India Warranty',
    },
    isBestSeller: true, rating: 4.6,
  },
  {
    brand: 'Samsung', model: 'Galaxy A55 5G', category: 'All-Rounder',
    tagline: 'Metal Frame • Gorilla Glass Victus+ • Nightography',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 32999, originalPrice: 39999,
    colors: [{ name: 'Awesome Navy', hex: '#1e293b' }, { name: 'Awesome Iceblue', hex: '#bae6fd' }],
    specs: {
      processor: 'Exynos 1480 (4nm)', processorTier: 'Mid-Range', displaySize: '6.6"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2340 x 1080 FHD+',
      rearCamera: '50MP OIS + 12MP UW + 5MP Macro', frontCamera: '32MP',
      cameraScore: 83, batteryCapacity: 5000, chargingSpeed: '25W Super Fast Charging',
      os: 'Android 14 (One UI 6.1)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, NFC, eSIM',
      sensors: 'Optical Fingerprint, Gyro, Geomagnetic', dimensionsWeight: '161.1 x 77.4 x 8.2 mm • 213g',
      warranty: '1 Year Samsung India Warranty',
    },
    rating: 4.5,
  },
  {
    brand: 'Samsung', model: 'Galaxy M35 5G', category: 'Budget 5G',
    tagline: '6000mAh Monster Battery • Vapor Cooling • sAMOLED',
    baseRam: '6GB', baseStorage: '128GB', basePrice: 14999, originalPrice: 19999,
    colors: [{ name: 'Moonlight Blue', hex: '#3b82f6' }, { name: 'Daybreak Blue', hex: '#93c5fd' }],
    specs: {
      processor: 'Exynos 1380 (5nm)', processorTier: 'Budget', displaySize: '6.6"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2340 x 1080 FHD+',
      rearCamera: '50MP OIS + 8MP UW + 2MP Macro', frontCamera: '13MP',
      cameraScore: 76, batteryCapacity: 6000, chargingSpeed: '25W Fast Charging',
      os: 'Android 14 (One UI 6.1)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, NFC, USB-C',
      sensors: 'Side Fingerprint, Gyro, Compass', dimensionsWeight: '162.3 x 78.6 x 9.1 mm • 222g',
      warranty: '1 Year Samsung India Warranty',
    },
    isBestSeller: true, rating: 4.5,
  },

  // ONEPLUS (5)
  {
    brand: 'OnePlus', model: 'OnePlus 13', category: 'Flagship',
    tagline: 'Snapdragon 8 Elite • 6000mAh Silicon-Carbon • Hasselblad',
    baseRam: '12GB', baseStorage: '256GB', basePrice: 69999, originalPrice: 72999,
    colors: [{ name: 'Midnight Ocean', hex: '#1e3a8a' }, { name: 'Arctic Dawn', hex: '#e2e8f0' }, { name: 'Black Eclipse', hex: '#18181b' }],
    specs: {
      processor: 'Snapdragon 8 Elite (3nm)', processorTier: 'Flagship', displaySize: '6.82"',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '3168 x 1440 2K',
      rearCamera: '50MP LYT-808 + 50MP 3x Periscope + 50MP UW', frontCamera: '32MP',
      cameraScore: 95, batteryCapacity: 6000, chargingSpeed: '100W SUPERVOOC / 50W Wireless',
      os: 'Android 15 (OxygenOS 15)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, IR Blaster, NFC',
      sensors: 'Ultrasonic Fingerprint, Alert Slider, Gyro', dimensionsWeight: '162.9 x 76.5 x 8.5 mm • 210g',
      warranty: '1 Year OnePlus India Warranty',
    },
    isFeatured: true, isBestSeller: true, isLatestLaunch: true, rating: 4.9,
  },
  {
    brand: 'OnePlus', model: 'OnePlus 13R', category: 'Gaming',
    tagline: 'Flat 1.5K ProXDR • Snapdragon 8 Gen 3 • 6000mAh',
    baseRam: '12GB', baseStorage: '256GB', basePrice: 42999, originalPrice: 44999,
    colors: [{ name: 'Nebula Noir', hex: '#1e293b' }, { name: 'Astral Trail', hex: '#cbd5e1' }],
    specs: {
      processor: 'Snapdragon 8 Gen 3', processorTier: 'Flagship', displaySize: '6.78"',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '2780 x 1264',
      rearCamera: '50MP LYT-700 + 50MP 2x Tele + 8MP UW', frontCamera: '16MP',
      cameraScore: 86, batteryCapacity: 6000, chargingSpeed: '80W SUPERVOOC',
      os: 'Android 15 (OxygenOS 15)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, IR Blaster, NFC',
      sensors: 'Optical Fingerprint, Alert Slider, Dual Cryo VC', dimensionsWeight: '161.7 x 75.8 x 8 mm • 206g',
      warranty: '1 Year OnePlus India Warranty',
    },
    isLatestLaunch: true, rating: 4.8,
  },
  {
    brand: 'OnePlus', model: 'OnePlus 12R', category: 'Gaming',
    tagline: '100W Charge in 26 Min • 120Hz LTPO4 AMOLED',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 35999, originalPrice: 39999,
    colors: [{ name: 'Cool Blue', hex: '#0ea5e9' }, { name: 'Iron Gray', hex: '#334155' }],
    specs: {
      processor: 'Snapdragon 8 Gen 2', processorTier: 'Upper-Mid', displaySize: '6.78"',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '2780 x 1264',
      rearCamera: '50MP IMX890 OIS + 8MP UW + 2MP Macro', frontCamera: '16MP',
      cameraScore: 84, batteryCapacity: 5500, chargingSpeed: '100W SUPERVOOC',
      os: 'Android 14 (OxygenOS 14)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, NFC, IR Blaster',
      sensors: 'In-Display Fingerprint, Alert Slider', dimensionsWeight: '163.3 x 75.3 x 8.8 mm • 207g',
      warranty: '1 Year OnePlus India Warranty',
    },
    isBestSeller: true, rating: 4.7,
  },
  {
    brand: 'OnePlus', model: 'OnePlus Nord 4 5G', category: 'All-Rounder',
    tagline: 'Metal Unibody • 6 Years Fluency • 100W Fast Charge',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 27999, originalPrice: 29999,
    colors: [{ name: 'Oasis Green', hex: '#10b981' }, { name: 'Obsidian Midnight', hex: '#0f172a' }],
    specs: {
      processor: 'Snapdragon 7+ Gen 3', processorTier: 'Upper-Mid', displaySize: '6.74"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2772 x 1240',
      rearCamera: '50MP LYT-600 OIS + 8MP UW', frontCamera: '16MP',
      cameraScore: 82, batteryCapacity: 5500, chargingSpeed: '100W SUPERVOOC',
      os: 'Android 14 (OxygenOS 14.1)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, NFC, IR Blaster',
      sensors: 'In-Display Fingerprint, Alert Slider', dimensionsWeight: '162.6 x 75 x 7.99 mm • 199g',
      warranty: '1 Year OnePlus India Warranty',
    },
    isBestSeller: true, rating: 4.6,
  },
  {
    brand: 'OnePlus', model: 'OnePlus Nord CE 4 Lite', category: 'Budget 5G',
    tagline: '80W SUPERVOOC • Sony LYT-600 OIS • 5500mAh',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 17999, originalPrice: 20999,
    colors: [{ name: 'Mega Blue', hex: '#38bdf8' }, { name: 'Super Silver', hex: '#cbd5e1' }],
    specs: {
      processor: 'Snapdragon 695 5G', processorTier: 'Budget', displaySize: '6.67"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2400 x 1080 FHD+',
      rearCamera: '50MP LYT-600 OIS + 2MP Depth', frontCamera: '16MP',
      cameraScore: 75, batteryCapacity: 5500, chargingSpeed: '80W SUPERVOOC',
      os: 'Android 14 (OxygenOS 14)', connectivity: '5G', connectivityDetails: '5G, Dual Stereo Speakers, 3.5mm Jack',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '162.9 x 75.6 x 8.1 mm • 191g',
      warranty: '1 Year OnePlus India Warranty',
    },
    rating: 4.4,
  },

  // VIVO (5)
  {
    brand: 'Vivo', model: 'Vivo X200 Pro', category: 'Camera Centric',
    tagline: '200MP ZEISS APO Telephoto • V3+ Imaging Chip',
    baseRam: '16GB', baseStorage: '512GB', basePrice: 94999, originalPrice: 99999,
    colors: [{ name: 'Titanium Gray', hex: '#64748b' }, { name: 'Carbon Black', hex: '#18181b' }],
    specs: {
      processor: 'MediaTek Dimensity 9400 (3nm)', processorTier: 'Flagship', displaySize: '6.78"',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '2800 x 1260',
      rearCamera: '50MP LYT-818 + 200MP ZEISS APO + 50MP UW', frontCamera: '32MP',
      cameraScore: 99, batteryCapacity: 6000, chargingSpeed: '90W FlashCharge / 30W Wireless',
      os: 'Android 15 (Funtouch OS 15)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, IR Blaster, IP69',
      sensors: '3D Ultrasonic Fingerprint, Flicker Sensor', dimensionsWeight: '162.4 x 76 x 8.2 mm • 223g',
      warranty: '1 Year Vivo India Warranty',
    },
    isFeatured: true, isLatestLaunch: true, rating: 4.9,
  },
  {
    brand: 'Vivo', model: 'Vivo X200', category: 'Camera Centric',
    tagline: 'ZEISS Telephoto Portrait • Dimensity 9400',
    baseRam: '12GB', baseStorage: '256GB', basePrice: 65999, originalPrice: 69999,
    colors: [{ name: 'Natural Green', hex: '#34d399' }, { name: 'Cosmos Black', hex: '#1e293b' }],
    specs: {
      processor: 'MediaTek Dimensity 9400', processorTier: 'Flagship', displaySize: '6.67"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2800 x 1260',
      rearCamera: '50MP VCS True Color + 50MP Tele + 50MP UW', frontCamera: '32MP',
      cameraScore: 94, batteryCapacity: 5800, chargingSpeed: '90W FlashCharge',
      os: 'Android 15 (Funtouch OS 15)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, NFC, IP68/69',
      sensors: 'Optical Fingerprint, Gyro', dimensionsWeight: '160.3 x 74.8 x 7.99 mm • 197g',
      warranty: '1 Year Vivo India Warranty',
    },
    isLatestLaunch: true, rating: 4.8,
  },
  {
    brand: 'Vivo', model: 'Vivo V40 Pro 5G', category: 'Camera Centric',
    tagline: 'ZEISS Multifocal Portrait • Aura Light • 5500mAh',
    baseRam: '8GB', baseStorage: '256GB', basePrice: 46999, originalPrice: 54999,
    colors: [{ name: 'Ganges Blue', hex: '#2563eb' }, { name: 'Titanium Grey', hex: '#64748b' }],
    specs: {
      processor: 'MediaTek Dimensity 9200+', processorTier: 'Upper-Mid', displaySize: '6.78"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2800 x 1260',
      rearCamera: '50MP ZEISS OIS + 50MP 2x Tele + 50MP UW', frontCamera: '50MP AF ZEISS',
      cameraScore: 92, batteryCapacity: 5500, chargingSpeed: '80W FlashCharge',
      os: 'Android 14 (Funtouch OS 14)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, IP68, Dual Stereo',
      sensors: 'In-Display Fingerprint, Aura Light', dimensionsWeight: '164.2 x 75.1 x 7.58 mm • 192g',
      warranty: '1 Year Vivo India Warranty',
    },
    isBestSeller: true, rating: 4.7,
  },
  {
    brand: 'Vivo', model: 'Vivo V40 5G', category: 'Camera Centric',
    tagline: 'Slimmest 5500mAh • Dual 50MP ZEISS Cameras',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 34999, originalPrice: 39999,
    colors: [{ name: 'Lotus Purple', hex: '#8b5cf6' }, { name: 'Ganges Blue', hex: '#3b82f6' }],
    specs: {
      processor: 'Snapdragon 7 Gen 3', processorTier: 'Mid-Range', displaySize: '6.78"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2800 x 1260',
      rearCamera: '50MP ZEISS OIS + 50MP Ultra Wide', frontCamera: '50MP Group Selfie',
      cameraScore: 88, batteryCapacity: 5500, chargingSpeed: '80W FlashCharge',
      os: 'Android 14 (Funtouch OS 14)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, IP68',
      sensors: 'In-Display Fingerprint, Aura Light', dimensionsWeight: '164.2 x 75 x 7.58 mm • 190g',
      warranty: '1 Year Vivo India Warranty',
    },
    rating: 4.6,
  },
  {
    brand: 'Vivo', model: 'Vivo T3 Pro 5G', category: 'Budget 5G',
    tagline: 'Curved 120Hz AMOLED • Snapdragon 7 Gen 3 • Vegan Leather',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 22999, originalPrice: 26999,
    colors: [{ name: 'Sandstone Orange', hex: '#ea580c' }, { name: 'Emerald Green', hex: '#10b981' }],
    specs: {
      processor: 'Snapdragon 7 Gen 3', processorTier: 'Mid-Range', displaySize: '6.77"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2392 x 1080',
      rearCamera: '50MP Sony IMX882 OIS + 8MP UW', frontCamera: '16MP',
      cameraScore: 80, batteryCapacity: 5500, chargingSpeed: '80W FlashCharge',
      os: 'Android 14 (Funtouch OS 14)', connectivity: '5G', connectivityDetails: '5G, Dual Stereo, IP64',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '163.7 x 75 x 7.49 mm • 184g',
      warranty: '1 Year Vivo India Warranty',
    },
    rating: 4.5,
  },

  // OPPO (5)
  {
    brand: 'Oppo', model: 'Oppo Find X8 Pro', category: 'Flagship',
    tagline: 'Dual Periscope Hasselblad • Quick Camera Button',
    baseRam: '16GB', baseStorage: '512GB', basePrice: 99999, originalPrice: 104999,
    colors: [{ name: 'Space Black', hex: '#18181b' }, { name: 'Pearl White', hex: '#f1f5f9' }],
    specs: {
      processor: 'MediaTek Dimensity 9400', processorTier: 'Flagship', displaySize: '6.78"',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '2780 x 1264',
      rearCamera: '50MP Quad Hasselblad Dual Periscope', frontCamera: '32MP',
      cameraScore: 98, batteryCapacity: 5910, chargingSpeed: '80W SUPERVOOC / 50W AirVOOC',
      os: 'Android 15 (ColorOS 15)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, IR Blaster, IP69',
      sensors: 'Optical Fingerprint, Alert Slider', dimensionsWeight: '162.3 x 76.7 x 8.2 mm • 215g',
      warranty: '1 Year Oppo India Warranty',
    },
    isFeatured: true, isLatestLaunch: true, rating: 4.9,
  },
  {
    brand: 'Oppo', model: 'Oppo Find X8', category: 'Flagship',
    tagline: 'Compact Flagship • Hasselblad Triple 50MP',
    baseRam: '12GB', baseStorage: '256GB', basePrice: 69999, originalPrice: 74999,
    colors: [{ name: 'Star Grey', hex: '#64748b' }, { name: 'Shell Pink', hex: '#f472b6' }],
    specs: {
      processor: 'MediaTek Dimensity 9400', processorTier: 'Flagship', displaySize: '6.59"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2760 x 1256',
      rearCamera: '50MP Main + 50MP 3x Periscope + 50MP UW', frontCamera: '32MP',
      cameraScore: 94, batteryCapacity: 5630, chargingSpeed: '80W SUPERVOOC / 50W Wireless',
      os: 'Android 15 (ColorOS 15)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, NFC, IP69',
      sensors: 'In-Display Fingerprint, Alert Slider', dimensionsWeight: '157.4 x 74.3 x 7.85 mm • 193g',
      warranty: '1 Year Oppo India Warranty',
    },
    isLatestLaunch: true, rating: 4.8,
  },
  {
    brand: 'Oppo', model: 'Oppo Reno 13 Pro 5G', category: 'Camera Centric',
    tagline: 'AI Livephoto • 3.5x Telephoto • IP69 Waterproof',
    baseRam: '12GB', baseStorage: '256GB', basePrice: 49999, originalPrice: 54999,
    colors: [{ name: 'Mist Lavender', hex: '#a78bfa' }, { name: 'Graphite Grey', hex: '#334155' }],
    specs: {
      processor: 'MediaTek Dimensity 8350', processorTier: 'Upper-Mid', displaySize: '6.83"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2800 x 1272',
      rearCamera: '50MP IMX890 OIS + 50MP 3.5x Tele + 8MP UW', frontCamera: '50MP AF',
      cameraScore: 90, batteryCapacity: 5800, chargingSpeed: '80W SUPERVOOC',
      os: 'Android 15 (ColorOS 15)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, NFC, IP68/69',
      sensors: 'Optical Fingerprint, IR Blaster', dimensionsWeight: '162.8 x 76.5 x 7.55 mm • 195g',
      warranty: '1 Year Oppo India Warranty',
    },
    rating: 4.7,
  },
  {
    brand: 'Oppo', model: 'Oppo Reno 12 5G', category: 'All-Rounder',
    tagline: 'AI Eraser 2.0 • 3D Curved AMOLED • 80W Charge',
    baseRam: '8GB', baseStorage: '256GB', basePrice: 29999, originalPrice: 34999,
    colors: [{ name: 'Sunset Peach', hex: '#fb923c' }, { name: 'Astro Silver', hex: '#cbd5e1' }],
    specs: {
      processor: 'MediaTek Dimensity 7300-Energy', processorTier: 'Mid-Range', displaySize: '6.7"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2412 x 1080',
      rearCamera: '50MP LYT-600 OIS + 8MP UW + 2MP Macro', frontCamera: '32MP',
      cameraScore: 83, batteryCapacity: 5000, chargingSpeed: '80W SUPERVOOC',
      os: 'Android 14 (ColorOS 14.1)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, IR Blaster',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '161.4 x 74.1 x 7.57 mm • 177g',
      warranty: '1 Year Oppo India Warranty',
    },
    rating: 4.5,
  },
  {
    brand: 'Oppo', model: 'Oppo F27 Pro+ 5G', category: 'Budget 5G',
    tagline: 'IP69 Tough Body • 360° Armour • Vegan Leather',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 24999, originalPrice: 29999,
    colors: [{ name: 'Dusk Pink', hex: '#f472b6' }, { name: 'Midnight Navy', hex: '#1e3a8a' }],
    specs: {
      processor: 'MediaTek Dimensity 7050', processorTier: 'Budget', displaySize: '6.7"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2412 x 1080',
      rearCamera: '64MP Main + 2MP Depth', frontCamera: '8MP',
      cameraScore: 76, batteryCapacity: 5000, chargingSpeed: '67W SUPERVOOC',
      os: 'Android 14 (ColorOS 14)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, IP69 Waterproof',
      sensors: 'In-Display Fingerprint, Compass', dimensionsWeight: '162.7 x 74.3 x 7.89 mm • 177g',
      warranty: '1 Year Oppo India Warranty',
    },
    rating: 4.4,
  },

  // XIAOMI (5)
  {
    brand: 'Xiaomi', model: 'Xiaomi 15 Ultra', category: 'Camera Centric',
    tagline: 'Leica 1-inch Main + 200MP Periscope • Snapdragon 8 Elite',
    baseRam: '16GB', baseStorage: '512GB', basePrice: 109999, originalPrice: 114999,
    colors: [{ name: 'Silver Chrome', hex: '#94a3b8' }, { name: 'Classic Black', hex: '#18181b' }],
    specs: {
      processor: 'Snapdragon 8 Elite (3nm)', processorTier: 'Flagship', displaySize: '6.73"',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '3200 x 1440 WQHD+',
      rearCamera: '50MP 1" Leica + 200MP 4.3x Periscope + 50MP 3x + 50MP UW', frontCamera: '32MP',
      cameraScore: 99, batteryCapacity: 5410, chargingSpeed: '90W HyperCharge / 80W Wireless',
      os: 'Android 15 (HyperOS 2)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, IR Blaster, IP68',
      sensors: 'Ultrasonic Fingerprint, Barometer', dimensionsWeight: '161.3 x 75.3 x 9.35 mm • 226g',
      warranty: '1 Year Xiaomi India Warranty',
    },
    isFeatured: true, isLatestLaunch: true, rating: 4.9,
  },
  {
    brand: 'Xiaomi', model: 'Xiaomi 14 Civi', category: 'Camera Centric',
    tagline: 'Leica Summilux Lens • Dual 32MP Selfie • Floating Quad Curve',
    baseRam: '8GB', baseStorage: '256GB', basePrice: 39999, originalPrice: 44999,
    colors: [{ name: 'Cruise Blue', hex: '#38bdf8' }, { name: 'Matcha Green', hex: '#86efac' }, { name: 'Shadow Black', hex: '#18181b' }],
    specs: {
      processor: 'Snapdragon 8s Gen 3', processorTier: 'Upper-Mid', displaySize: '6.55"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2750 x 1236 1.5K',
      rearCamera: '50MP Leica Light Fusion 800 + 50MP 2x + 12MP UW', frontCamera: '32MP + 32MP Dual',
      cameraScore: 91, batteryCapacity: 4700, chargingSpeed: '67W TurboCharge',
      os: 'Android 14 (HyperOS)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, NFC, IR Blaster',
      sensors: 'In-Display Fingerprint, Dolby Atmos', dimensionsWeight: '157.2 x 72.8 x 7.4 mm • 177g',
      warranty: '1 Year Xiaomi India Warranty',
    },
    isBestSeller: true, rating: 4.7,
  },
  {
    brand: 'Xiaomi', model: 'Redmi Note 14 Pro+ 5G', category: 'All-Rounder',
    tagline: '6200mAh Silicon-Carbon • IP68 • Corning Gorilla Victus 2',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 29999, originalPrice: 32999,
    colors: [{ name: 'Spectre Blue', hex: '#2563eb' }, { name: 'Titan Black', hex: '#1e293b' }],
    specs: {
      processor: 'Snapdragon 7s Gen 3', processorTier: 'Mid-Range', displaySize: '6.67"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2712 x 1220 1.5K',
      rearCamera: '50MP Light Fusion 800 + 50MP 2.5x Tele + 8MP UW', frontCamera: '20MP',
      cameraScore: 86, batteryCapacity: 6200, chargingSpeed: '90W HyperCharge',
      os: 'Android 14 (HyperOS)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, IP68, IR Blaster',
      sensors: 'Optical Fingerprint, Gyro', dimensionsWeight: '162.5 x 74.7 x 8.8 mm • 210g',
      warranty: '1 Year Xiaomi India Warranty',
    },
    isBestSeller: true, isLatestLaunch: true, rating: 4.7,
  },
  {
    brand: 'Xiaomi', model: 'Redmi Note 14 5G', category: 'Budget 5G',
    tagline: 'Sony LYT-600 OIS • 2100 nits AMOLED • Slim 7.99mm',
    baseRam: '6GB', baseStorage: '128GB', basePrice: 17999, originalPrice: 20999,
    colors: [{ name: 'Mystique White', hex: '#f8fafc' }, { name: 'Ivy Green', hex: '#10b981' }],
    specs: {
      processor: 'MediaTek Dimensity 7025-Ultra', processorTier: 'Budget', displaySize: '6.67"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2400 x 1080 FHD+',
      rearCamera: '50MP LYT-600 OIS + 8MP UW + 2MP Macro', frontCamera: '20MP',
      cameraScore: 78, batteryCapacity: 5110, chargingSpeed: '45W TurboCharge',
      os: 'Android 14 (HyperOS)', connectivity: '5G', connectivityDetails: '5G, 3.5mm Jack, IR Blaster',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '162.4 x 75.7 x 7.99 mm • 190g',
      warranty: '1 Year Xiaomi India Warranty',
    },
    rating: 4.5,
  },
  {
    brand: 'Xiaomi', model: 'Redmi 14C 5G', category: 'Budget 5G',
    tagline: '120Hz Big Display • Starlight Glass Design • 5G Value',
    baseRam: '4GB', baseStorage: '64GB', basePrice: 9999, originalPrice: 12999,
    colors: [{ name: 'Stargaze Black', hex: '#0f172a' }, { name: 'Starlight Blue', hex: '#60a5fa' }],
    specs: {
      processor: 'Snapdragon 4 Gen 2', processorTier: 'Budget', displaySize: '6.88"',
      displayType: 'IPS LCD', refreshRate: '120Hz', resolution: '1640 x 720 HD+',
      rearCamera: '50MP AI Dual Camera', frontCamera: '8MP',
      cameraScore: 70, batteryCapacity: 5160, chargingSpeed: '18W Fast Charge (33W in box)',
      os: 'Android 14 (HyperOS)', connectivity: '5G', connectivityDetails: '5G, Dual SIM + microSD, 3.5mm Jack',
      sensors: 'Side Fingerprint, Accelerometer', dimensionsWeight: '171.9 x 77.8 x 8.2 mm • 205g',
      warranty: '1 Year Xiaomi India Warranty',
    },
    isBestSeller: true, rating: 4.3,
  },

  // REALME (5)
  {
    brand: 'Realme', model: 'Realme GT 7 Pro', category: 'Gaming',
    tagline: 'Snapdragon 8 Elite • 6500 nits Eco² OLED • Underwater Mode',
    baseRam: '12GB', baseStorage: '256GB', basePrice: 59999, originalPrice: 64999,
    colors: [{ name: 'Mars Orange', hex: '#ea580c' }, { name: 'Galaxy Grey', hex: '#475569' }],
    specs: {
      processor: 'Snapdragon 8 Elite (3nm)', processorTier: 'Flagship', displaySize: '6.78"',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '2780 x 1264',
      rearCamera: '50MP IMX906 + 50MP 3x Periscope + 8MP UW', frontCamera: '16MP',
      cameraScore: 91, batteryCapacity: 5800, chargingSpeed: '120W Ultra Charge',
      os: 'Android 15 (Realme UI 6.0)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, IP69, IR Blaster',
      sensors: 'Ultrasonic Fingerprint, 11480mm² VC Cooling', dimensionsWeight: '162.5 x 76.9 x 8.55 mm • 222g',
      warranty: '1 Year Realme India Warranty',
    },
    isFeatured: true, isLatestLaunch: true, rating: 4.8,
  },
  {
    brand: 'Realme', model: 'Realme GT 6T 5G', category: 'Gaming',
    tagline: '6000 nits HyperDisplay • 120W Charge • Snapdragon 7+ Gen 3',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 27999, originalPrice: 32999,
    colors: [{ name: 'Fluid Silver', hex: '#cbd5e1' }, { name: 'Razor Green', hex: '#10b981' }],
    specs: {
      processor: 'Snapdragon 7+ Gen 3', processorTier: 'Upper-Mid', displaySize: '6.78"',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '2780 x 1264',
      rearCamera: '50MP LYT-600 OIS + 8MP UW', frontCamera: '32MP',
      cameraScore: 83, batteryCapacity: 5500, chargingSpeed: '120W SUPERVOOC',
      os: 'Android 14 (Realme UI 5.0)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, NFC, IR Blaster',
      sensors: 'In-Display Fingerprint, Iceberg VC', dimensionsWeight: '162 x 75.1 x 8.65 mm • 191g',
      warranty: '1 Year Realme India Warranty',
    },
    isBestSeller: true, rating: 4.7,
  },
  {
    brand: 'Realme', model: 'Realme 13 Pro+ 5G', category: 'Camera Centric',
    tagline: 'Monet-Inspired Design • Dual Sony Periscope AI Camera',
    baseRam: '8GB', baseStorage: '256GB', basePrice: 29999, originalPrice: 34999,
    colors: [{ name: 'Monet Gold', hex: '#eab308' }, { name: 'Emerald Green', hex: '#059669' }],
    specs: {
      processor: 'Snapdragon 7s Gen 2', processorTier: 'Mid-Range', displaySize: '6.7"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2412 x 1080',
      rearCamera: '50MP LYT-701 OIS + 50MP LYT-600 3x Periscope + 8MP UW', frontCamera: '32MP',
      cameraScore: 89, batteryCapacity: 5200, chargingSpeed: '80W SUPERVOOC',
      os: 'Android 14 (Realme UI 5.0)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, IP65',
      sensors: 'In-Display Fingerprint, Dual Speakers', dimensionsWeight: '161.3 x 73.9 x 8.2 mm • 190g',
      warranty: '1 Year Realme India Warranty',
    },
    rating: 4.6,
  },
  {
    brand: 'Realme', model: 'Realme Narzo 70 Turbo', category: 'Gaming',
    tagline: 'Motorsport Design • Dimensity 7300 Energy • 90fps Gaming',
    baseRam: '6GB', baseStorage: '128GB', basePrice: 15999, originalPrice: 19999,
    colors: [{ name: 'Turbo Yellow', hex: '#eab308' }, { name: 'Turbo Purple', hex: '#7c3aed' }],
    specs: {
      processor: 'MediaTek Dimensity 7300 Energy', processorTier: 'Mid-Range', displaySize: '6.67"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2400 x 1080',
      rearCamera: '50MP AI Camera + 2MP Portrait', frontCamera: '16MP',
      cameraScore: 76, batteryCapacity: 5000, chargingSpeed: '45W Ultra Charge',
      os: 'Android 14 (Realme UI 5.0)', connectivity: '5G', connectivityDetails: '5G, 3.5mm Jack, Stainless VC',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '161.7 x 74.7 x 7.6 mm • 185g',
      warranty: '1 Year Realme India Warranty',
    },
    rating: 4.5,
  },
  {
    brand: 'Realme', model: 'Realme P1 5G', category: 'Budget 5G',
    tagline: 'Phoenix Design • 120Hz AMOLED under ₹15,000',
    baseRam: '6GB', baseStorage: '128GB', basePrice: 13999, originalPrice: 17999,
    colors: [{ name: 'Phoenix Red', hex: '#dc2626' }, { name: 'Peacock Green', hex: '#0d9488' }],
    specs: {
      processor: 'MediaTek Dimensity 7050', processorTier: 'Budget', displaySize: '6.67"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2400 x 1080',
      rearCamera: '50MP Main + 2MP Depth', frontCamera: '16MP',
      cameraScore: 74, batteryCapacity: 5000, chargingSpeed: '45W SUPERVOOC',
      os: 'Android 14 (Realme UI 5.0)', connectivity: '5G', connectivityDetails: '5G, Rainwater Smart Touch, IP54',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '162.9 x 75.5 x 7.97 mm • 188g',
      warranty: '1 Year Realme India Warranty',
    },
    isBestSeller: true, rating: 4.4,
  },

  // MOTOROLA (5)
  {
    brand: 'Motorola', model: 'Motorola Edge 50 Ultra', category: 'Flagship',
    tagline: 'Real Nordic Wood Back • 125W TurboPower • Pantone Validated',
    baseRam: '12GB', baseStorage: '512GB', basePrice: 54999, originalPrice: 64999,
    colors: [{ name: 'Nordic Wood', hex: '#a16207' }, { name: 'Peach Fuzz', hex: '#fb923c' }],
    specs: {
      processor: 'Snapdragon 8s Gen 3', processorTier: 'Flagship', displaySize: '6.7"',
      displayType: 'pOLED', refreshRate: '144Hz', resolution: '2712 x 1220 1.5K',
      rearCamera: '50MP OIS + 64MP 3x Periscope + 50MP UW', frontCamera: '50MP AF',
      cameraScore: 93, batteryCapacity: 4500, chargingSpeed: '125W Wired / 50W Wireless',
      os: 'Android 14 (Hello UI)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, UWB, USB-C 3.1, IP68',
      sensors: 'In-Display Fingerprint, Moto Gestures', dimensionsWeight: '161.1 x 72.4 x 8.59 mm • 197g',
      warranty: '1 Year Motorola India Warranty',
    },
    isFeatured: true, rating: 4.7,
  },
  {
    brand: 'Motorola', model: 'Motorola Razr 50 Ultra', category: 'Foldable',
    tagline: '4.0" Edge-to-Edge Cover pOLED • Moto AI Flip',
    baseRam: '12GB', baseStorage: '512GB', basePrice: 89999, originalPrice: 99999,
    colors: [{ name: 'Midnight Blue', hex: '#1e3a8a' }, { name: 'Spring Green', hex: '#22c55e' }],
    specs: {
      processor: 'Snapdragon 8s Gen 3', processorTier: 'Flagship', displaySize: '6.9" Main + 4.0" Cover',
      displayType: 'pOLED', refreshRate: '165Hz', resolution: '2640 x 1080',
      rearCamera: '50MP OIS + 50MP 2x Telephoto', frontCamera: '32MP',
      cameraScore: 87, batteryCapacity: 4000, chargingSpeed: '45W TurboPower / 15W Wireless',
      os: 'Android 14 (Hello UI)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, IPX8, eSIM',
      sensors: 'Side Fingerprint, Hall, Gyro', dimensionsWeight: '171.4 x 74 x 7.1 mm • 189g',
      warranty: '1 Year Motorola India Warranty',
    },
    availability: 'Limited Stock', rating: 4.7,
  },
  {
    brand: 'Motorola', model: 'Motorola Edge 50 Pro', category: 'All-Rounder',
    tagline: '144Hz Pantone Curved pOLED • 125W Fast Charger Included',
    baseRam: '12GB', baseStorage: '256GB', basePrice: 29999, originalPrice: 36999,
    colors: [{ name: 'Luxe Lavender', hex: '#a78bfa' }, { name: 'Black Beauty', hex: '#18181b' }],
    specs: {
      processor: 'Snapdragon 7 Gen 3', processorTier: 'Mid-Range', displaySize: '6.7"',
      displayType: 'pOLED', refreshRate: '144Hz', resolution: '2712 x 1220 1.5K',
      rearCamera: '50MP f/1.4 OIS + 10MP 3x Tele + 13MP UW', frontCamera: '50MP AF',
      cameraScore: 88, batteryCapacity: 4500, chargingSpeed: '125W Wired / 50W Wireless',
      os: 'Android 14 (Hello UI)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6E, IP68, Ready For',
      sensors: 'In-Display Fingerprint, Dolby Atmos', dimensionsWeight: '161.2 x 72.4 x 8.19 mm • 186g',
      warranty: '1 Year Motorola India Warranty',
    },
    isBestSeller: true, rating: 4.6,
  },
  {
    brand: 'Motorola', model: 'Motorola Edge 50 Fusion', category: 'All-Rounder',
    tagline: 'Sony LYT-700C • IP68 • Clean Stock Android',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 21999, originalPrice: 25999,
    colors: [{ name: 'Marshmallow Blue', hex: '#38bdf8' }, { name: 'Hot Pink', hex: '#ec4899' }],
    specs: {
      processor: 'Snapdragon 7s Gen 2', processorTier: 'Mid-Range', displaySize: '6.7"',
      displayType: 'pOLED', refreshRate: '144Hz', resolution: '2400 x 1080',
      rearCamera: '50MP LYT-700C OIS + 13MP UW', frontCamera: '32MP',
      cameraScore: 82, batteryCapacity: 5000, chargingSpeed: '68W TurboPower',
      os: 'Android 14 (Hello UI)', connectivity: '5G', connectivityDetails: '5G, NFC, IP68, Stereo Speakers',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '161.9 x 73.1 x 7.9 mm • 175g',
      warranty: '1 Year Motorola India Warranty',
    },
    isBestSeller: true, rating: 4.6,
  },
  {
    brand: 'Motorola', model: 'Moto G85 5G', category: 'Budget 5G',
    tagline: 'Segment First 3D Curved pOLED • Vegan Leather',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 16999, originalPrice: 20999,
    colors: [{ name: 'Cobalt Blue', hex: '#1d4ed8' }, { name: 'Olive Green', hex: '#4d7c0f' }],
    specs: {
      processor: 'Snapdragon 6s Gen 3', processorTier: 'Budget', displaySize: '6.67"',
      displayType: 'pOLED', refreshRate: '120Hz', resolution: '2400 x 1080',
      rearCamera: '50MP LYT-600 OIS + 8MP UW', frontCamera: '32MP',
      cameraScore: 77, batteryCapacity: 5000, chargingSpeed: '33W TurboPower',
      os: 'Android 14 (Hello UI)', connectivity: '5G', connectivityDetails: '5G, Dolby Atmos, Gorilla Glass 5',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '161.9 x 73.1 x 7.59 mm • 172g',
      warranty: '1 Year Motorola India Warranty',
    },
    rating: 4.5,
  },

  // NOTHING (5)
  {
    brand: 'Nothing', model: 'Nothing Phone (2)', category: 'Flagship',
    tagline: 'Iconic Glyph Interface • Snapdragon 8+ Gen 1 • Nothing OS 3',
    baseRam: '12GB', baseStorage: '256GB', basePrice: 36999, originalPrice: 44999,
    colors: [{ name: 'Dark Grey', hex: '#27272a' }, { name: 'White', hex: '#f4f4f5' }],
    specs: {
      processor: 'Snapdragon 8+ Gen 1', processorTier: 'Upper-Mid', displaySize: '6.7"',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '2412 x 1080',
      rearCamera: '50MP IMX890 OIS + 50MP UW', frontCamera: '32MP',
      cameraScore: 85, batteryCapacity: 4700, chargingSpeed: '45W PPS / 15W Wireless',
      os: 'Android 15 (Nothing OS 3.0)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, NFC, Glyph LED',
      sensors: 'Optical Fingerprint, Dual Ambient Light', dimensionsWeight: '162.1 x 76.4 x 8.6 mm • 201g',
      warranty: '1 Year Nothing India Warranty',
    },
    isFeatured: true, rating: 4.7,
  },
  {
    brand: 'Nothing', model: 'Nothing Phone (2a) Plus', category: 'All-Rounder',
    tagline: 'Metallic Glyph Finish • 50MP Front & Rear • Dimensity 7350 Pro',
    baseRam: '8GB', baseStorage: '256GB', basePrice: 25999, originalPrice: 29999,
    colors: [{ name: 'Metallic Grey', hex: '#52525b' }, { name: 'Black', hex: '#18181b' }],
    specs: {
      processor: 'MediaTek Dimensity 7350 Pro 5G', processorTier: 'Mid-Range', displaySize: '6.7"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2412 x 1080',
      rearCamera: '50MP OIS + 50MP Ultra Wide', frontCamera: '50MP',
      cameraScore: 84, batteryCapacity: 5000, chargingSpeed: '50W Fast Charge',
      os: 'Android 14 (Nothing OS 2.6)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, NFC, Glyph Interface',
      sensors: 'Optical Fingerprint, Gyro', dimensionsWeight: '161.7 x 76.3 x 8.5 mm • 190g',
      warranty: '1 Year Nothing India Warranty',
    },
    isLatestLaunch: true, rating: 4.6,
  },
  {
    brand: 'Nothing', model: 'Nothing Phone (2a)', category: 'All-Rounder',
    tagline: 'Transparent Design • Zero Bloatware • Dimensity 7200 Pro',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 21999, originalPrice: 25999,
    colors: [{ name: 'White', hex: '#f4f4f5' }, { name: 'Black', hex: '#18181b' }, { name: 'Blue', hex: '#2563eb' }],
    specs: {
      processor: 'MediaTek Dimensity 7200 Pro', processorTier: 'Mid-Range', displaySize: '6.7"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2412 x 1080',
      rearCamera: '50MP OIS + 50MP Ultra Wide', frontCamera: '32MP',
      cameraScore: 82, batteryCapacity: 5000, chargingSpeed: '45W Fast Charge',
      os: 'Android 14 (Nothing OS 2.6)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, NFC, Glyph LED',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '161.7 x 76.3 x 8.55 mm • 190g',
      warranty: '1 Year Nothing India Warranty',
    },
    isBestSeller: true, rating: 4.6,
  },
  {
    brand: 'Nothing', model: 'Nothing Phone (3a) Concept', category: 'All-Rounder',
    tagline: 'Next-Gen Glyph Matrix • Triple Camera Preview Edition',
    baseRam: '8GB', baseStorage: '256GB', basePrice: 26999, originalPrice: 29999,
    colors: [{ name: 'Frost White', hex: '#e4e4e7' }, { name: 'Obsidian', hex: '#09090b' }],
    specs: {
      processor: 'Snapdragon 7s Gen 3', processorTier: 'Mid-Range', displaySize: '6.77"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2412 x 1080',
      rearCamera: '50MP OIS + 50MP 2x Tele + 8MP UW', frontCamera: '32MP',
      cameraScore: 85, batteryCapacity: 5000, chargingSpeed: '50W Fast Charge',
      os: 'Android 15 (Nothing OS 3.1)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, NFC, Essential Key',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '163.5 x 77.5 x 8.35 mm • 201g',
      warranty: '1 Year Nothing India Warranty',
    },
    availability: 'Pre-Order', isLatestLaunch: true, rating: 4.7,
  },
  {
    brand: 'Nothing', model: 'CMF Phone 1 by Nothing', category: 'Budget 5G',
    tagline: 'Interchangeable Back Cover • Accessory Point • Clean OS',
    baseRam: '6GB', baseStorage: '128GB', basePrice: 14999, originalPrice: 17999,
    colors: [{ name: 'Orange', hex: '#f97316' }, { name: 'Black', hex: '#18181b' }, { name: 'Light Green', hex: '#86efac' }],
    specs: {
      processor: 'MediaTek Dimensity 7300 5G', processorTier: 'Budget', displaySize: '6.67"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2400 x 1080',
      rearCamera: '50MP Sony + Portrait Sensor', frontCamera: '16MP',
      cameraScore: 76, batteryCapacity: 5000, chargingSpeed: '33W Fast Charge',
      os: 'Android 14 (Nothing OS 2.6)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, microSD up to 2TB',
      sensors: 'In-Display Fingerprint, Modular Dial', dimensionsWeight: '164 x 77 x 8.2 mm • 197g',
      warranty: '1 Year Nothing India Warranty',
    },
    isBestSeller: true, rating: 4.5,
  },

  // GOOGLE PIXEL (5)
  {
    brand: 'Google Pixel', model: 'Pixel 9 Pro XL', category: 'Camera Centric',
    tagline: 'Gemini Live • 42MP Selfie • 7 Years OS Upgrades',
    baseRam: '16GB', baseStorage: '256GB', basePrice: 119999, originalPrice: 124999,
    colors: [{ name: 'Hazel', hex: '#6b7280' }, { name: 'Obsidian', hex: '#18181b' }, { name: 'Porcelain', hex: '#f5f5f4' }],
    specs: {
      processor: 'Google Tensor G4', processorTier: 'Flagship', displaySize: '6.8"',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '2992 x 1344 Super Actua',
      rearCamera: '50MP Octa PD + 48MP 5x Tele + 48MP UW', frontCamera: '42MP Dual PD',
      cameraScore: 98, batteryCapacity: 5060, chargingSpeed: '37W Wired / 23W Wireless',
      os: 'Android 15 (Pixel UI)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, UWB, Thermometer, IP68',
      sensors: 'Ultrasonic Fingerprint, Temperature Sensor', dimensionsWeight: '162.8 x 76.6 x 8.5 mm • 221g',
      warranty: '1 Year Google India Warranty',
    },
    isFeatured: true, isLatestLaunch: true, rating: 4.8,
  },
  {
    brand: 'Google Pixel', model: 'Pixel 9 Pro', category: 'Camera Centric',
    tagline: 'Compact Pro Flagship • Pro Triple Camera • Super Actua',
    baseRam: '16GB', baseStorage: '256GB', basePrice: 99999, originalPrice: 109999,
    colors: [{ name: 'Rose Quartz', hex: '#f9a8d4' }, { name: 'Obsidian', hex: '#18181b' }],
    specs: {
      processor: 'Google Tensor G4', processorTier: 'Flagship', displaySize: '6.3"',
      displayType: 'LTPO OLED', refreshRate: '120Hz', resolution: '2856 x 1280',
      rearCamera: '50MP + 48MP 5x Tele + 48MP UW', frontCamera: '42MP',
      cameraScore: 97, batteryCapacity: 4700, chargingSpeed: '27W Wired / 21W Wireless',
      os: 'Android 15 (Pixel UI)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, UWB, IP68',
      sensors: 'Ultrasonic Fingerprint, Barometer', dimensionsWeight: '152.8 x 72 x 8.5 mm • 199g',
      warranty: '1 Year Google India Warranty',
    },
    rating: 4.8,
  },
  {
    brand: 'Google Pixel', model: 'Pixel 9', category: 'All-Rounder',
    tagline: 'Add Me AI Camera • 12GB RAM • Tensor G4',
    baseRam: '12GB', baseStorage: '256GB', basePrice: 74999, originalPrice: 79999,
    colors: [{ name: 'Peony', hex: '#ec4899' }, { name: 'Wintergreen', hex: '#6ee7b7' }, { name: 'Obsidian', hex: '#18181b' }],
    specs: {
      processor: 'Google Tensor G4', processorTier: 'Flagship', displaySize: '6.3"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2424 x 1080 Actua',
      rearCamera: '50MP Main + 48MP Ultra Wide', frontCamera: '10.5MP AF',
      cameraScore: 92, batteryCapacity: 4700, chargingSpeed: '27W Wired / 15W Wireless',
      os: 'Android 15 (Pixel UI)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, IP68, eSIM',
      sensors: 'Ultrasonic Fingerprint, Gyro', dimensionsWeight: '152.8 x 72 x 8.5 mm • 198g',
      warranty: '1 Year Google India Warranty',
    },
    isLatestLaunch: true, rating: 4.7,
  },
  {
    brand: 'Google Pixel', model: 'Pixel 8a', category: 'Camera Centric',
    tagline: 'Best Magic Editor Experience • Compact 6.1" Actua',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 39999, originalPrice: 52999,
    colors: [{ name: 'Bay', hex: '#38bdf8' }, { name: 'Obsidian', hex: '#18181b' }],
    specs: {
      processor: 'Google Tensor G3', processorTier: 'Upper-Mid', displaySize: '6.1"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2400 x 1080',
      rearCamera: '64MP OIS + 13MP UW', frontCamera: '13MP',
      cameraScore: 89, batteryCapacity: 4492, chargingSpeed: '18W Wired / 7.5W Wireless',
      os: 'Android 14 (Pixel UI)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6E, IP67, eSIM',
      sensors: 'Optical Fingerprint, Gyro', dimensionsWeight: '152.1 x 72.7 x 8.9 mm • 188g',
      warranty: '1 Year Google India Warranty',
    },
    isBestSeller: true, rating: 4.6,
  },
  {
    brand: 'Google Pixel', model: 'Pixel 7a', category: 'Camera Centric',
    tagline: 'Proven Pixel Camera Science • Compact Everyday Companion',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 28999, originalPrice: 43999,
    colors: [{ name: 'Sea', hex: '#93c5fd' }, { name: 'Charcoal', hex: '#334155' }],
    specs: {
      processor: 'Google Tensor G2', processorTier: 'Mid-Range', displaySize: '6.1"',
      displayType: 'AMOLED', refreshRate: '90Hz', resolution: '2400 x 1080',
      rearCamera: '64MP OIS + 13MP UW', frontCamera: '13MP',
      cameraScore: 86, batteryCapacity: 4385, chargingSpeed: '18W Wired / Wireless',
      os: 'Android 14 (Pixel UI)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6E, IP67',
      sensors: 'Optical Fingerprint, Gyro', dimensionsWeight: '152 x 72.9 x 9 mm • 193.5g',
      warranty: '1 Year Google India Warranty',
    },
    availability: 'Out of Stock', rating: 4.5,
  },

  // iQOO (5)
  {
    brand: 'iQOO', model: 'iQOO 13 5G', category: 'Gaming',
    tagline: 'Snapdragon 8 Elite + Q2 Supercomputing Chip • 144Hz 2K',
    baseRam: '12GB', baseStorage: '256GB', basePrice: 54999, originalPrice: 59999,
    colors: [{ name: 'Legend White', hex: '#f8fafc' }, { name: 'Nardo Grey', hex: '#475569' }],
    specs: {
      processor: 'Snapdragon 8 Elite + Q2 Gaming Chip', processorTier: 'Flagship', displaySize: '6.82"',
      displayType: 'LTPO OLED', refreshRate: '144Hz', resolution: '3168 x 1440 2K',
      rearCamera: '50MP IMX921 OIS + 50MP 2x Tele + 50MP UW', frontCamera: '32MP',
      cameraScore: 90, batteryCapacity: 6000, chargingSpeed: '120W FlashCharge',
      os: 'Android 15 (Funtouch OS 15)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, Monster Halo RGB, IP68/69',
      sensors: 'Ultrasonic Fingerprint, 7K VC Cooling', dimensionsWeight: '163.4 x 76.7 x 8.1 mm • 213g',
      warranty: '1 Year iQOO India Warranty',
    },
    isFeatured: true, isBestSeller: true, isLatestLaunch: true, rating: 4.9,
  },
  {
    brand: 'iQOO', model: 'iQOO Neo 9 Pro 5G', category: 'Gaming',
    tagline: 'Dual-Tone Leather • 144Hz • Snapdragon 8 Gen 2',
    baseRam: '8GB', baseStorage: '256GB', basePrice: 34999, originalPrice: 39999,
    colors: [{ name: 'Fiery Red', hex: '#dc2626' }, { name: 'Conqueror Black', hex: '#18181b' }],
    specs: {
      processor: 'Snapdragon 8 Gen 2 + Q1 Chip', processorTier: 'Upper-Mid', displaySize: '6.78"',
      displayType: 'LTPO OLED', refreshRate: '144Hz', resolution: '2800 x 1260',
      rearCamera: '50MP IMX920 OIS + 8MP UW', frontCamera: '16MP',
      cameraScore: 85, batteryCapacity: 5160, chargingSpeed: '120W FlashCharge',
      os: 'Android 14 (Funtouch OS 14)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 7, IR Blaster',
      sensors: 'In-Display Fingerprint, 6K Canopy VC', dimensionsWeight: '163.5 x 75.7 x 8.3 mm • 190g',
      warranty: '1 Year iQOO India Warranty',
    },
    isBestSeller: true, rating: 4.7,
  },
  {
    brand: 'iQOO', model: 'iQOO Z9s Pro 5G', category: 'All-Rounder',
    tagline: 'Curved AMOLED 4500 nits • Snapdragon 7 Gen 3 • 5500mAh',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 24999, originalPrice: 29999,
    colors: [{ name: 'Flamboyant Orange', hex: '#f97316' }, { name: 'Luxe Marble', hex: '#e2e8f0' }],
    specs: {
      processor: 'Snapdragon 7 Gen 3', processorTier: 'Mid-Range', displaySize: '6.77"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2392 x 1080',
      rearCamera: '50MP IMX882 OIS + 8MP UW', frontCamera: '16MP',
      cameraScore: 80, batteryCapacity: 5500, chargingSpeed: '80W FlashCharge',
      os: 'Android 14 (Funtouch OS 14)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, IP64',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '163.7 x 75 x 7.49 mm • 185g',
      warranty: '1 Year iQOO India Warranty',
    },
    rating: 4.6,
  },
  {
    brand: 'iQOO', model: 'iQOO Z9 5G', category: 'Budget 5G',
    tagline: 'Segment First Sony IMX882 OIS • Dimensity 7200',
    baseRam: '8GB', baseStorage: '128GB', basePrice: 18499, originalPrice: 24999,
    colors: [{ name: 'Brushed Green', hex: '#059669' }, { name: 'Graphene Blue', hex: '#1d4ed8' }],
    specs: {
      processor: 'MediaTek Dimensity 7200', processorTier: 'Mid-Range', displaySize: '6.67"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2400 x 1080',
      rearCamera: '50MP IMX882 OIS + 2MP Bokeh', frontCamera: '16MP',
      cameraScore: 78, batteryCapacity: 5000, chargingSpeed: '44W FlashCharge',
      os: 'Android 14 (Funtouch OS 14)', connectivity: '5G', connectivityDetails: '5G, Dual Stereo, IP54',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '163.2 x 75.8 x 7.83 mm • 188g',
      warranty: '1 Year iQOO India Warranty',
    },
    rating: 4.5,
  },
  {
    brand: 'iQOO', model: 'iQOO Z9x 5G', category: 'Budget 5G',
    tagline: '6000mAh Battery • Snapdragon 6 Gen 1 • Dual Speakers',
    baseRam: '6GB', baseStorage: '128GB', basePrice: 12999, originalPrice: 17999,
    colors: [{ name: 'Tornado Green', hex: '#16a34a' }, { name: 'Storm Grey', hex: '#475569' }],
    specs: {
      processor: 'Snapdragon 6 Gen 1', processorTier: 'Budget', displaySize: '6.72"',
      displayType: 'IPS LCD', refreshRate: '120Hz', resolution: '2408 x 1080',
      rearCamera: '50MP AI + 2MP Depth', frontCamera: '8MP',
      cameraScore: 72, batteryCapacity: 6000, chargingSpeed: '44W FlashCharge',
      os: 'Android 14 (Funtouch OS 14)', connectivity: '5G', connectivityDetails: '5G, 3.5mm Jack, IP64',
      sensors: 'Side Fingerprint, Gyro', dimensionsWeight: '165.7 x 76 x 7.99 mm • 199g',
      warranty: '1 Year iQOO India Warranty',
    },
    isBestSeller: true, rating: 4.4,
  },

  // POCO (5)
  {
    brand: 'POCO', model: 'POCO F6 5G', category: 'Gaming',
    tagline: 'Snapdragon 8s Gen 3 • 1.5K CrystalRes • 90W TurboCharge',
    baseRam: '8GB', baseStorage: '256GB', basePrice: 25999, originalPrice: 33999,
    colors: [{ name: 'Titanium', hex: '#94a3b8' }, { name: 'Black', hex: '#18181b' }],
    specs: {
      processor: 'Snapdragon 8s Gen 3', processorTier: 'Upper-Mid', displaySize: '6.67"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2712 x 1220 1.5K',
      rearCamera: '50MP IMX882 OIS + 8MP UW', frontCamera: '20MP',
      cameraScore: 81, batteryCapacity: 5000, chargingSpeed: '90W TurboCharge',
      os: 'Android 14 (HyperOS)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, IR Blaster, IP64',
      sensors: 'In-Display Fingerprint, IceLoop Cooling', dimensionsWeight: '160.5 x 74.4 x 7.8 mm • 179g',
      warranty: '1 Year POCO India Warranty',
    },
    isFeatured: true, isBestSeller: true, rating: 4.7,
  },
  {
    brand: 'POCO', model: 'POCO X7 Pro 5G', category: 'Gaming',
    tagline: '6550mAh Silicon-Carbon • Dimensity 8400-Ultra • IP68/69',
    baseRam: '8GB', baseStorage: '256GB', basePrice: 26999, originalPrice: 31999,
    colors: [{ name: 'POCO Yellow', hex: '#eab308' }, { name: 'Obsidian Black', hex: '#18181b' }],
    specs: {
      processor: 'MediaTek Dimensity 8400-Ultra', processorTier: 'Upper-Mid', displaySize: '6.67"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2712 x 1220 1.5K',
      rearCamera: '50MP LYT-600 OIS + 8MP UW', frontCamera: '20MP',
      cameraScore: 82, batteryCapacity: 6550, chargingSpeed: '90W HyperCharge',
      os: 'Android 15 (HyperOS 2)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, IP68/69, IR Blaster',
      sensors: 'In-Display Fingerprint, LiquidCool 4.0', dimensionsWeight: '160.8 x 75.2 x 8.3 mm • 195g',
      warranty: '1 Year POCO India Warranty',
    },
    isLatestLaunch: true, rating: 4.8,
  },
  {
    brand: 'POCO', model: 'POCO X6 Pro 5G', category: 'Gaming',
    tagline: 'Dimensity 8300-Ultra • WildBoost Gaming • 1.5K AMOLED',
    baseRam: '8GB', baseStorage: '256GB', basePrice: 21999, originalPrice: 27999,
    colors: [{ name: 'Yellow Leather', hex: '#eab308' }, { name: 'Spectre Black', hex: '#18181b' }],
    specs: {
      processor: 'MediaTek Dimensity 8300-Ultra', processorTier: 'Upper-Mid', displaySize: '6.67"',
      displayType: 'AMOLED', refreshRate: '120Hz', resolution: '2712 x 1220',
      rearCamera: '64MP OIS + 8MP UW + 2MP Macro', frontCamera: '16MP',
      cameraScore: 79, batteryCapacity: 5000, chargingSpeed: '67W TurboCharge',
      os: 'Android 14 (HyperOS)', connectivity: '5G', connectivityDetails: '5G, Wi-Fi 6, IR Blaster',
      sensors: 'In-Display Fingerprint, Gyro', dimensionsWeight: '160.5 x 74.3 x 8.35 mm • 186g',
      warranty: '1 Year POCO India Warranty',
    },
    rating: 4.6,
  },
  {
    brand: 'POCO', model: 'POCO M6 Plus 5G', category: 'Budget 5G',
    tagline: '108MP 3x In-Sensor Zoom • Ring Flash • Glass Back',
    baseRam: '6GB', baseStorage: '128GB', basePrice: 11999, originalPrice: 15999,
    colors: [{ name: 'Misty Lavender', hex: '#c4b5fd' }, { name: 'Graphite Black', hex: '#1e293b' }],
    specs: {
      processor: 'Snapdragon 4 Gen 2 AE', processorTier: 'Budget', displaySize: '6.79"',
      displayType: 'IPS LCD', refreshRate: '120Hz', resolution: '2460 x 1080 FHD+',
      rearCamera: '108MP Main + 2MP Macro', frontCamera: '13MP',
      cameraScore: 75, batteryCapacity: 5030, chargingSpeed: '33W Fast Charge',
      os: 'Android 14 (HyperOS)', connectivity: '5G', connectivityDetails: '5G, 3.5mm Jack, IR Blaster',
      sensors: 'Side Fingerprint, Accelerometer', dimensionsWeight: '168.6 x 76.3 x 8.3 mm • 205g',
      warranty: '1 Year POCO India Warranty',
    },
    rating: 4.3,
  },
  {
    brand: 'POCO', model: 'POCO C75 5G', category: 'Budget 5G',
    tagline: 'Most Affordable 5G • Sony Sensor • 5160mAh',
    baseRam: '4GB', baseStorage: '64GB', basePrice: 8499, originalPrice: 10999,
    colors: [{ name: 'Enchanted Green', hex: '#10b981' }, { name: 'Silver Stardust', hex: '#cbd5e1' }],
    specs: {
      processor: 'Snapdragon 4s Gen 2', processorTier: 'Budget', displaySize: '6.88"',
      displayType: 'IPS LCD', refreshRate: '120Hz', resolution: '1640 x 720 HD+',
      rearCamera: '50MP Sony Sensor', frontCamera: '5MP',
      cameraScore: 68, batteryCapacity: 5160, chargingSpeed: '18W Fast Charge',
      os: 'Android 14 (HyperOS)', connectivity: '5G', connectivityDetails: '5G, Dual SIM + SD Card, 3.5mm Jack',
      sensors: 'Side Fingerprint, Accelerometer', dimensionsWeight: '171.9 x 77.8 x 8.22 mm • 205g',
      warranty: '1 Year POCO India Warranty',
    },
    rating: 4.2,
  },
];

function buildVariants(t: RawPhoneTemplate, idx: number): MobileProduct['variants'] {
  const baseRamNum = parseInt(t.baseRam, 10) || 8;
  const baseStorageNum = parseInt(t.baseStorage, 10) || 128;
  const stepPrice = t.basePrice > 70000 ? 10000 : t.basePrice > 30000 ? 4000 : 2000;

  const v1 = {
    id: `var-${idx}-1`,
    ram: t.baseRam,
    storage: t.baseStorage,
    originalPrice: t.originalPrice,
    sellingPrice: t.basePrice,
    stockCount: t.availability === 'Out of Stock' ? 0 : t.availability === 'Limited Stock' ? 3 : 14,
  };

  const nextStorage = baseStorageNum === 64 ? '128GB' : baseStorageNum === 128 ? '256GB' : baseStorageNum === 256 ? '512GB' : '1TB';
  const nextRam = baseRamNum <= 6 ? `${baseRamNum + 2}GB` : baseRamNum === 8 ? '12GB' : `${baseRamNum}GB`;

  const v2 = {
    id: `var-${idx}-2`,
    ram: nextRam,
    storage: nextStorage,
    originalPrice: t.originalPrice + stepPrice,
    sellingPrice: t.basePrice + stepPrice,
    stockCount: t.availability === 'Out of Stock' ? 0 : 9,
  };

  if (t.basePrice >= 55000) {
    const topStorage = nextStorage === '512GB' ? '1TB' : '512GB';
    const v3 = {
      id: `var-${idx}-3`,
      ram: baseRamNum >= 12 ? '16GB' : '12GB',
      storage: topStorage,
      originalPrice: t.originalPrice + stepPrice * 2,
      sellingPrice: t.basePrice + stepPrice * 2,
      stockCount: t.availability === 'Out of Stock' ? 0 : 5,
    };
    return [v1, v2, v3];
  }
  return [v1, v2];
}

export function createSeedProducts(): MobileProduct[] {
  return RAW_PHONES.map((t, index) => {
    const primaryHex = t.colors[0]?.hex || '#1e293b';
    const slug = `${t.brand}-${t.model}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return {
      id: `mob-${index + 1}`,
      slug,
      brand: t.brand,
      model: t.model,
      category: t.category,
      tagline: t.tagline,
      description: `${t.model} delivers ${t.tagline.toLowerCase()} powered by ${t.specs.processor}. Featuring a ${t.specs.displaySize} ${t.specs.refreshRate} ${t.specs.displayType} display, ${t.specs.rearCamera} camera system, and ${t.specs.batteryCapacity}mAh battery with ${t.specs.chargingSpeed}. (Demonstration catalogue entry for LEO Mobile Shop.)`,
      images: [
        generatePhoneImage(t.brand, t.model, primaryHex, 'front-back'),
        generatePhoneImage(t.brand, t.model, primaryHex, 'front'),
        generatePhoneImage(t.brand, t.model, primaryHex, 'back'),
        generatePhoneImage(t.brand, t.model, primaryHex, 'detail'),
      ],
      colors: t.colors.map((c) => ({
        ...c,
        image: generatePhoneImage(t.brand, t.model, c.hex, 'front-back'),
      })),
      variants: buildVariants(t, index + 1),
      specs: t.specs,
      availability: t.availability ?? 'In Stock',
      rating: t.rating ?? 4.6,
      reviewCount: 42 + ((index * 19) % 210),
      enquiryCount: 18 + ((index * 13) % 95),
      isFeatured: Boolean(t.isFeatured),
      isBestSeller: Boolean(t.isBestSeller),
      isLatestLaunch: Boolean(t.isLatestLaunch),
      isPublished: true,
      createdAt: new Date(2026, 11 - (index % 4), 18 - (index % 15)).toISOString(),
    };
  });
}

interface RawAccessory {
  name: string;
  brand: string;
  category: AccessoryCategory;
  compatibleWith: string;
  originalPrice: number;
  sellingPrice: number;
  stockStatus: AccessoryProduct['stockStatus'];
  stockCount: number;
  rating: number;
  accent: string;
  description: string;
  highlights: string[];
  isFeatured?: boolean;
}

const RAW_ACCESSORIES: RawAccessory[] = [
  // Chargers (3)
  {
    name: 'Apple 35W Dual USB-C Compact Charger', brand: 'Apple', category: 'Chargers',
    compatibleWith: 'iPhone 13–16 Series, iPad, AirPods', originalPrice: 5800, sellingPrice: 5299,
    stockStatus: 'In Stock', stockCount: 22, rating: 4.8, accent: '#2563eb', isFeatured: true,
    description: 'Compact dual-port USB-C power adapter for simultaneous fast charging of iPhone and Watch.',
    highlights: ['35W USB-PD Output', 'Dual USB-C Ports', 'BIS Certified Indian Plug'],
  },
  {
    name: 'Samsung 45W Super Fast PD Travel Adapter', brand: 'Samsung', category: 'Chargers',
    compatibleWith: 'Galaxy S25/S24 Ultra, A55, Tabs', originalPrice: 3999, sellingPrice: 2999,
    stockStatus: 'In Stock', stockCount: 30, rating: 4.7, accent: '#4f46e5',
    description: 'Official 45W PD 3.0 PPS charger with bundled 5A Type-C cable for Galaxy flagships.',
    highlights: ['45W PPS Super Fast', 'Over-current Protection', 'Includes 1.8m C-to-C Cable'],
  },
  {
    name: 'Anker 67W GaNPrime 3-Port Fast Charger', brand: 'Anker', category: 'Chargers',
    compatibleWith: 'Universal Smartphones & MacBook Air', originalPrice: 4999, sellingPrice: 3699,
    stockStatus: 'In Stock', stockCount: 16, rating: 4.9, accent: '#0284c7', isFeatured: true,
    description: 'Next-gen Gallium Nitride compact charger with ActiveShield thermal monitoring.',
    highlights: ['2x USB-C + 1x USB-A', 'GaN Cooler Architecture', 'Foldable Travel Design'],
  },

  // Charging cables (3)
  {
    name: 'Belkin BoostCharge Pro Braided USB-C 240W', brand: 'Belkin', category: 'Charging cables',
    compatibleWith: 'iPhone 15/16, Samsung, OnePlus, Laptops', originalPrice: 1999, sellingPrice: 1499,
    stockStatus: 'In Stock', stockCount: 45, rating: 4.8, accent: '#0f766e',
    description: 'Double-braided nylon USB-C to USB-C cable tested for 30,000+ bends.',
    highlights: ['240W Extended Power', '2 Meter Length', 'USB-IF Certified'],
  },
  {
    name: 'OnePlus 10A SUPERVOOC Type-C Cable (1m)', brand: 'OnePlus', category: 'Charging cables',
    compatibleWith: 'OnePlus 13/12R/Nord, Realme, Oppo', originalPrice: 1099, sellingPrice: 849,
    stockStatus: 'In Stock', stockCount: 38, rating: 4.7, accent: '#dc2626',
    description: 'Signature red high-current charging cable engineered for 80W–120W SUPERVOOC.',
    highlights: ['Supports up to 120W', 'Thick Copper Core', 'Tangle-Free Silicone'],
  },
  {
    name: 'Apple USB-C to Lightning Braided Cable', brand: 'Apple', category: 'Charging cables',
    compatibleWith: 'iPhone 11–14 Series & AirPods', originalPrice: 1900, sellingPrice: 1699,
    stockStatus: 'Limited Stock', stockCount: 7, rating: 4.6, accent: '#475569',
    description: 'MFi certified fast-charge Lightning cable with reinforced strain relief.',
    highlights: ['Apple MFi Certified', 'Fast Charge Ready', '1 Meter Length'],
  },

  // Earphones (3)
  {
    name: 'Apple AirPods 4 with Active Noise Cancellation', brand: 'Apple', category: 'Earphones',
    compatibleWith: 'iOS & Android Bluetooth Devices', originalPrice: 17900, sellingPrice: 16499,
    stockStatus: 'In Stock', stockCount: 15, rating: 4.9, accent: '#2563eb', isFeatured: true,
    description: 'H2 chip powered open-ear ANC earbuds with Personalized Spatial Audio and USB-C case.',
    highlights: ['Active Noise Cancellation', '30 Hrs Total Playback', 'IP54 Sweat & Dust Resistant'],
  },
  {
    name: 'OnePlus Buds Pro 3 Dual-Driver ANC', brand: 'OnePlus', category: 'Earphones',
    compatibleWith: 'All Android & iOS Smartphones', originalPrice: 13999, sellingPrice: 11499,
    stockStatus: 'In Stock', stockCount: 19, rating: 4.8, accent: '#b91c1c',
    description: 'Dynaudio-tuned dual DAC TWS earbuds with 50dB adaptive noise cancellation.',
    highlights: ['50dB Smart ANC', 'LHDC 5.0 Hi-Res Audio', '43 Hrs Battery + Wireless Case'],
  },
  {
    name: 'Realme Buds Air 6 Pro 50dB ANC', brand: 'Realme', category: 'Earphones',
    compatibleWith: 'Universal Bluetooth 5.3', originalPrice: 5999, sellingPrice: 4499,
    stockStatus: 'In Stock', stockCount: 28, rating: 4.6, accent: '#ca8a04',
    description: 'Coaxial dual-driver TWS earbuds with LDAC Hi-Res wireless audio and 360° spatial sound.',
    highlights: ['11mm Woofer + 6mm Tweeter', '55ms Ultra-Low Latency', '40 Hrs Battery'],
  },

  // Headphones (3)
  {
    name: 'Sony WH-1000XM5 Wireless ANC Headphones', brand: 'Sony', category: 'Headphones',
    compatibleWith: 'Universal Bluetooth & 3.5mm Aux', originalPrice: 34990, sellingPrice: 28990,
    stockStatus: 'In Stock', stockCount: 9, rating: 4.9, accent: '#334155', isFeatured: true,
    description: 'Industry-leading 8-microphone noise cancellation with 30-hour battery and multipoint pairing.',
    highlights: ['Industry-Best ANC', '30 Hrs Battery', '3-Min Charge = 3 Hrs'],
  },
  {
    name: 'JBL Tune 770NC Adaptive Noise Cancelling', brand: 'JBL', category: 'Headphones',
    compatibleWith: 'Universal Bluetooth 5.3', originalPrice: 9999, sellingPrice: 5999,
    stockStatus: 'In Stock', stockCount: 21, rating: 4.6, accent: '#ea580c',
    description: 'JBL Pure Bass sound with Smart Ambient mode and up to 70 hours of wireless playback.',
    highlights: ['70 Hrs Max Battery', 'Lightweight Foldable', 'JBL Headphones App'],
  },
  {
    name: 'boAt Rockerz 551 ANC Pro Over-Ear', brand: 'boAt', category: 'Headphones',
    compatibleWith: 'All Smartphones & Laptops', originalPrice: 7990, sellingPrice: 3299,
    stockStatus: 'In Stock', stockCount: 34, rating: 4.4, accent: '#e11d48',
    description: '42dB Hybrid ANC over-ear headphones with ENx call clarity and ASAP fast charge.',
    highlights: ['42dB Hybrid ANC', '100 Hrs Playback', '40mm Dynamic Drivers'],
  },

  // Bluetooth speakers (3)
  {
    name: 'JBL Flip 6 Waterproof Portable Speaker', brand: 'JBL', category: 'Bluetooth speakers',
    compatibleWith: 'Universal Bluetooth 5.1', originalPrice: 14999, sellingPrice: 9999,
    stockStatus: 'In Stock', stockCount: 14, rating: 4.8, accent: '#dc2626', isFeatured: true,
    description: 'Bold JBL Original Pro Sound with 2-way speaker system and IP67 waterproof/dustproof build.',
    highlights: ['30W RMS Racetrack Driver', 'IP67 Waterproof', '12 Hrs Playtime'],
  },
  {
    name: 'Marshall Emberton II Compact Speaker', brand: 'Marshall', category: 'Bluetooth speakers',
    compatibleWith: 'Universal Bluetooth 5.1', originalPrice: 19999, sellingPrice: 15999,
    stockStatus: 'Limited Stock', stockCount: 4, rating: 4.9, accent: '#78350f',
    description: 'Iconic Marshall heritage design with 360° True Stereophonic sound and 30+ hours battery.',
    highlights: ['360° True Stereophonic', '30+ Hrs Playtime', 'IP67 Rugged Build'],
  },
  {
    name: 'Tribit StormBox Micro 2 Pocket Speaker', brand: 'Tribit', category: 'Bluetooth speakers',
    compatibleWith: 'Universal Bluetooth 5.3', originalPrice: 5999, sellingPrice: 4499,
    stockStatus: 'In Stock', stockCount: 18, rating: 4.7, accent: '#0284c7',
    description: 'Pocket-sized outdoor speaker with integrated bike strap and built-in power bank mode.',
    highlights: ['10W RunStretch Bass', 'IP67 Waterproof', 'Built-in USB-C Out'],
  },

  // Power banks (3)
  {
    name: 'Xiaomi Power Bank 4i 20000mAh 33W', brand: 'Xiaomi', category: 'Power banks',
    compatibleWith: 'All Type-C & USB-A Devices', originalPrice: 2999, sellingPrice: 2199,
    stockStatus: 'In Stock', stockCount: 40, rating: 4.7, accent: '#ea580c', isFeatured: true,
    description: 'Triple-output 20000mAh high-density Li-Polymer bank with 33W SonicCharge two-way fast charging.',
    highlights: ['33W Two-Way Fast Charge', '12-Layer Circuit Safety', 'Low Power Mode for TWS'],
  },
  {
    name: 'Anker MagGo 10000mAh Qi2 MagSafe Bank', brand: 'Anker', category: 'Power banks',
    compatibleWith: 'iPhone 13–16 MagSafe & Qi2 Android', originalPrice: 6999, sellingPrice: 5499,
    stockStatus: 'In Stock', stockCount: 12, rating: 4.8, accent: '#4f46e5',
    description: '15W certified Qi2 ultra-fast magnetic wireless power bank with foldable kickstand & smart OLED.',
    highlights: ['15W Qi2 Magnetic', 'Smart Battery Screen', '27W USB-C Wired'],
  },
  {
    name: 'Ambrane Stylo 10000mAh 22.5W Pocket Bank', brand: 'Ambrane', category: 'Power banks',
    compatibleWith: 'Universal Smartphones', originalPrice: 1999, sellingPrice: 1199,
    stockStatus: 'In Stock', stockCount: 52, rating: 4.4, accent: '#059669',
    description: 'Made in India slim travel power bank with PD + QC 22.5W fast charging.',
    highlights: ['22.5W BoostedSpeed', 'Made in India', 'Matte Scratch-Resistant'],
  },

  // Mobile cases (3)
  {
    name: 'Spigen Ultra Hybrid MagFit Clear Case', brand: 'Spigen', category: 'Mobile cases',
    compatibleWith: 'iPhone 16 / 16 Pro / Galaxy S25 Ultra', originalPrice: 2499, sellingPrice: 1899,
    stockStatus: 'In Stock', stockCount: 48, rating: 4.8, accent: '#2563eb',
    description: 'Crystal-clear anti-yellowing hybrid bumper with strong MagSafe magnetic ring and Air Cushion corners.',
    highlights: ['Air Cushion Drop Tech', 'Strong MagFit Ring', 'Raised Camera Lip'],
  },
  {
    name: 'Ringke Onyx Matte MagSafe Armor Case', brand: 'Ringke', category: 'Mobile cases',
    compatibleWith: 'iPhone 15/16, Galaxy S24/S25, Pixel 9', originalPrice: 1999, sellingPrice: 1399,
    stockStatus: 'In Stock', stockCount: 36, rating: 4.7, accent: '#334155',
    description: 'Anti-fingerprint textured grip case with military-grade drop protection and lanyard hole.',
    highlights: ['Anti-Smudge Matte Texture', 'MIL-STD-810G Drop Rated', 'Precise Lens Cutouts'],
  },
  {
    name: 'LEO Carbon Fiber Aramid Slim Case', brand: 'LEO Gear', category: 'Mobile cases',
    compatibleWith: 'OnePlus 13, Vivo X200, iQOO 13', originalPrice: 1499, sellingPrice: 899,
    stockStatus: 'In Stock', stockCount: 60, rating: 4.6, accent: '#1e293b',
    description: 'Ultra-thin 0.9mm woven aramid-style protective shell with tactile metallic buttons.',
    highlights: ['0.9mm Featherweight', 'Heat Dissipation Weave', 'Scratch Proof Matte'],
  },

  // Tempered glass (3)
  {
    name: 'Spigen EZ Fit AlignMaster 9H Tempered Glass', brand: 'Spigen', category: 'Tempered glass',
    compatibleWith: 'iPhone 15/16 Series & Galaxy S25', originalPrice: 1999, sellingPrice: 1299,
    stockStatus: 'In Stock', stockCount: 70, rating: 4.9, accent: '#0284c7',
    description: 'Auto-alignment installation tray for bubble-free application with oleophobic coating (2-Pack).',
    highlights: ['Auto-Align Tray Included', '9H Hardness Glass', 'Case-Friendly Edge'],
  },
  {
    name: 'ESR Privacy Anti-Spy Tempered Armor', brand: 'ESR', category: 'Tempered glass',
    compatibleWith: 'iPhone 14/15/16 & Samsung S Series', originalPrice: 1499, sellingPrice: 999,
    stockStatus: 'In Stock', stockCount: 42, rating: 4.7, accent: '#475569',
    description: '28-degree privacy filter glass keeps banking and WhatsApp chats hidden from side onlookers.',
    highlights: ['28° Privacy Filter', '110-lb Impact Resistant', 'Ultra-Smooth Touch'],
  },
  {
    name: 'LEO UV Liquid Curved Edge Glass Kit', brand: 'LEO Gear', category: 'Tempered glass',
    compatibleWith: 'OnePlus 13, Vivo V40, Moto Edge 50', originalPrice: 999, sellingPrice: 599,
    stockStatus: 'In Stock', stockCount: 85, rating: 4.5, accent: '#6366f1',
    description: 'Full-adhesive UV cured curved glass supporting ultrasonic and optical in-display fingerprint sensors.',
    highlights: ['Ultrasonic Fingerprint Safe', '3D Curved Edge Fit', 'Free In-Store Install'],
  },

  // Smartwatches (3)
  {
    name: 'Apple Watch Series 10 GPS 46mm', brand: 'Apple', category: 'Smartwatches',
    compatibleWith: 'iPhone Xs or later (iOS 18)', originalPrice: 49900, sellingPrice: 46900,
    stockStatus: 'In Stock', stockCount: 8, rating: 4.9, accent: '#1e293b', isFeatured: true,
    description: 'Thinnest Apple Watch ever with wide-angle OLED display, sleep apnea alerts, and 30-min fast charge.',
    highlights: ['Wide-Angle OLED Display', 'ECG & Water Temp Sensor', '50m Swimproof'],
  },
  {
    name: 'Samsung Galaxy Watch 7 44mm Bluetooth', brand: 'Samsung', category: 'Smartwatches',
    compatibleWith: 'Android Smartphones (Wear OS)', originalPrice: 32999, sellingPrice: 27999,
    stockStatus: 'In Stock', stockCount: 11, rating: 4.7, accent: '#0f766e',
    description: '3nm Exynos W1000 processor with Galaxy AI Energy Score and Dual-Frequency GPS.',
    highlights: ['3nm 5-Core Processor', 'Sapphire Crystal Glass', 'Dual-Freq GPS'],
  },
  {
    name: 'CMF Watch Pro 2 AMOLED GPS Watch', brand: 'Nothing', category: 'Smartwatches',
    compatibleWith: 'Android & iOS', originalPrice: 5999, sellingPrice: 4999,
    stockStatus: 'In Stock', stockCount: 25, rating: 4.6, accent: '#f97316',
    description: 'Interchangeable bezel smartwatch with 1.32" auto-brightness AMOLED, Bluetooth calling, and 11-day battery.',
    highlights: ['1.32" 60fps AMOLED', 'Built-in Multi-System GPS', '11 Days Battery Life'],
  },

  // Mobile holders (3)
  {
    name: 'Portronics Clamp M3 MagSafe Car Vent Mount', brand: 'Portronics', category: 'Mobile holders',
    compatibleWith: 'All Phones (MagSafe + Metal Ring)', originalPrice: 1499, sellingPrice: 899,
    stockStatus: 'In Stock', stockCount: 33, rating: 4.6, accent: '#2563eb',
    description: '360-degree rotatable N52 neodymium magnetic car dashboard & AC vent phone holder.',
    highlights: ['Strong N52 Magnets', '360° Ball Joint', 'One-Hand Snap Lock'],
  },
  {
    name: 'Lamicall Foldable Aluminum Desk Stand', brand: 'Lamicall', category: 'Mobile holders',
    compatibleWith: 'Smartphones & Mini Tablets (4"–10")', originalPrice: 1699, sellingPrice: 1099,
    stockStatus: 'In Stock', stockCount: 27, rating: 4.8, accent: '#475569',
    description: 'Weighted CNC aluminum desk dock with dual-hinge height adjustment for video calls and reels.',
    highlights: ['Heavy Weighted Base', 'Dual-Angle Hinge', 'Cable Pass-Through'],
  },
  {
    name: 'Bobogear Jaw-Grip Anti-Shake Bike Mount', brand: 'Bobogear', category: 'Mobile holders',
    compatibleWith: 'Two-Wheelers & Scooters (All Phones)', originalPrice: 1999, sellingPrice: 1299,
    stockStatus: 'Out of Stock', stockCount: 0, rating: 4.5, accent: '#eab308',
    description: 'Shock-absorbing handlebar mount with quick-lock claws for safe city & highway navigation.',
    highlights: ['Anti-Vibration Silicone', 'One-Click Quick Lock', 'Fits 22–32mm Bars'],
  },
];

export function createSeedAccessories(): AccessoryProduct[] {
  return RAW_ACCESSORIES.map((a, idx) => ({
    id: `acc-${idx + 1}`,
    name: a.name,
    brand: a.brand,
    category: a.category,
    compatibleWith: a.compatibleWith,
    originalPrice: a.originalPrice,
    sellingPrice: a.sellingPrice,
    stockStatus: a.stockStatus,
    stockCount: a.stockCount,
    rating: a.rating,
    image: generateAccessoryImage(a.category, a.name, a.accent),
    description: a.description,
    highlights: a.highlights,
    isFeatured: Boolean(a.isFeatured),
  }));
}
