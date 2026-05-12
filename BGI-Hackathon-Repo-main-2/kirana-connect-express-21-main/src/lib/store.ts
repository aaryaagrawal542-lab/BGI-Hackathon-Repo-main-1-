// Global app state: user session, cart, addresses, orders, wallet/coins.
// Persisted to localStorage.
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PRODUCTS, SHOPS, type Product } from "./mock-data";

export type CartItem = { productId: string; qty: number };

export type Address = {
  id: string;
  label: string; // Home / Office
  line: string;
  city: string;
  pincode: string;
  isDefault?: boolean;
};

export type OrderStatus =
  | "placed"
  | "accepted"
  | "packing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type Order = {
  id: string;
  shopId: string;
  items: { productId: string; qty: number; price: number; name: string; emoji: string }[];
  subtotal: number;
  deliveryFee: number;
  platformFee: number;
  coinsUsed: number;
  total: number;
  status: OrderStatus;
  placedAt: number;
  etaMin: number;
  address: Address;
  paymentMode: "COD" | "UPI" | "Card" | "Wallet";
  riderName?: string;
};

type AppState = {
  user: { name: string; phone: string } | null;
  setUser: (u: AppState["user"]) => void;

  location: { label: string; line: string } | null;
  setLocation: (l: AppState["location"]) => void;

  addresses: Address[];
  addAddress: (a: Address) => void;
  setDefaultAddress: (id: string) => void;

  cart: CartItem[];
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clearCart: () => void;

  coins: number;
  walletBalance: number;
  addCoins: (n: number) => void;

  orders: Order[];
  advanceOrder: (id: string, status: OrderStatus) => void;
  cancelOrder: (id: string) => void;
  repeatOrder: (id: string) => void;
};

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      user: { name: "Aarav", phone: "+91 98765 43210" },
      setUser: (user) => set({ user }),

      location: { label: "Home", line: "Green Park Colony, Sector 4" },
      setLocation: (location) => set({ location }),

      addresses: [
        {
          id: "addr-home",
          label: "Home",
          line: "B-204, Lotus Apartments, Green Park",
          city: "New Delhi",
          pincode: "110016",
          isDefault: true,
        },
      ],
      addAddress: (a) => set({ addresses: [...get().addresses, a] }),
      setDefaultAddress: (id) =>
        set({
          addresses: get().addresses.map((a) => ({ ...a, isDefault: a.id === id })),
        }),

      cart: [],
      addToCart: (productId) => {
        const ex = get().cart.find((c) => c.productId === productId);
        if (ex) set({ cart: get().cart.map((c) => (c.productId === productId ? { ...c, qty: c.qty + 1 } : c)) });
        else set({ cart: [...get().cart, { productId, qty: 1 }] });
      },
      removeFromCart: (productId) =>
        set({ cart: get().cart.filter((c) => c.productId !== productId) }),
      setQty: (productId, qty) => {
        if (qty <= 0) return get().removeFromCart(productId);
        set({ cart: get().cart.map((c) => (c.productId === productId ? { ...c, qty } : c)) });
      },
      clearCart: () => set({ cart: [] }),

      coins: 240,
      walletBalance: 150,
      addCoins: (n) => set({ coins: get().coins + n }),

      orders: [],
      placeOrder: (o) => {
        const order: Order = {
          ...o,
          id: "ORD" + Math.floor(100000 + Math.random() * 900000),
          placedAt: Date.now(),
          status: "placed",
        };
        set({ orders: [order, ...get().orders] });
        return order;
      },
      advanceOrder: (id, status) =>
        set({ orders: get().orders.map((o) => (o.id === id ? { ...o, status } : o)) }),
      cancelOrder: (id) =>
        set({ orders: get().orders.map((o) => (o.id === id ? { ...o, status: "cancelled" } : o)) }),
      repeatOrder: (id) => {
        const order = get().orders.find((o) => o.id === id);
        if (!order) return;
        const newCart = order.items.map((it) => ({ productId: it.productId, qty: it.qty }));
        set({ cart: newCart });
      },
    }),
    { name: "kirana-express-v1" },
  ),
);

// Helpers
export function cartProducts(cart: CartItem[]): { product: Product; qty: number }[] {
  return cart
    .map((c) => {
      const product = PRODUCTS.find((p) => p.id === c.productId);
      return product ? { product, qty: c.qty } : null;
    })
    .filter(Boolean) as { product: Product; qty: number }[];
}

export function cartShopId(cart: CartItem[]): string | null {
  const items = cartProducts(cart);
  return items[0]?.product.shopId ?? null;
}

export function cartTotals(cart: CartItem[], coinsUsed = 0) {
  const items = cartProducts(cart);
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const mrpTotal = items.reduce((s, i) => s + i.product.mrp * i.qty, 0);
  const savings = mrpTotal - subtotal;
  const shopId = cartShopId(cart);
  const shop = SHOPS.find((s) => s.id === shopId);
  const deliveryFee = subtotal === 0 ? 0 : subtotal >= 199 ? 0 : Math.max(15, Math.round((shop?.distanceKm ?? 0.5) * 20));
  const platformFee = subtotal === 0 ? 0 : 6;
  const total = Math.max(0, subtotal + deliveryFee + platformFee - coinsUsed);
  const itemCount = items.reduce((s, i) => s + i.qty, 0);
  return { items, subtotal, mrpTotal, savings, deliveryFee, platformFee, total, itemCount, shop };
}
