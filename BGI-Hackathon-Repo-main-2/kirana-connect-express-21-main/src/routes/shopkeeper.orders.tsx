import { createFileRoute } from "@tanstack/react-router";
import { useApp } from "@/lib/store";
import { toast } from "sonner";
import { CheckCircle2, Clock, Truck, PackageCheck, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/shopkeeper/orders")({
  component: ShopOrders,
});

const FLOW = ["placed", "accepted", "packing", "out_for_delivery", "delivered"] as const;

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: any; bg: string }> = {
  placed: { label: "New Order", color: "text-blue-600", icon: AlertCircle, bg: "bg-blue-50" },
  accepted: { label: "Accepted", color: "text-orange-600", icon: CheckCircle2, bg: "bg-orange-50" },
  packing: { label: "Packing", color: "text-indigo-600", icon: Clock, bg: "bg-indigo-50" },
  out_for_delivery: { label: "Out for Delivery", color: "text-purple-600", icon: Truck, bg: "bg-purple-50" },
  delivered: { label: "Completed", color: "text-emerald-600", icon: PackageCheck, bg: "bg-emerald-50" },
  cancelled: { label: "Cancelled", color: "text-red-600", icon: AlertCircle, bg: "bg-red-50" },
};

function ShopOrders() {
  const orders = useApp((s) => s.orders).filter((o) => o.shopId === "shop-1").reverse();
  const advance = useApp((s) => s.advanceOrder);

  if (orders.length === 0)
    return (
      <div className="px-8 pt-20 text-center flex flex-col items-center">
        <div className="text-6xl mb-4">📜</div>
        <h3 className="text-lg font-black text-foreground">No orders history</h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-[200px]">
          Place a test order from the customer app to manage it here.
        </p>
      </div>
    );

  return (
    <div className="space-y-4 px-4 pt-6 pb-10">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-black text-foreground">Order Management</h2>
        <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest bg-secondary px-2 py-0.5 rounded-md">Live</span>
      </div>

      {orders.map((o) => {
        const idx = FLOW.indexOf(o.status as (typeof FLOW)[number]);
        const next = FLOW[idx + 1];
        const config = STATUS_CONFIG[o.status] || STATUS_CONFIG.placed;
        const StatusIcon = config.icon;

        return (
          <div key={o.id} className="rounded-3xl border border-border/40 bg-white p-4 shadow-sm relative overflow-hidden">
             {/* Status Badge Top Right */}
             <div className={`absolute top-0 right-0 px-3 py-1.5 rounded-bl-2xl text-[10px] font-black uppercase tracking-wider flex items-center gap-1 ${config.bg} ${config.color}`}>
                <StatusIcon className="h-3 w-3" /> {config.label}
             </div>

            <div className="mb-4">
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-[0.15em] mb-1">Order ID: {o.id.slice(-8)}</div>
              <div className="text-xl font-black text-foreground">₹{o.subtotal}</div>
              <div className="mt-1 text-[11px] font-semibold text-muted-foreground flex items-center gap-2">
                <span>{o.paymentMode}</span>
                <span>•</span>
                <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>

            <div className="space-y-2 mb-5">
               <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                  <div className="h-px flex-1 bg-border/40" /> Items Summary <div className="h-px flex-1 bg-border/40" />
               </div>
               <div className="grid grid-cols-1 gap-1">
                  {o.items.map((it) => (
                    <div key={it.productId} className="flex items-center justify-between bg-secondary/30 rounded-xl px-3 py-2 text-xs">
                      <span className="font-bold flex items-center gap-2 truncate">
                        <span className="text-base leading-none">{it.emoji}</span> 
                        <span className="truncate">{it.name}</span>
                      </span>
                      <span className="text-[#f97316] font-black">×{it.qty}</span>
                    </div>
                  ))}
               </div>
            </div>

            {next && o.status !== "delivered" && o.status !== "cancelled" && (
              <button
                onClick={() => {
                  advance(o.id, next);
                  toast.success(`Order moved to ${next.replace(/_/g, " ")}`);
                }}
                className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#f97316] py-3.5 text-sm font-black text-white shadow-sm active:scale-[0.98] transition-transform"
              >
                Move to {next.replace(/_/g, " ").toUpperCase()} →
              </button>
            )}
            
            {o.status === "delivered" && (
              <div className="w-full flex items-center justify-center gap-2 rounded-2xl bg-emerald-50 py-3.5 text-xs font-bold text-emerald-600 border border-emerald-100">
                <PackageCheck className="h-4 w-4" /> Order Successfully Delivered
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
