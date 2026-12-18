export type MobileBrandName =
  | 'Apple'
  | 'Samsung'
  | 'OnePlus'
  | 'Vivo'
  | 'Oppo'
  | 'Xiaomi'
  | 'Realme'
  | 'Motorola'
  | 'Nothing'
  | 'Google Pixel'
  | 'iQOO'
  | 'POCO';

export interface MobileBrand {
  id: string;
  name: MobileBrandName;
  country: string;
  tagline: string;
  accentColor: string;
  featured: boolean;
}

export interface ProductColorVariant {
  name: string;
  hex: string;
  image?: string;
}

export interface ProductStorageVariant {
  id: string;
  ram: string;
  storage: string;
  originalPrice: number;
  sellingPrice: number;
  stockCount: number;
}

export interface MobileSpecs {
  processor: string;
  processorTier: 'Flagship' | 'Upper-Mid' | 'Mid-Range' | 'Budget';
  displaySize: string;
  displayType: 'AMOLED' | 'LTPO OLED' | 'Super Retina XDR' | 'pOLED' | 'IPS LCD';
  refreshRate: string;
  resolution: string;
  rearCamera: string;
  frontCamera: string;
  cameraScore: number; // 1-100 for rule comparison
  batteryCapacity: number; // mAh
  chargingSpeed: string;
  os: string;
  connectivity: '5G' | '4G';
  connectivityDetails: string;
  sensors: string;
  dimensionsWeight: string;
  warranty: string;
}

export interface MobileProduct {
  id: string;
  slug: string;
  brand: MobileBrandName;
  model: string;
  category: 'Flagship' | 'Camera Centric' | 'Gaming' | 'All-Rounder' | 'Budget 5G' | 'Foldable';
  tagline: string;
  description: string;
  images: string[];
  colors: ProductColorVariant[];
  variants: ProductStorageVariant[];
  specs: MobileSpecs;
  availability: 'In Stock' | 'Limited Stock' | 'Out of Stock' | 'Pre-Order';
  rating: number;
  reviewCount: number;
  enquiryCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isLatestLaunch: boolean;
  isPublished: boolean;
  createdAt: string;
}

export type AccessoryCategory =
  | 'Chargers'
  | 'Charging cables'
  | 'Earphones'
  | 'Headphones'
  | 'Bluetooth speakers'
  | 'Power banks'
  | 'Mobile cases'
  | 'Tempered glass'
  | 'Smartwatches'
  | 'Mobile holders';

export interface AccessoryProduct {
  id: string;
  name: string;
  brand: string;
  category: AccessoryCategory;
  compatibleWith: string;
  originalPrice: number;
  sellingPrice: number;
  stockStatus: 'In Stock' | 'Limited Stock' | 'Out of Stock';
  stockCount: number;
  rating: number;
  image: string;
  description: string;
  highlights: string[];
  isFeatured: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  startingPrice: number;
  estimatedTime: string;
  warrantyPeriod: string;
  iconName: string;
  isActive: boolean;
}

export type RepairStatusStage =
  | 'Request Submitted'
  | 'Device Received'
  | 'Under Inspection'
  | 'Awaiting Customer Approval'
  | 'Repair in Progress'
  | 'Quality Check'
  | 'Ready for Collection'
  | 'Completed';

export const REPAIR_STATUS_STAGES: RepairStatusStage[] = [
  'Request Submitted',
  'Device Received',
  'Under Inspection',
  'Awaiting Customer Approval',
  'Repair in Progress',
  'Quality Check',
  'Ready for Collection',
  'Completed',
];

export interface RepairHistoryEvent {
  stage: RepairStatusStage;
  timestamp: string;
  note: string;
  updatedBy: string;
}

export interface RepairRequest {
  id: string;
  customerName: string;
  mobileNumber: string;
  email: string;
  brand: string;
  model: string;
  serviceCategory: string;
  problemDescription: string;
  preferredDate: string;
  deviceImage?: string;
  status: RepairStatusStage;
  technicianNotes: string;
  estimatedCharge: number;
  finalCharge?: number;
  estimatedCompletionDate: string;
  customerApproval: 'Pending' | 'Approved' | 'Declined';
  createdAt: string;
  updatedAt: string;
  history: RepairHistoryEvent[];
}

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  segment: 'VIP' | 'Repeat' | 'New' | 'Service Client';
  totalEnquiries: number;
  totalRepairs: number;
  preferredBrand?: MobileBrandName;
  lastActive: string;
  notes: string;
}

export interface SalesEnquiry {
  id: string;
  customerId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  productId?: string;
  productName: string;
  brand?: string;
  source: 'Website' | 'WhatsApp Simulator' | 'AI Assistant' | 'Walk-in';
  status: 'New' | 'Contacted' | 'Follow-up Scheduled' | 'Converted' | 'Closed';
  followUpDate?: string;
  budget?: number;
  message: string;
  assignedTo: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'agent';
  text: string;
  timestamp: string;
  language?: 'en' | 'ta' | 'tanglish';
  recommendedProductIds?: string[];
  recommendedAccessoryIds?: string[];
  attachmentImage?: string;
  repairReferenceId?: string;
  quickReplies?: string[];
}

export interface AIConversationLog {
  id: string;
  customerName: string;
  startedAt: string;
  intent: string;
  language: 'English' | 'Tamil' | 'Tanglish';
  recommendedCount: number;
  messages: ChatMessage[];
}

export interface WhatsAppConversation {
  id: string;
  customerName: string;
  phone: string;
  avatarInitials: string;
  isOnline: boolean;
  unreadCount: number;
  mode: 'Auto AI' | 'Manual';
  tag: 'Sales' | 'Repair' | 'Accessory' | 'General';
  lastMessageAt: string;
  messages: ChatMessage[];
}

export interface QuickReplyTemplate {
  id: string;
  title: string;
  category: 'Greeting' | 'Pricing' | 'Repair' | 'Exchange' | 'Warranty';
  text: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Sales & Pricing' | 'Warranty & Returns' | 'Repair & Service' | 'Delivery & Store';
  isPublished: boolean;
}

export interface PromoOffer {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  discountText: string;
  validUntil: string;
  applicableOn: string;
  accent: 'indigo' | 'emerald' | 'amber' | 'rose' | 'cyan';
  isActive: boolean;
}

export interface HeroBanner {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  highlightProductId?: string;
  themeGradient: string;
  isActive: boolean;
}

export interface Testimonial {
  id: string;
  customerName: string;
  location: string;
  rating: number;
  purchasedOrService: string;
  comment: string;
  date: string;
  isFeatured: boolean;
}

export interface AIKnowledgeBase {
  shopName: string;
  companyName: string;
  tagline: string;
  website: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  workingHours: string;
  returnPolicy: string;
  warrantyPolicy: string;
  exchangePolicy: string;
  emiInfo: string;
  repairTurnaround: string;
  customEntries: Array<{
    id: string;
    keywords: string;
    question: string;
    answer: string;
  }>;
}

export interface WebsiteSettings {
  heroAutoplay: boolean;
  showDemoNotice: boolean;
  enableAiWidget: boolean;
  enableWhatsappWidget: boolean;
  featuredSectionTitle: string;
  announcementText: string;
}

export interface ShopState {
  brands: MobileBrand[];
  products: MobileProduct[];
  accessories: AccessoryProduct[];
  serviceCategories: ServiceCategory[];
  repairRequests: RepairRequest[];
  customers: CustomerRecord[];
  enquiries: SalesEnquiry[];
  aiConversations: AIConversationLog[];
  whatsappConversations: WhatsAppConversation[];
  quickReplies: QuickReplyTemplate[];
  faqs: FAQItem[];
  offers: PromoOffer[];
  heroBanners: HeroBanner[];
  testimonials: Testimonial[];
  knowledgeBase: AIKnowledgeBase;
  websiteSettings: WebsiteSettings;
  wishlistIds: string[];
  compareIds: string[];
}
