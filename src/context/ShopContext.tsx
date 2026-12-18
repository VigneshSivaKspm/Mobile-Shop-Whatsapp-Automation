import React, { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { createInitialShopState } from '../data/seedData';
import {
  REPAIR_STATUS_STAGES,
  type AIConversationLog,
  type AIKnowledgeBase,
  type AccessoryProduct,
  type ChatMessage,
  type CustomerRecord,
  type FAQItem,
  type HeroBanner,
  type MobileBrand,
  type MobileProduct,
  type PromoOffer,
  type QuickReplyTemplate,
  type RepairRequest,
  type RepairStatusStage,
  type SalesEnquiry,
  type ServiceCategory,
  type ShopState,
  type Testimonial,
  type WebsiteSettings,
  type WhatsAppConversation,
} from '../types';

const STORAGE_KEY = 'leo_mobile_shop_state_v1';
const THEME_KEY = 'leo_mobile_shop_theme_v1';
const AUTH_KEY = 'leo_mobile_shop_admin_auth_v1';

interface AdminSession {
  isAuthenticated: boolean;
  email: string;
  name: string;
  role: string;
  loginAt: string;
}

interface ShopContextValue {
  state: ShopState;
  darkMode: boolean;
  toggleDarkMode: () => void;
  adminSession: AdminSession | null;
  loginAdmin: (email: string, password: string) => boolean;
  logoutAdmin: () => void;

  // Customer interactions
  toggleWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;
  submitEnquiry: (input: Omit<SalesEnquiry, 'id' | 'createdAt' | 'status' | 'assignedTo'>) => SalesEnquiry;
  submitRepairBooking: (input: {
    customerName: string;
    mobileNumber: string;
    email: string;
    brand: string;
    model: string;
    serviceCategory: string;
    problemDescription: string;
    preferredDate: string;
    deviceImage?: string;
  }) => RepairRequest;

  // Admin Product & Accessory CRUD
  upsertProduct: (product: MobileProduct) => void;
  deleteProduct: (id: string) => void;
  upsertAccessory: (accessory: AccessoryProduct) => void;
  deleteAccessory: (id: string) => void;
  upsertBrand: (brand: MobileBrand) => void;

  // Admin Repair & Service CRUD
  updateRepairStatus: (
    repairId: string,
    status: RepairStatusStage,
    updates?: Partial<Pick<RepairRequest, 'technicianNotes' | 'estimatedCharge' | 'finalCharge' | 'estimatedCompletionDate' | 'customerApproval'>>
  ) => void;
  upsertServiceCategory: (cat: ServiceCategory) => void;

  // Admin Customer & Enquiry CRUD
  updateEnquiry: (id: string, updates: Partial<SalesEnquiry>) => void;
  upsertCustomer: (customer: CustomerRecord) => void;

  // AI & WhatsApp Simulator
  appendAIConversation: (log: AIConversationLog) => void;
  sendWhatsAppMessage: (convId: string, message: ChatMessage, asIncoming?: boolean) => void;
  createWhatsAppConversation: (customerName: string, phone: string, tag?: WhatsAppConversation['tag']) => string;
  toggleWhatsAppMode: (convId: string) => void;
  markWhatsAppRead: (convId: string) => void;
  upsertQuickReply: (qr: QuickReplyTemplate) => void;
  deleteQuickReply: (id: string) => void;
  upsertFAQ: (faq: FAQItem) => void;
  deleteFAQ: (id: string) => void;
  updateKnowledgeBase: (kb: AIKnowledgeBase) => void;

  // Website Management
  upsertBanner: (banner: HeroBanner) => void;
  upsertOffer: (offer: PromoOffer) => void;
  upsertTestimonial: (t: Testimonial) => void;
  updateWebsiteSettings: (settings: WebsiteSettings) => void;

  // System
  resetDemoData: () => void;
  importDemoState: (json: string) => boolean;
}

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

function loadInitialState(): ShopState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ShopState;
      if (parsed && Array.isArray(parsed.products) && parsed.products.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to clean seed
  }
  return createInitialShopState();
}

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ShopState>(loadInitialState);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [adminSession, setAdminSession] = useState<AdminSession | null>(() => {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      return raw ? (JSON.parse(raw) as AdminSession) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota exceeded in edge browsers
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const loginAdmin = (email: string, password: string): boolean => {
    if (email.trim().toLowerCase() === 'admin@legendaryone.in' && password === 'Demo@123') {
      const session: AdminSession = {
        isAuthenticated: true,
        email: 'admin@legendaryone.in',
        name: 'Legendary One Admin',
        role: 'Store & Service Director (Demo)',
        loginAt: new Date().toISOString(),
      };
      setAdminSession(session);
      localStorage.setItem(AUTH_KEY, JSON.stringify(session));
      toast.success('Signed in to LEO Admin Demo');
      return true;
    }
    toast.error('Invalid demo credentials. Use admin@legendaryone.in / Demo@123');
    return false;
  };

  const logoutAdmin = () => {
    setAdminSession(null);
    localStorage.removeItem(AUTH_KEY);
    toast.success('Logged out of Admin Demo');
  };

  const toggleWishlist = (productId: string) => {
    setState((prev) => {
      const exists = prev.wishlistIds.includes(productId);
      const wishlistIds = exists
        ? prev.wishlistIds.filter((id) => id !== productId)
        : [productId, ...prev.wishlistIds];
      toast.success(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return { ...prev, wishlistIds };
    });
  };

  const toggleCompare = (productId: string) => {
    setState((prev) => {
      const exists = prev.compareIds.includes(productId);
      if (exists) {
        toast.success('Removed from comparison');
        return { ...prev, compareIds: prev.compareIds.filter((id) => id !== productId) };
      }
      if (prev.compareIds.length >= 4) {
        toast.error('You can compare up to 4 phones simultaneously');
        return prev;
      }
      toast.success('Added to comparison tray');
      return { ...prev, compareIds: [...prev.compareIds, productId] };
    });
  };

  const clearCompare = () => setState((prev) => ({ ...prev, compareIds: [] }));

  const submitEnquiry = (
    input: Omit<SalesEnquiry, 'id' | 'createdAt' | 'status' | 'assignedTo'>
  ): SalesEnquiry => {
    const newEnq: SalesEnquiry = {
      ...input,
      id: `ENQ-${Math.floor(202650 + Math.random() * 899)}`,
      status: 'New',
      assignedTo: 'Aravind (Sales Lead)',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      enquiries: [newEnq, ...prev.enquiries],
      products: input.productId
        ? prev.products.map((p) =>
            p.id === input.productId ? { ...p, enquiryCount: p.enquiryCount + 1 } : p
          )
        : prev.products,
    }));
    toast.success(`Enquiry ${newEnq.id} registered!`);
    return newEnq;
  };

  const submitRepairBooking: ShopContextValue['submitRepairBooking'] = (input) => {
    const matchedCat = state.serviceCategories.find((s) => s.name === input.serviceCategory);
    const est = matchedCat ? matchedCat.startingPrice : 999;
    const now = new Date().toISOString();
    const nextNum = 1041 + state.repairRequests.length + Math.floor(Math.random() * 9);
    const request: RepairRequest = {
      id: `LEO-SRV-${nextNum}`,
      customerName: input.customerName,
      mobileNumber: input.mobileNumber,
      email: input.email,
      brand: input.brand,
      model: input.model,
      serviceCategory: input.serviceCategory,
      problemDescription: input.problemDescription,
      preferredDate: input.preferredDate,
      deviceImage: input.deviceImage,
      status: 'Request Submitted',
      technicianNotes: 'Online booking received. Pending physical intake at Express Care Bay.',
      estimatedCharge: est,
      estimatedCompletionDate: input.preferredDate,
      customerApproval: 'Pending',
      createdAt: now,
      updatedAt: now,
      history: [
        {
          stage: 'Request Submitted',
          timestamp: now,
          note: 'Service request submitted via LEO Customer Repair Portal.',
          updatedBy: 'Customer Portal',
        },
      ],
    };
    setState((prev) => ({
      ...prev,
      repairRequests: [request, ...prev.repairRequests],
    }));
    toast.success(`Repair ID ${request.id} generated!`);
    return request;
  };

  const upsertProduct = (product: MobileProduct) => {
    setState((prev) => {
      const exists = prev.products.some((p) => p.id === product.id);
      const products = exists
        ? prev.products.map((p) => (p.id === product.id ? product : p))
        : [product, ...prev.products];
      return { ...prev, products };
    });
    toast.success(`Saved ${product.brand} ${product.model}`);
  };

  const deleteProduct = (id: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
      compareIds: prev.compareIds.filter((c) => c !== id),
      wishlistIds: prev.wishlistIds.filter((w) => w !== id),
    }));
    toast.success('Product deleted');
  };

  const upsertAccessory = (accessory: AccessoryProduct) => {
    setState((prev) => {
      const exists = prev.accessories.some((a) => a.id === accessory.id);
      const accessories = exists
        ? prev.accessories.map((a) => (a.id === accessory.id ? accessory : a))
        : [accessory, ...prev.accessories];
      return { ...prev, accessories };
    });
    toast.success(`Saved ${accessory.name}`);
  };

  const deleteAccessory = (id: string) => {
    setState((prev) => ({
      ...prev,
      accessories: prev.accessories.filter((a) => a.id !== id),
    }));
    toast.success('Accessory deleted');
  };

  const upsertBrand = (brand: MobileBrand) => {
    setState((prev) => {
      const exists = prev.brands.some((b) => b.id === brand.id);
      const brands = exists
        ? prev.brands.map((b) => (b.id === brand.id ? brand : b))
        : [...prev.brands, brand];
      return { ...prev, brands };
    });
    toast.success(`Saved brand ${brand.name}`);
  };

  const updateRepairStatus: ShopContextValue['updateRepairStatus'] = (repairId, status, updates) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      repairRequests: prev.repairRequests.map((r) => {
        if (r.id !== repairId) return r;
        const stageChanged = r.status !== status;
        const newEvent = stageChanged
          ? [
              ...r.history,
              {
                stage: status,
                timestamp: now,
                note: updates?.technicianNotes || `Stage updated to ${status}.`,
                updatedBy: 'Admin Service Desk',
              },
            ]
          : r.history;
        const stageIdx = REPAIR_STATUS_STAGES.indexOf(status);
        return {
          ...r,
          ...updates,
          status,
          updatedAt: now,
          customerApproval:
            updates?.customerApproval ??
            (stageIdx >= 4 ? 'Approved' : r.customerApproval),
          history: newEvent,
        };
      }),
    }));
    toast.success(`Ticket ${repairId} updated to ${status}`);
  };

  const upsertServiceCategory = (cat: ServiceCategory) => {
    setState((prev) => {
      const exists = prev.serviceCategories.some((c) => c.id === cat.id);
      return {
        ...prev,
        serviceCategories: exists
          ? prev.serviceCategories.map((c) => (c.id === cat.id ? cat : c))
          : [...prev.serviceCategories, cat],
      };
    });
    toast.success(`Saved service category ${cat.name}`);
  };

  const updateEnquiry = (id: string, updates: Partial<SalesEnquiry>) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, ...updates } : e)),
    }));
    toast.success(`Updated enquiry ${id}`);
  };

  const upsertCustomer = (customer: CustomerRecord) => {
    setState((prev) => {
      const exists = prev.customers.some((c) => c.id === customer.id);
      return {
        ...prev,
        customers: exists
          ? prev.customers.map((c) => (c.id === customer.id ? customer : c))
          : [customer, ...prev.customers],
      };
    });
    toast.success(`Saved customer ${customer.name}`);
  };

  const appendAIConversation = (log: AIConversationLog) => {
    setState((prev) => {
      const exists = prev.aiConversations.some((l) => l.id === log.id);
      return {
        ...prev,
        aiConversations: exists
          ? prev.aiConversations.map((l) => (l.id === log.id ? log : l))
          : [log, ...prev.aiConversations],
      };
    });
  };

  const sendWhatsAppMessage = (convId: string, message: ChatMessage, asIncoming = false) => {
    setState((prev) => ({
      ...prev,
      whatsappConversations: prev.whatsappConversations.map((c) =>
        c.id === convId
          ? {
              ...c,
              unreadCount: asIncoming ? c.unreadCount + 1 : 0,
              lastMessageAt: message.timestamp,
              messages: [...c.messages, message],
            }
          : c
      ),
    }));
  };

  const createWhatsAppConversation = (
    customerName: string,
    phone: string,
    tag: WhatsAppConversation['tag'] = 'Sales'
  ) => {
    const id = `wa-${Date.now()}`;
    const initials = customerName
      .split(' ')
      .map((s) => s[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    const conv: WhatsAppConversation = {
      id,
      customerName,
      phone,
      avatarInitials: initials || 'CU',
      isOnline: true,
      unreadCount: 0,
      mode: 'Auto AI',
      tag,
      lastMessageAt: new Date().toISOString(),
      messages: [
        {
          id: `wa-init-${Date.now()}`,
          sender: 'assistant',
          text: `Vanakkam ${customerName}! Welcome to LEO Mobile Shop WhatsApp Demo Simulator. Ask about any smartphone, offer, or repair ticket!`,
          timestamp: new Date().toISOString(),
        },
      ],
    };
    setState((prev) => ({
      ...prev,
      whatsappConversations: [conv, ...prev.whatsappConversations],
    }));
    return id;
  };

  const toggleWhatsAppMode = (convId: string) => {
    setState((prev) => ({
      ...prev,
      whatsappConversations: prev.whatsappConversations.map((c) =>
        c.id === convId ? { ...c, mode: c.mode === 'Auto AI' ? 'Manual' : 'Auto AI' } : c
      ),
    }));
  };

  const markWhatsAppRead = (convId: string) => {
    setState((prev) => ({
      ...prev,
      whatsappConversations: prev.whatsappConversations.map((c) =>
        c.id === convId && c.unreadCount > 0 ? { ...c, unreadCount: 0 } : c
      ),
    }));
  };

  const upsertQuickReply = (qr: QuickReplyTemplate) => {
    setState((prev) => {
      const exists = prev.quickReplies.some((q) => q.id === qr.id);
      return {
        ...prev,
        quickReplies: exists
          ? prev.quickReplies.map((q) => (q.id === qr.id ? qr : q))
          : [...prev.quickReplies, qr],
      };
    });
    toast.success('Quick reply saved');
  };

  const deleteQuickReply = (id: string) => {
    setState((prev) => ({
      ...prev,
      quickReplies: prev.quickReplies.filter((q) => q.id !== id),
    }));
    toast.success('Quick reply removed');
  };

  const upsertFAQ = (faq: FAQItem) => {
    setState((prev) => {
      const exists = prev.faqs.some((f) => f.id === faq.id);
      return {
        ...prev,
        faqs: exists ? prev.faqs.map((f) => (f.id === faq.id ? faq : f)) : [faq, ...prev.faqs],
      };
    });
    toast.success('FAQ saved');
  };

  const deleteFAQ = (id: string) => {
    setState((prev) => ({ ...prev, faqs: prev.faqs.filter((f) => f.id !== id) }));
    toast.success('FAQ deleted');
  };

  const updateKnowledgeBase = (knowledgeBase: AIKnowledgeBase) => {
    setState((prev) => ({ ...prev, knowledgeBase }));
    toast.success('AI Knowledge Base updated');
  };

  const upsertBanner = (banner: HeroBanner) => {
    setState((prev) => {
      const exists = prev.heroBanners.some((b) => b.id === banner.id);
      return {
        ...prev,
        heroBanners: exists
          ? prev.heroBanners.map((b) => (b.id === banner.id ? banner : b))
          : [banner, ...prev.heroBanners],
      };
    });
    toast.success('Hero banner saved');
  };

  const upsertOffer = (offer: PromoOffer) => {
    setState((prev) => {
      const exists = prev.offers.some((o) => o.id === offer.id);
      return {
        ...prev,
        offers: exists
          ? prev.offers.map((o) => (o.id === offer.id ? offer : o))
          : [offer, ...prev.offers],
      };
    });
    toast.success('Promotional offer saved');
  };

  const upsertTestimonial = (t: Testimonial) => {
    setState((prev) => {
      const exists = prev.testimonials.some((item) => item.id === t.id);
      return {
        ...prev,
        testimonials: exists
          ? prev.testimonials.map((item) => (item.id === t.id ? t : item))
          : [t, ...prev.testimonials],
      };
    });
    toast.success('Testimonial saved');
  };

  const updateWebsiteSettings = (websiteSettings: WebsiteSettings) => {
    setState((prev) => ({ ...prev, websiteSettings }));
    toast.success('Website settings saved');
  };

  const resetDemoData = () => {
    const fresh = createInitialShopState();
    setState(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    toast.success('Demo data restored to factory defaults');
  };

  const importDemoState = (json: string): boolean => {
    try {
      const parsed = JSON.parse(json) as ShopState;
      if (!parsed || !Array.isArray(parsed.products)) return false;
      setState(parsed);
      toast.success('Demo data imported successfully');
      return true;
    } catch {
      toast.error('Invalid JSON file');
      return false;
    }
  };

  return (
    <ShopContext.Provider
      value={{
        state,
        darkMode,
        toggleDarkMode,
        adminSession,
        loginAdmin,
        logoutAdmin,
        toggleWishlist,
        toggleCompare,
        clearCompare,
        submitEnquiry,
        submitRepairBooking,
        upsertProduct,
        deleteProduct,
        upsertAccessory,
        deleteAccessory,
        upsertBrand,
        updateRepairStatus,
        upsertServiceCategory,
        updateEnquiry,
        upsertCustomer,
        appendAIConversation,
        sendWhatsAppMessage,
        createWhatsAppConversation,
        toggleWhatsAppMode,
        markWhatsAppRead,
        upsertQuickReply,
        deleteQuickReply,
        upsertFAQ,
        deleteFAQ,
        updateKnowledgeBase,
        upsertBanner,
        upsertOffer,
        upsertTestimonial,
        updateWebsiteSettings,
        resetDemoData,
        importDemoState,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
}
