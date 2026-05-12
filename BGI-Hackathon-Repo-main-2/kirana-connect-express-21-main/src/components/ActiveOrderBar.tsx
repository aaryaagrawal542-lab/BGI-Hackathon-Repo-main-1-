import { useApp } from "@/lib/store";
import { Package, ChevronRight, Clock } from "lucide-react";
import { shopById } from "@/lib/mock-data";
import { Link, useLocation } from "@tanstack/react-router";

export function ActiveOrderBar() {
  const location = useLocation();
  const activeOrder = useApp((s) => s.orders.find(o => o.status !== 'delivered' && o.status !== 'cancelled'));
  
  if (!activeOrder) return null;
  
  // Don't show if we are already on the tracking page for this order
  if (location.pathname.includes(`/order/${activeOrder.id}`)) return null;

  const shop = shopById(activeOrder.shopId);

  return (
    <div className="fixed bottom-20 left-4 right-4 z-40 animate-in slide-in-from-bottom-4 duration-500">
      <Link
        to="/order/$orderId"
        params={{ orderId: activeOrder.id }}
        className="flex items-center gap-3 rounded-2xl bg-slate-900 p-3.5 text-white shadow-2xl shadow-slate-900/40 border border-white/10"
      >
        <div className="relative">
           <div className="h-10 w-10 rounded-xl bg-[#f97316] flex items-center justify-center">
              <Package className="h-5 w-5 text-white" />
           </div>
           <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 border-2 border-slate-900 animate-pulse" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f97316]">Active Order</div>
          <div className="text-sm font-black truncate">{shop?.name || "Local Store"}</div>
          <div className="flex items-center gap-1.5 mt-0.5">
             <Clock className="h-3 w-3 text-white/50" />
             <span className="text-[11px] font-bold text-white/70 uppercase tracking-tight">
               {activeOrder.status.replace('_', ' ')} • {activeOrder.etaMin}m away
             </span>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-white/10 px-3 py-2 text-xs font-black uppercase tracking-widest active:scale-95 transition-transform">
          Track <ChevronRight className="h-4 w-4 text-[#f97316]" />
        </div>
      </Link>
    </div>
  );
}
