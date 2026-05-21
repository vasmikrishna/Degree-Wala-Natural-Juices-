import { supabase, isSupabaseConfigured } from "./supabase";

export interface Flavor {
  id: string;
  name: string;
  price: number;
  description: string;
  color: string;        // Hex color or custom CSS variable
  emoji: string;        // 🥭 🍊 etc.
  isAvailable: boolean;
  tag: string;          // e.g., "Best Seller", "Detox Special"
}

export interface BulkOrder {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  items: { flavorId: string; flavorName: string; quantity: number; price: number }[];
  totalBottles: number;
  totalAmount: number;
  notes: string;
  status: 'pending' | 'confirmed' | 'delivered';
  createdAt: string;
}

export interface Donation {
  id: string;
  donorName: string;
  email: string;
  phone: string;
  flavorId: string;
  flavorName: string;
  quantity: number;
  amountPaid: number;
  message: string;
  isAnonymous: boolean;
  createdAt: string;
}

export interface Milestone {
  id: string;
  date: string;
  title: string;
  description: string;
  image?: string;
  metric?: string;      // e.g., "500 bottles"
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface SiteStats {
  totalBottlesSold: number;
  totalRevenue: number;
  totalDonations: number;
  totalDonors: number;
  daysSinceLaunch: number;
  productionCapacity: string;
}

// Seed Data
export const SEED_FLAVORS: Flavor[] = [
  {
    id: "watermelon-juice",
    name: "Watermelon Juice",
    price: 30,
    description: "100% pure cold-pressed watermelon juice. Packed fresh and highly refreshing with zero added refined sugar.",
    color: "#ef4444",
    emoji: "🍉",
    isAvailable: true,
    tag: "Highly Refreshing"
  },
  {
    id: "mango-juice",
    name: "Seasonal Mango Juice",
    price: 40,
    description: "Rich, creamy pulp prepared from seasonal handpicked mangoes. 100% natural fruit energy with zero added refined sugar.",
    color: "#eab308",
    emoji: "🥭",
    isAvailable: true,
    tag: "Seasonal Special"
  },
  {
    id: "grapes-juice",
    name: "Authentic Grape Juice",
    price: 40,
    description: "Prepared using an authentic boiling method. Lightly and naturally sweetened with pure organic honey instead of refined sugar.",
    color: "#8b5cf6",
    emoji: "🍇",
    isAvailable: true,
    tag: "Honey Sweetened"
  },
  {
    id: "badam-milk",
    name: "Chilled Badam Milk",
    price: 40,
    description: "Our signature rich almond milk. Chilled to perfection and infused with saffron and crushed cardamoms (contains sugar).",
    color: "#f59e0b",
    emoji: "🥛",
    isAvailable: true,
    tag: "Chilled Special"
  }
];

export const SEED_MILESTONES: Milestone[] = [
  {
    id: "m1",
    date: "May 01, 2026",
    title: "Nellore Stall Launch",
    description: "Bharath ('it's me bharath') launches Degree Wala Natural Juices near Annamayya Circle opposite Unlimited showroom, heading towards D-Mart in Nellore.",
    metric: "Nellore Stall"
  },
  {
    id: "m2",
    date: "May 07, 2026",
    title: "Exams & Squeezing",
    description: "Balancing college semester exams with student entrepreneurship, Bharath sells out first 100 bottles in minutes.",
    metric: "Exam Balance"
  },
  {
    id: "m3",
    date: "May 15, 2026",
    title: "Social Media Trending",
    description: "Mini-vlogs go trending! Stall starts selling 150 to 200 bottles daily in a span of just one hour after opening.",
    metric: "Viral Vlogs"
  },
  {
    id: "m4",
    date: "May 20, 2026",
    title: "Store Campaign Launch",
    description: "Launched public 'Back Our Growth' campaign! Backers get coupons redeemable for 100% pure juices once the physical store near Annamayya Circle opens.",
    metric: "Store Campaign"
  }
];

export const SEED_DONATIONS: Donation[] = [
  {
    id: "d-top1",
    donorName: "Nellore Tech Club",
    email: "club@example.com",
    phone: "9876543201",
    flavorId: "badam-milk",
    flavorName: "Chilled Badam Milk",
    quantity: 250,
    amountPaid: 10000,
    message: "Super excited for the store launch near Annamayya Circle! Claiming badam milk coupons for our next meetup! 🧡",
    isAnonymous: false,
    createdAt: new Date(Date.now() - 3600000 * 36).toISOString()
  },
  {
    id: "d-top2",
    donorName: "Vikram Reddy",
    email: "vikram@example.com",
    phone: "9876543211",
    flavorId: "watermelon-juice",
    flavorName: "Watermelon Juice",
    quantity: 120,
    amountPaid: 3600,
    message: "Can't wait to redeem my watermelon juice coupons once the store opens. All the best with the semester exams, Bharath!",
    isAnonymous: false,
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
  },
  {
    id: "d-top3",
    donorName: "Anonymous Supporter",
    email: "",
    phone: "",
    flavorId: "grapes-juice",
    flavorName: "Authentic Grape Juice",
    quantity: 80,
    amountPaid: 3200,
    message: "Proud to back this Nellore student-led startup. The authentic grape juice sweetened with honey is amazing!",
    isAnonymous: true,
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString()
  },
  {
    id: "d1",
    donorName: "Ananya Sharma",
    email: "ananya@example.com",
    phone: "9876543210",
    flavorId: "mango-juice",
    flavorName: "Seasonal Mango Juice",
    quantity: 35,
    amountPaid: 1400,
    message: "Amazing idea! Claiming 35 mango juice coupons for my family to use the day the physical store opens!",
    isAnonymous: false,
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: "d3",
    donorName: "Preeti Nair",
    email: "",
    phone: "",
    flavorId: "watermelon-juice",
    flavorName: "Watermelon Juice",
    quantity: 15,
    amountPaid: 450,
    message: "Best wishes for the shop opening! Claiming 15 watermelon coupons to beat the Nellore summer heat!",
    isAnonymous: true,
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
  }
];

// LocalStorage Keys
const KEYS = {
  FLAVORS: "dv_flavors",
  BULK_ORDERS: "dv_bulk_orders",
  DONATIONS: "dv_donations",
  MILESTONES: "dv_milestones",
  ENQUIRIES: "dv_enquiries",
  STATS: "dv_stats"
};

// Safe helper for localStorage (Client-only checking)
const isClient = () => typeof window !== "undefined";

const getLocal = <T>(key: string, defaultValue: T): T => {
  if (!isClient()) return defaultValue;
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
};

const setLocal = <T>(key: string, value: T): void => {
  if (isClient()) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

// Helper: Days since launch (May 1, 2026)
const calculateDaysSinceLaunch = (): number => {
  const launchDate = new Date("2026-05-01");
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - launchDate.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

// --- DATABASE FUNCTIONS ---

export const getFlavors = async (): Promise<Flavor[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("flavors").select("*");
    if (!error && data) return data as Flavor[];
  }
  return getLocal<Flavor[]>(KEYS.FLAVORS, SEED_FLAVORS);
};

export const getMilestones = async (): Promise<Milestone[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("milestones").select("*").order("date", { ascending: true });
    if (!error && data) return data as Milestone[];
  }
  return getLocal<Milestone[]>(KEYS.MILESTONES, SEED_MILESTONES);
};

export const getDonations = async (): Promise<Donation[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("donations").select("*").order("created_at", { ascending: false });
    if (!error && data) return data as Donation[];
  }
  return getLocal<Donation[]>(KEYS.DONATIONS, SEED_DONATIONS);
};

export const createDonation = async (donation: Omit<Donation, "id" | "createdAt">): Promise<Donation> => {
  const newDonation: Donation = {
    ...donation,
    id: `don-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString()
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("donations").insert([newDonation]).select();
    if (!error && data) {
      await updateStatsFromNewDonation(newDonation.quantity, newDonation.amountPaid);
      return data[0] as Donation;
    }
  }

  // Fallback
  const current = getLocal<Donation[]>(KEYS.DONATIONS, SEED_DONATIONS);
  const updated = [newDonation, ...current];
  setLocal(KEYS.DONATIONS, updated);
  
  // Update stats
  await updateStatsFromNewDonation(newDonation.quantity, newDonation.amountPaid);
  
  return newDonation;
};

export const createBulkOrder = async (order: Omit<BulkOrder, "id" | "status" | "createdAt">): Promise<BulkOrder> => {
  const newOrder: BulkOrder = {
    ...order,
    id: `ord-${Math.random().toString(36).substr(2, 9)}`,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("bulk_orders").insert([newOrder]).select();
    if (!error && data) {
      await updateStatsFromNewOrder(newOrder.totalBottles, newOrder.totalAmount);
      return data[0] as BulkOrder;
    }
  }

  // Fallback
  const current = getLocal<BulkOrder[]>(KEYS.BULK_ORDERS, []);
  const updated = [newOrder, ...current];
  setLocal(KEYS.BULK_ORDERS, updated);

  // Update stats
  await updateStatsFromNewOrder(newOrder.totalBottles, newOrder.totalAmount);

  return newOrder;
};

export const createEnquiry = async (enquiry: Omit<Enquiry, "id" | "createdAt">): Promise<Enquiry> => {
  const newEnquiry: Enquiry = {
    ...enquiry,
    id: `enq-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString()
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("enquiries").insert([newEnquiry]).select();
    if (!error && data) return data[0] as Enquiry;
  }

  // Fallback
  const current = getLocal<Enquiry[]>(KEYS.ENQUIRIES, []);
  const updated = [newEnquiry, ...current];
  setLocal(KEYS.ENQUIRIES, updated);
  return newEnquiry;
};

export const getStats = async (): Promise<SiteStats> => {
  const daysSinceLaunch = calculateDaysSinceLaunch();
  const defaultStats: SiteStats = {
    totalBottlesSold: 4280, // High starting point reflecting social media sales
    totalRevenue: 235400,   // ₹2,35,400
    totalDonations: 168,
    totalDonors: 42,
    daysSinceLaunch,
    productionCapacity: "150–200 / hr"
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("stats").select("*").single();
    if (!error && data) return { ...data, daysSinceLaunch } as SiteStats;
  }

  return getLocal<SiteStats>(KEYS.STATS, defaultStats);
};

// Internal Stats Updates
const updateStatsFromNewDonation = async (qty: number, amount: number) => {
  const stats = await getStats();
  stats.totalDonations += qty;
  stats.totalDonors += 1;
  stats.totalBottlesSold += qty;
  stats.totalRevenue += amount;

  if (isSupabaseConfigured && supabase) {
    await supabase.from("stats").update(stats).eq("id", "singleton");
  } else {
    setLocal(KEYS.STATS, stats);
  }
};

const updateStatsFromNewOrder = async (qty: number, amount: number) => {
  const stats = await getStats();
  stats.totalBottlesSold += qty;
  stats.totalRevenue += amount;

  if (isSupabaseConfigured && supabase) {
    await supabase.from("stats").update(stats).eq("id", "singleton");
  } else {
    setLocal(KEYS.STATS, stats);
  }
};

export const getTopDonations = async (): Promise<Donation[]> => {
  const donations = await getDonations();
  return [...donations].sort((a, b) => b.quantity - a.quantity);
};

