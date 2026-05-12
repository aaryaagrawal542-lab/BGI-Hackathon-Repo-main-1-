import { createFileRoute } from "@tanstack/react-router";
import { useApp } from "@/lib/store";
import { StatGrid } from "@/components/PanelShell";
import { ArrowUpRight, Landmark, Zap, ChevronRight, TrendingUp } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/shopkeeper/earnings")({
  component: Earnings,
});

function Earnings() {
  const orders = useApp((s) => s.orders).filter((o) => o.shopId === "shop-1");
  const gross = orders.reduce((s, o) => s + o.subtotal, 0) + 1570;
  const commission = Math.round(gross * 0.07);
  const net = gross - commission;

  return (
    <div className="space-y-6 px-4 pt-6 pb-20">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-black text-foreground">Revenue Summary</h2>
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
           <TrendingUp className="h-3 w-3" /> +14% vs last week
        </div>
      </div>

      <StatGrid
        items={[
          { label: "Gross Sales", value: `₹${gross}`, sub: `${orders.length + 2} orders`, tint: "#0f172a" },
          { label: "NearCart Fee (7%)", value: `−₹${commission}`, sub: "Auto-deducted" },
          { label: "Net Payout", value: `₹${net}`, tint: "#059669", sub: "Cleared to Bank" },
          { label: "Sub Plan", value: "Standard", sub: "Free tier active" },
        ]}
      />

      {/* Payout Details */}
      <div 
        onClick={() => toast.success("Settlement for ₹" + net + " initiated to HDFC Bank")}
        className="rounded-3xl border border-border/40 bg-white p-5 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
      >
        <div className="flex items-center gap-4">
           <div className="h-12 w-12 rounded-2xl bg-indigo-50 flex items-center justify-center">
              <Landmark className="h-6 w-6 text-indigo-600" />
           </div>
           <div className="flex-1">
              <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-0.5">Next Settlement</div>
              <div className="text-lg font-black text-foreground">₹{net}</div>
              <div className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                Tomorrow • <span className="text-foreground font-bold">HDFC Bank ••••4521</span>
              </div>
           </div>
           <ArrowUpRight className="h-5 w-5 text-muted-foreground/30" />
        </div>
      </div>

      {/* Upgrade Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 shadow-lg shadow-slate-200 text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
             <div className="bg-[#f97316] text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">NEW</div>
             <span className="text-sm font-black text-white">NearCart Business Pro</span>
          </div>
          <p className="text-xs font-medium text-white/70 leading-relaxed max-w-[200px]">
            Lower your commission to <span className="text-white font-bold text-sm">5%</span> and get priority order routing in your colony.
          </p>
          <button 
            onClick={() => toast.success("Upgrade requested! Our account manager will contact you.")}
            className="mt-5 flex items-center gap-2 rounded-2xl bg-[#f97316] px-5 py-3 text-sm font-black text-white shadow-xl shadow-[#f97316]/20 active:scale-95 transition-transform"
          >
            <Zap className="h-4 w-4 fill-current" /> Upgrade for ₹499/mo
          </button>
        </div>
        <Zap className="absolute -right-6 -bottom-6 h-32 w-32 text-white/5 rotate-12" />
      </div>

      {/* History Link */}
      <button 
        onClick={() => toast.info("Full history coming in next update")}
        className="w-full flex items-center justify-between p-4 rounded-2xl border border-border/40 bg-white shadow-sm active:scale-[0.98]"
      >
         <span className="text-sm font-bold text-foreground">Transaction History</span>
         <ChevronRight className="h-5 w-5 text-muted-foreground/40" />
      </button>
    </div>
  );
}
