import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { TopBar } from "@/components/TopBar";
import { useApp, cartTotals } from "@/lib/store";
import { Plus, Minus, Trash2, Tag, Coins, ChevronRight, ShoppingBag, Info, ShieldCheck, ArrowRight } from "lucide-react";
import { SHOPS, PRODUCTS } from "@/lib/mock-data";
import { useEffect } from "react";

export const Route = createFileRoute("/cart")({
  component: CartPage,
});

function CartPage() {
  const cart = useApp((s) => s.cart);
  const setQty = useApp((s) => s.setQty);
  const removeFromCart = useApp((s) => s.removeFromCart);
  const addToCart = useApp((s) => s.addToCart);
  const coins = useApp((s) => s.coins);
  const navigate = useNavigate();
  
  // As requested: "after click on the card add some dami data in it"
  // If cart is empty, we'll suggest adding some dummy items
  const handleAddDummy = () => {
    // Add some popular items from Sharma Store (shop-1)
    const itemsToAdd = PRODUCTS.filter(p => p.shopId === 'shop-1').slice(0, 3);
    itemsToAdd.forEach(p => addToCart(p.id));
  };

  const t = cartTotals(cart);
  const shop = t.shop ?? SHOPS[0];

  if (cart.length === 0) {
    return (
      <div className="bg-[#fcfaf8] min-h-screen">
        <TopBar />
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-8 text-center">
          <div className="h-24 w-24 rounded-full bg-[#fff7f0] flex items-center justify-center mb-4">
            <ShoppingBag className="h-10 w-10 text-[#f97316]/60" />
          </div>
          <h2 className="text-xl font-bold text-foreground">Your cart is empty</h2>
          <p className="mt-2 text-sm text-muted-foreground">Add fresh items from your nearest kirana shop</p>
          
          <div className="mt-8 flex flex-col gap-3 w-full max-w-[240px]">
            <Link
              to="/shops"
              className="rounded-xl bg-[#f97316] py-4 text-sm font-black text-white shadow-lg shadow-[#f97316]/20 active:scale-95 transition-transform"
            >
              Browse Shops
            </Link>
            <button
              onClick={handleAddDummy}
              className="rounded-xl border-2 border-dashed border-[#f97316]/40 py-4 text-sm font-black text-[#f97316] bg-[#f97316]/5 active:scale-95 transition-transform"
            >
              Quick Add Dummy Items
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fcfaf8] min-h-screen pb-36">
      <TopBar />

      <div className="px-4 pt-4">
        <h1 className="text-2xl font-black text-foreground">My Cart</h1>
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">{t.itemCount} items from your local store</p>
      </div>

      {/* Shop info */}
      <div className="mx-4 mt-5 rounded-[2rem] bg-white border border-border/50 shadow-sm p-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl overflow-hidden shrink-0 border border-border/30 shadow-inner">
            <img
              src={shop.image ?? "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=80&q=80"}
              alt={shop.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
               <div className="font-black text-foreground text-base truncate">{shop.name}</div>
               <ShieldCheck className="h-4 w-4 text-[#10b981]" />
            </div>
            <div className="text-[11px] font-bold text-muted-foreground mt-0.5 uppercase tracking-tighter">
              Delivering in <span className="text-[#10b981] font-black">{shop.etaMin} min</span>
            </div>
          </div>
          <Link
            to="/shop/$shopId"
            params={{ shopId: shop.id }}
            className="text-xs font-black text-[#f97316] shrink-0 bg-[#f97316]/5 px-3 py-1.5 rounded-lg active:scale-95 transition-transform"
          >
            + ADD MORE
          </Link>
        </div>
      </div>

      {/* Cart items */}
      <div className="mx-4 mt-3 rounded-[2rem] bg-white border border-border/50 shadow-sm overflow-hidden">
        <div className="divide-y divide-border/40">
          {t.items.map(({ product, qty }) => (
            <div key={product.id} className="flex items-center gap-4 p-4">
              <div className="h-16 w-16 shrink-0 rounded-2xl overflow-hidden bg-secondary/50 border border-border/30">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain mix-blend-multiply p-2"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="line-clamp-1 text-sm font-bold text-foreground">{product.name}</div>
                <div className="text-[10px] font-bold text-muted-foreground mt-0.5 uppercase tracking-wider">{product.unit}</div>
                <div className="mt-2 text-base font-black text-foreground leading-none">₹{product.price * qty}</div>
              </div>
              <div className="flex flex-col items-end gap-3">
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="text-muted-foreground/40 hover:text-red-400 transition-colors p-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-1.5 rounded-xl bg-[#f97316] text-white p-0.5 shadow-md shadow-[#f97316]/20">
                  <button onClick={() => setQty(product.id, qty - 1)} className="grid h-7 w-7 place-items-center active:scale-90 transition-transform">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-5 text-center text-sm font-black">{qty}</span>
                  <button onClick={() => setQty(product.id, qty + 1)} className="grid h-7 w-7 place-items-center active:scale-90 transition-transform">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Coupon + Coins */}
      <div className="mx-4 mt-3 space-y-2">
        <button className="flex w-full items-center justify-between rounded-2xl bg-white border border-dashed border-[#f97316]/60 p-4 active:scale-[0.98] transition-transform">
          <div className="flex items-center gap-3 text-sm font-bold text-[#f97316]">
            <Tag className="h-4 w-4" /> Apply coupon code
          </div>
          <div className="flex items-center gap-1 text-[11px] font-black text-[#f97316] uppercase tracking-widest bg-[#f97316]/5 px-2 py-1 rounded-md">
            3 OFFERS <ChevronRight className="h-3 w-3" />
          </div>
        </button>
        <div className="flex items-center justify-between rounded-2xl bg-white border border-border/50 p-4 shadow-sm">
          <div className="flex items-center gap-3 text-sm font-bold text-foreground">
            <Coins className="h-5 w-5 text-amber-500" />
            Use {Math.min(coins, 100)} coins
          </div>
          <span className="text-sm font-black text-emerald-600">Save ₹{Math.min(coins, 100)}</span>
        </div>
      </div>

      {/* Bill details */}
      <div className="mx-4 mt-3 rounded-[2rem] bg-white border border-border/50 shadow-sm p-5">
        <div className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-4">
          Bill Summary
        </div>
        <div className="space-y-2.5">
           <BillRow label="Item Total" value={`₹${t.subtotal}`} />
           <BillRow label="Delivery Fee" value={t.deliveryFee === 0 ? "FREE" : `₹${t.deliveryFee}`} />
           <BillRow label="Platform Fee" value={`₹${t.platformFee}`} info="Help us run the app smoothly" />
           {t.savings > 0 && <BillRow label="Promotional Savings" value={`−₹${t.savings}`} accent="success" />}
        </div>
        <div className="mt-5 border-t border-border/40 pt-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-base font-black text-foreground">Amount to Pay</span>
            <span className="text-2xl font-black text-foreground leading-none">₹{t.total}</span>
          </div>
          
          <button
            onClick={() => navigate({ to: "/checkout" })}
            className="w-full flex items-center justify-between rounded-2xl bg-[#f97316] px-6 py-4 font-black text-white shadow-xl shadow-[#f97316]/20 active:scale-[0.98] transition-transform"
          >
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">Process the Order</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Sticky checkout footer */}
      <div className="fixed inset-x-0 bottom-0 z-30 bg-white/80 backdrop-blur-md border-t border-border/50 p-4 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] safe-bottom">
        <div className="mx-auto max-w-md">
          <button
            onClick={() => navigate({ to: "/checkout" })}
            className="flex w-full items-center justify-between rounded-2xl bg-[#f97316] px-6 py-4 font-black text-white shadow-xl shadow-[#f97316]/30 active:scale-[0.98] transition-transform"
          >
            <div className="flex flex-col items-start">
               <span className="text-base leading-none">₹{t.total}</span>
               <span className="text-[10px] uppercase tracking-widest opacity-80 mt-0.5">{t.itemCount} Items</span>
            </div>
            <div className="flex items-center gap-1 text-sm uppercase tracking-[0.1em]">
               Proceed to pay <ChevronRight className="h-4 w-4" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

function BillRow({ label, value, accent, info }: { label: string; value: string; accent?: "success"; info?: string }) {
  return (
    <div className="flex flex-col gap-0.5">
       <div className="flex items-center justify-between py-0.5 text-[13px]">
         <div className="flex items-center gap-1.5 text-muted-foreground font-bold">
            {label}
            {info && <Info className="h-3 w-3 opacity-40" />}
         </div>
         <span className={accent === "success" ? "font-black text-emerald-600" : "font-black text-foreground"}>{value}</span>
       </div>
    </div>
  );
}
