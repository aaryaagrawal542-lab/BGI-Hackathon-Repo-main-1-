import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { TopBar } from "@/components/TopBar";
import { EmptyState } from "@/components/PageHeader";
import { useApp } from "@/lib/store";
import { shopById } from "@/lib/mock-data";
import { Coins, RotateCcw, ChevronRight, PackageCheck, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/orders")({
  component: OrdersPage,
});

const STATUS_LABEL: Record<string, { label: string; color: string; bg: string }> = {
  placed: { label: "Order Placed", color: "text-orange-600", bg: "bg-orange-50" },
  accepted: { label: "Accepted", color: "text-amber-600", bg: "bg-amber-50" },
  packing: { label: "Packing", color: "text-amber-600", bg: "bg-amber-50" },
  out_for_delivery: { label: "Out for Delivery", color: "text-emerald-600", bg: "bg-emerald-50" },
  delivered: { label: "Delivered", color: "text-emerald-600", bg: "bg-emerald-50" },
  cancelled: { label: "Cancelled", color: "text-red-600", bg: "bg-red-50" },
};

const DEMO_ORDERS = [
  {
    id: "ORD-78291",
    shopId: "shop-1",
    status: "delivered",
    itemCount: 3,
    total: 218,
    paymentMode: "UPI",
    coinsEarned: 22,
    date: "7 May, 12:00 am",
    image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=80&q=80",
  }
];

function OrdersPage() {
  const orders = useApp((s) => s.orders);
  const repeatOrder = useApp((s) => s.repeatOrder);
  const navigate = useNavigate();

  const displayOrders = orders.length > 0
    ? orders.map((o) => {
        const shop = shopById(o.shopId);
        return {
          id: o.id,
          shopId: o.shopId,
          status: o.status,
          itemCount: o.items.length,
          total: o.total,
          paymentMode: o.paymentMode,
          coinsEarned: Math.round(o.total * 0.02),
          date: new Date(o.placedAt).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }),
          image: shop?.image ?? "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=80&q=80",
          shopName: shop?.name ?? "Shop",
        };
      })
    : DEMO_ORDERS.map((o) => ({
        ...o,
        shopName: shopById(o.shopId)?.name ?? "Shop",
      }));

  const handleRepeat = (id: string) => {
    repeatOrder(id);
    toast.success("Items added to cart! Redirecting...");
    setTimeout(() => navigate({ to: "/cart" }), 800);
  };

  return (
    <div className="bg-[#fcfaf8] min-h-screen pb-24">
      <TopBar />
      <div className="px-4 pt-4">
        <div className="flex items-center gap-2 mb-6">
           <div className="h-10 w-10 rounded-2xl bg-[#f97316]/10 flex items-center justify-center">
              <PackageCheck className="h-6 w-6 text-[#f97316]" />
           </div>
           <h1 className="text-2xl font-black text-foreground">My Orders</h1>
        </div>

        {displayOrders.length === 0 ? (
          <EmptyState
            emoji="📦"
            title="No orders yet"
            subtitle="Your orders from local shops will appear here"
            actionLabel="Start shopping"
            actionTo="/"
          />
        ) : (
          <div className="flex flex-col gap-4 pb-6">
            {displayOrders.map((o) => {
              const st = STATUS_LABEL[o.status] ?? { label: o.status, color: "text-foreground", bg: "bg-secondary" };
              const isReal = orders.some((r) => r.id === o.id);
              
              return (
                <div
                  key={o.id}
                  className="rounded-[2rem] bg-white border border-border/50 shadow-sm overflow-hidden"
                >
                  <Link
                    to={isReal ? "/order/$orderId" : "/orders"}
                    params={isReal ? { orderId: o.id } : undefined}
                    className="block p-5 active:bg-secondary/10 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-black text-foreground tracking-tight">{o.id}</div>
                        <div className="text-[11px] font-bold text-muted-foreground mt-0.5 uppercase tracking-wider">{o.date}</div>
                      </div>
                      <span className={`rounded-lg ${st.bg} px-2 py-1 text-[11px] font-black uppercase tracking-tighter ${st.color}`}>
                        {st.label}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-4">
                      <div className="h-14 w-14 shrink-0 rounded-2xl overflow-hidden border border-border/30 shadow-inner">
                        <img src={o.image} alt={o.shopName} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[15px] font-black text-foreground truncate">{o.shopName}</div>
                        <div className="text-[11px] font-bold text-muted-foreground mt-0.5 uppercase">{o.itemCount} items • ₹{o.total}</div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground/30" />
                    </div>
                  </Link>

                  {/* Quick Actions Row */}
                  <div className="flex items-center gap-2 p-3 bg-secondary/10 border-t border-border/40">
                    {o.status !== 'delivered' && o.status !== 'cancelled' ? (
                      <Link
                        to="/order/$orderId"
                        params={{ orderId: o.id }}
                        className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#f97316] py-2.5 text-xs font-black text-white active:scale-95 transition-transform shadow-md shadow-[#f97316]/20"
                      >
                        TRACK ORDER
                      </Link>
                    ) : (
                      <button 
                        onClick={() => handleRepeat(o.id)}
                        className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-white border border-border/60 py-2.5 text-xs font-black text-foreground active:scale-95 transition-transform shadow-sm"
                      >
                        <RotateCcw className="h-3.5 w-3.5" /> REPEAT ORDER
                      </button>
                    )}
                    {(o.status === 'delivered' || o.status === 'cancelled') && (
                       <button 
                        onClick={() => toast.success("Help request sent for " + o.id)}
                        className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-white border border-border/60 py-2.5 text-xs font-black text-foreground active:scale-95 transition-transform shadow-sm"
                       >
                         <AlertCircle className="h-3.5 w-3.5" /> GET HELP
                       </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
