import type { ShopState } from '../types';
import {
  SEED_BRANDS,
  createSeedAccessories,
  createSeedProducts,
} from './catalogSeed';
import {
  SEED_FAQS,
  SEED_KNOWLEDGE_BASE,
  SEED_OFFERS,
  SEED_QUICK_REPLIES,
  SEED_SERVICE_CATEGORIES,
  SEED_TESTIMONIALS,
  SEED_WEBSITE_SETTINGS,
  createSeedAIConversations,
  createSeedBanners,
  createSeedCustomers,
  createSeedEnquiries,
  createSeedRepairs,
  createSeedWhatsAppConversations,
} from './operationsSeed';

export function createInitialShopState(): ShopState {
  const products = createSeedProducts();
  const accessories = createSeedAccessories();
  const customers = createSeedCustomers();
  const enquiries = createSeedEnquiries(products, customers);
  const repairRequests = createSeedRepairs(customers);
  const aiConversations = createSeedAIConversations(products, customers);
  const whatsappConversations = createSeedWhatsAppConversations(products, customers);
  const heroBanners = createSeedBanners(products);

  return {
    brands: SEED_BRANDS,
    products,
    accessories,
    serviceCategories: SEED_SERVICE_CATEGORIES,
    repairRequests,
    customers,
    enquiries,
    aiConversations,
    whatsappConversations,
    quickReplies: SEED_QUICK_REPLIES,
    faqs: SEED_FAQS,
    offers: SEED_OFFERS,
    heroBanners,
    testimonials: SEED_TESTIMONIALS,
    knowledgeBase: SEED_KNOWLEDGE_BASE,
    websiteSettings: SEED_WEBSITE_SETTINGS,
    wishlistIds: [products[0]?.id, products[5]?.id, products[10]?.id].filter(Boolean),
    compareIds: [products[0]?.id, products[5]?.id].filter(Boolean),
  };
}
