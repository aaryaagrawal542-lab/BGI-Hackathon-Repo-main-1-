import { createFileRoute } from "@tanstack/react-router";
import { StatGrid, SectionHeading } from "@/components/PanelShell";
import { Landmark, ArrowUpRight, TrendingUp, Calendar, Zap } from "lucide-react";

export const Route = createFileRoute("/rider/earnings")({
  component: RiderEarnings,
});

function RiderEarnings() {
  return (
    <div className="space-y-6 px-4 pt-6 pb-20">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-black text-foreground">Income Dashboard</h2>
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
           <TrendingUp className="h-3 w-3" /> +8% from last month
        </div>
      </div>

      <StatGrid
        items={[
          { label: "Today's", value: "₹820", sub: "12 trips", tint: "#f97316" },
          { label: "This Week", value: "₹4,560", sub: "62 trips" },
          { label: "This Month", value: "₹18,940", sub: "248 trips" },
          { label: "Wallet Balance", value: "₹820", sub: "Ready to pay", tint: "#059669" },
        ]}
      />

      <div className="rounded-3xl border border-border/40 bg-white p-5 shadow-sm active:scale-[0.98] transition-transform">
        <div className="flex items-center gap-4">
           <div className="h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center">
              <Landmark className="h-6 w-6 text-blue-600" />
           </div>
           <div className="flex-1">
              <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-0.5">Primary Payout Method</div>
              <div className="text-sm font-black text-foreground leading-tight">SBI Savings Account</div>
              <div className="text-[11px] font-medium text-muted-foreground flex items-center gap-1 mt-0.5">
                •••• 2233 • <span className="text-[#059669] font-bold uppercase tracking-tighter">Verified</span>
              </div>
           </div>
           <ArrowUpRight className="h-5 w-5 text-muted-foreground/30" />
        </div>
        <div className="mt-4 pt-4 border-t border-border/40 text-[11px] font-medium text-muted-foreground flex items-center gap-2">
           <Zap className="h-3.5 w-3.5 text-[#f97316] fill-current" /> Auto-credits daily at 11:00 PM
        </div>
      </div>

      <div>
        <SectionHeading title="Recent Settlements" />
        <div className="space-y-3">
          {[
            { date: "10 May 2026", amount: "₹740", status: "Success" },
            { date: "09 May 2026", amount: "₹910", status: "Success" },
            { date: "08 May 2026", amount: "₹820", status: "Success" },
          ].map((s, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white border border-border/40 shadow-sm active:scale-[0.99]">
               <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-secondary flex items-center justify-center">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-foreground">{s.date}</div>
                    <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{s.status}</div>
                  </div>
               </div>
               <div className="text-sm font-black text-foreground">{s.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
