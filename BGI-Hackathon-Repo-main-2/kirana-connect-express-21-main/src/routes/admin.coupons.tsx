import { createFileRoute } from "@tanstack/react-router";
import { Plus, Tag, TrendingUp, Scissors, Clock, Trash2, Edit2 } from "lucide-react";

export const Route = createFileRoute("/admin/coupons")({
  component: AdminCoupons,
});

function AdminCoupons() {
  const coupons = [
    { code: "NEAR50", desc: "50% off first order up to ₹100", uses: 482, status: "active", type: "First Order" },
    { code: "FRESH20", desc: "20% off on fruits & veggies", uses: 1289, status: "active", type: "Category" },
    { code: "FREEHIP", desc: "Free delivery on orders above ₹149", uses: 921, status: "active", type: "Delivery" },
    { code: "WEEKEND", desc: "Flat ₹50 off on weekend orders", uses: 0, status: "scheduled", type: "Flash Sale" },
  ];

  return (
    <div className="space-y-6 px-4 pt-6 pb-20">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-black text-foreground">Marketing Offers</h2>
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#f97316] bg-[#f97316]/10 px-2 py-0.5 rounded-md">
           <TrendingUp className="h-3 w-3" /> ROI: 4.2x
        </div>
      </div>

      <button className="mb-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#f97316]/30 bg-[#f97316]/5 py-4 text-sm font-black text-[#f97316] active:scale-[0.98] transition-transform">
        <Plus className="h-4 w-4" /> Create New Campaign
      </button>

      <div className="space-y-3">
        {coupons.map((c) => (
          <div key={c.code} className="rounded-3xl border border-border/40 bg-white p-4 shadow-sm relative overflow-hidden active:scale-[0.99] transition-transform">
             {/* Scissors cut-out effect for a coupon look */}
             <div className="absolute left-[-8px] top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#fcfaf8] border-r border-border/20" />
             <div className="absolute right-[-8px] top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#fcfaf8] border-l border-border/20" />

            <div className="flex items-center gap-4 mb-3">
              <div className="h-12 w-12 shrink-0 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white shadow-md shadow-orange-100">
                <Tag className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                   <h3 className="text-base font-black text-foreground tracking-tight">{c.code}</h3>
                   <div className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                     c.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                   }`}>
                     {c.status}
                   </div>
                </div>
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">{c.type}</div>
              </div>
            </div>

            <p className="text-xs font-semibold text-foreground leading-tight px-1 mb-4">{c.desc}</p>

            <div className="flex items-center justify-between border-t border-dashed border-border/60 pt-4 px-1">
               <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none">Redemptions</span>
                  <span className="text-sm font-black text-foreground mt-0.5">{c.uses.toLocaleString()}</span>
               </div>
               <div className="flex items-center gap-2">
                  <button className="grid h-8 w-8 place-items-center rounded-lg bg-secondary/50 text-muted-foreground active:scale-90 transition-transform">
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                  <button className="grid h-8 w-8 place-items-center rounded-lg bg-red-50 text-red-400 active:scale-90 transition-transform">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
               </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Campaign Tip */}
      <div className="rounded-3xl bg-indigo-50 border border-indigo-100 p-5 flex gap-4">
         <div className="h-10 w-10 shrink-0 rounded-xl bg-white shadow-sm flex items-center justify-center">
            <Clock className="h-5 w-5 text-indigo-600" />
         </div>
         <div>
            <h4 className="text-sm font-extrabold text-indigo-950">Tip: Seasonal Sale</h4>
            <p className="text-[11px] font-medium text-indigo-800/70 mt-1">Schedule a "Monsoon Offer" now to boost sales by 15% during rainy days.</p>
         </div>
      </div>
    </div>
  );
}
