// Mock catalog & marketplace data for the NearCart PWA.
// Replace with real API once backend is wired.

export type Category = {
  id: string;
  name: string;
  emoji: string;
  image: string;
  color: string;
};

export type Product = {
  id: string;
  name: string;
  unit: string;
  price: number;
  mrp: number;
  emoji: string;
  image: string;
  categoryId: string;
  shopId: string;
  inStock: boolean;
};

export type Shop = {
  id: string;
  name: string;
  owner: string;
  rating: number;
  etaMin: number;
  distanceKm: number;
  verified: boolean;
  isOpen: boolean;
  address: string;
  tags: string[];
  hero: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  { id: "grocery", name: "Grocery", emoji: "🛒", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=150&q=80", color: "oklch(0.95 0.06 145)" },
  { id: "fruits", name: "Fruits", emoji: "🍎", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=150&q=80", color: "oklch(0.94 0.08 30)" },
  { id: "vegetables", name: "Vegetables", emoji: "🥬", image: "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&w=150&q=80", color: "oklch(0.94 0.08 140)" },
  { id: "dairy", name: "Dairy", emoji: "🥛", image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=150&q=80", color: "oklch(0.96 0.03 250)" },
  { id: "beverages", name: "Beverages", emoji: "🧃", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=150&q=80", color: "oklch(0.94 0.08 20)" },
  { id: "snacks", name: "Snacks", emoji: "🍪", image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=150&q=80", color: "oklch(0.95 0.07 70)" },
  { id: "medicines", name: "Medicines", emoji: "💊", image: "https://images.unsplash.com/photo-1584308666744-24d5e4a5d89f?auto=format&fit=crop&w=150&q=80", color: "oklch(0.95 0.05 200)" },
  { id: "bakery", name: "Bakery", emoji: "🥐", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", color: "oklch(0.95 0.03 300)" },
  { id: "frozen", name: "Frozen", emoji: "🍦", image: "https://images.unsplash.com/photo-1556040220-4096d522378d?auto=format&fit=crop&w=150&q=80", color: "oklch(0.95 0.03 220)" },
  { id: "personal_care", name: "Personal Care", emoji: "🧴", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=150&q=80", color: "oklch(0.95 0.03 300)" },
];

export const SHOPS: Shop[] = [
  {
    id: "shop-1",
    name: "Sharma General Store",
    owner: "Rakesh Sharma",
    rating: 4.7,
    etaMin: 8,
    distanceKm: 0.3,
    verified: true,
    isOpen: true,
    address: "12, Main Market Road, Sector 7",
    tags: ["Trusted since 1998", "UPI Accepted"],
    hero: "🏪",
    image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "shop-2",
    name: "Ganesh Kirana & Dairy",
    owner: "Suresh Verma",
    rating: 4.5,
    etaMin: 12,
    distanceKm: 0.5,
    verified: true,
    isOpen: true,
    address: "45, Near Hanuman Mandir",
    tags: ["Fresh Veggies Daily"],
    hero: "🥬",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "shop-3",
    name: "Singh Dairy Corner",
    owner: "Anita Gupta",
    rating: 4.6,
    etaMin: 10,
    distanceKm: 0.4,
    verified: true,
    isOpen: true,
    address: "15, Old Lane, Near Bus Stand",
    tags: ["Fresh Milk", "Same Day"],
    hero: "🥛",
    image: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "shop-4",
    name: "City Medical Store",
    owner: "Harpreet Singh",
    rating: 4.6,
    etaMin: 14,
    distanceKm: 0.9,
    verified: true,
    isOpen: true,
    address: "Market Square, Sector 4",
    tags: ["24x7", "Licensed"],
    hero: "💊",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "shop-5",
    name: "Patel Fresh Mart",
    owner: "Ramesh Patel",
    rating: 4.3,
    etaMin: 12,
    distanceKm: 0.6,
    verified: false,
    isOpen: true,
    address: "Sabzi Mandi Road, Block C",
    tags: ["Seasonal Fruits"],
    hero: "🍎",
    image: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=600&q=80",
  },
];

const P = (
  id: string,
  name: string,
  unit: string,
  price: number,
  mrp: number,
  emoji: string,
  image: string,
  categoryId: string,
  shopId: string,
): Product => ({ id, name, unit, price, mrp, emoji, image, categoryId, shopId, inStock: true });

export const PRODUCTS: Product[] = [
  // Grocery — shop-1
  P("p1", "Tata Sampann Toor Dal", "1 kg", 145, 160, "🫘", "https://images.unsplash.com/photo-1585996025354-97204481c002?auto=format&fit=crop&w=300&q=80", "grocery", "shop-1"),
  P("p2", "Fortune Sunflower Oil", "1 L", 142, 165, "🫒", "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=300&q=80", "grocery", "shop-1"),
  P("p3", "Aashirvaad Atta", "5 kg", 265, 290, "🌾", "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=300&q=80", "grocery", "shop-1"),
  P("p4", "Tata Salt", "1 kg", 28, 32, "🧂", "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?auto=format&fit=crop&w=300&q=80", "grocery", "shop-1"),
  P("p5", "Sugar", "1 kg", 48, 55, "🍬", "https://images.unsplash.com/photo-1608797178974-15b35a64ede9?auto=format&fit=crop&w=300&q=80", "grocery", "shop-1"),
  // Dairy — shop-3
  P("p11", "Amul Full Cream Milk", "500 ml", 68, 70, "🥛", "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=300&q=80", "dairy", "shop-3"),
  P("p12", "Amul Butter", "100 g", 58, 60, "🧈", "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=300&q=80", "dairy", "shop-3"),
  P("p15", "Amul Cheese Slices", "200 g (10 slices)", 132, 140, "🧀", "https://images.unsplash.com/photo-1631379577267-33d3170e6a88?auto=format&fit=crop&w=300&q=80", "dairy", "shop-3"),
  P("p13", "Farm Fresh Eggs", "6 pcs", 68, 75, "🥚", "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=300&q=80", "dairy", "shop-3"),
  P("p14", "Mother Dairy Curd", "400 g", 42, 48, "🥣", "https://images.unsplash.com/photo-1488477181099-9ea5bde6b938?auto=format&fit=crop&w=300&q=80", "dairy", "shop-3"),
  // Fruits — shop-2 + shop-5
  P("p20", "Fresh Bananas - Yelakki", "1 dozen", 55, 65, "🍌", "https://images.unsplash.com/photo-1571501679680-de32f1e7aad4?auto=format&fit=crop&w=300&q=80", "fruits", "shop-2"),
  P("p19", "Alphonso Mangoes", "1 kg (3-4 pcs)", 399, 450, "🥭", "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=300&q=80", "fruits", "shop-5"),
  P("p26", "Apple Royal Gala", "1 kg", 155, 180, "🍎", "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=300&q=80", "fruits", "shop-5"),
  P("p27", "Seedless Grapes", "500 g", 75, 90, "🍇", "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=300&q=80", "fruits", "shop-5"),
  // Vegetables — shop-2
  P("p6", "Fresh Tomatoes", "500 g", 35, 40, "🍅", "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=300&q=80", "vegetables", "shop-2"),
  P("p7", "Onion", "1 kg", 28, 35, "🧅", "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?auto=format&fit=crop&w=300&q=80", "vegetables", "shop-2"),
  P("p8", "Potato", "1 kg", 22, 28, "🥔", "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?auto=format&fit=crop&w=300&q=80", "vegetables", "shop-2"),
  P("p9", "Baby Spinach", "250 g", 22, 28, "🥬", "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=300&q=80", "vegetables", "shop-2"),
  P("p10", "Capsicum Mix", "500 g", 38, 48, "🫑", "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=300&q=80", "vegetables", "shop-2"),
  // Snacks — shop-1
  P("p21", "Lays Classic Salted", "Pack", 18, 20, "🍟", "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=300&q=80", "snacks", "shop-1"),
  P("p22", "Parle-G Gold", "200 g", 25, 30, "🍪", "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=300&q=80", "snacks", "shop-1"),
  P("p28", "Haldiram's Aloo Bhujia", "200 g", 60, 72, "🌾", "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=300&q=80", "snacks", "shop-1"),
  // Beverages — shop-1
  P("p23", "Coca Cola", "750 ml", 40, 45, "🥤", "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=300&q=80", "beverages", "shop-1"),
  P("p29", "Real Mixed Fruit Juice", "1 L", 85, 99, "🧃", "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=300&q=80", "beverages", "shop-1"),
  // Medicines — shop-4
  P("p16", "Crocin 500mg", "Strip of 10", 32, 35, "💊", "https://images.unsplash.com/photo-1584308666744-24d5e4a5d89f?auto=format&fit=crop&w=300&q=80", "medicines", "shop-4"),
  P("p17", "Dettol Antiseptic", "100 ml", 65, 75, "🧴", "https://images.unsplash.com/photo-1584308666744-24d5e4a5d89f?auto=format&fit=crop&w=300&q=80", "medicines", "shop-4"),
  P("p18", "Band-Aid Pack", "20 pcs", 45, 55, "🩹", "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=300&q=80", "medicines", "shop-4"),
  // Personal Care — shop-1
  P("p24", "Vim Bar", "200 g", 18, 22, "🧼", "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=300&q=80", "personal_care", "shop-1"),
  P("p25", "Surf Excel", "1 kg", 145, 165, "🧺", "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=300&q=80", "personal_care", "shop-1"),
  // Bakery — shop-3
  P("p30", "Britannia Bread", "400 g", 38, 42, "🍞", "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80", "bakery", "shop-3"),
  P("p31", "Croissant (2 pcs)", "pack", 45, 50, "🥐", "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=300&q=80", "bakery", "shop-3"),
];

export function shopById(id: string) {
  return SHOPS.find((s) => s.id === id);
}
export function productById(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}
export function productsByShop(shopId: string) {
  return PRODUCTS.filter((p) => p.shopId === shopId);
}
export function productsByCategory(categoryId: string) {
  return PRODUCTS.filter((p) => p.categoryId === categoryId);
}
