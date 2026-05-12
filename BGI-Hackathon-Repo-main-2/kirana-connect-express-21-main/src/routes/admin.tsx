import { createFileRoute, Outlet, useLocation, Link } from "@tanstack/react-router";
import { PanelShell, StatGrid, SectionHeading } from "@/components/PanelShell";
import {
  LayoutDashboard,
  Store,
  Bike,
  Tag,
  ShieldCheck,
  AlertTriangle,
  TrendingUp,
  Settings,
  ArrowUpRight,
  Plus,
  IndianRupee,
  Users,
  Wallet,
  Bell
} from "lucide-react";
import { useApp } from "@/lib/store";
import { SHOPS } from "@/lib/mock-data";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

const TABS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/shops", label: "Shops", icon: Store },
  { to: "/admin/riders", label: "Riders", icon: Bike },
  { to: "/admin/coupons", label: "Offers", icon: Tag },
];

import { useAuth } from "@/lib/auth-store";

function AdminLayout() {
  const location = useLocation();
  const { toggleNotification } = useAuth();
  const isRoot = location.pathname === "/admin";
  return (
    <PanelShell
      title="NearCart Admin"
      subtitle="Super Console • Gurgaon Hub"
      accent="bg-gradient-to-br from-slate-900 to-slate-800"
      tabs={TABS}
      topRight={
        <div className="flex items-center gap-2">
           <button 
            onClick={() => toggleNotification()}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/10 active:scale-90 transition-transform"
          >
            <Bell className="h-5 w-5 text-white/70" />
          </button>
          <div 
            onClick={() => toast.success("All systems operational")}
            className="grid h-9 w-9 place-items-center rounded-full bg-[#f97316] shadow-lg shadow-[#f97316]/30 cursor-pointer active:scale-90 transition-transform"
          >
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
        </div>
      }
    >
      {isRoot ? <AdminOverview /> : <Outlet />}
    </PanelShell>
  );
}

function AdminOverview() {
  const orders = useApp((s) => s.orders);
  const gmv = orders.reduce((s, o) => s + o.total, 0);
  const commission = Math.round(orders.reduce((s, o) => s + o.subtotal * 0.07, 0));
  const platformFees = orders.reduce((s, o) => s + o.platformFee, 0);
  const revenue = commission + platformFees;
  const [showEarnings, setShowEarnings] = useState(false);

  return (
    <div className="space-y-6 pt-6 pb-20">
      {/* Top Quick Actions */}
      <div className="px-4 grid grid-cols-2 gap-3">
         <button 
          onClick={() => toast.success("Shop onboarding form opened")}
          className="flex items-center justify-center gap-2 rounded-2xl bg-[#f97316] py-3 text-sm font-black text-white shadow-lg shadow-[#f97316]/20 active:scale-95 transition-transform"
         >
            <Plus className="h-4 w-4" /> Add New Shop
         </button>
         <button 
          onClick={() => toast.success("Rider recruitment form opened")}
          className="flex items-center justify-center gap-2 rounded-2xl bg-slate-800 py-3 text-sm font-black text-white shadow-lg shadow-slate-900/20 active:scale-95 transition-transform"
         >
            <Plus className="h-4 w-4" /> Hire Rider
         </button>
      </div>

      <div className="px-4">
        <StatGrid
          items={[
            { label: "Total GMV", value: `₹${gmv}`, sub: `${orders.length} orders`, tint: "#0f172a" },
            { label: "Total Revenue", value: `₹${revenue}`, sub: "Incl. Platform fee", tint: "#f97316" },
            { label: "Live Shops", value: String(SHOPS.filter((s) => s.isOpen).length), sub: "3 onboarding" },
            { label: "Active Riders", value: "8", sub: "2 idle" },
          ]}
        />
      </div>

      {/* Earning Analysis Section */}
      <div className="px-4">
         <div className="rounded-[2.5rem] bg-white border border-border/40 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
               <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-xl bg-[#f97316]/10 flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-[#f97316]" />
                  </div>
                  <h3 className="text-sm font-black text-foreground uppercase tracking-widest">Earning Analysis</h3>
               </div>
               <button 
                  onClick={() => setShowEarnings(!showEarnings)}
                  className="text-[10px] font-black text-[#f97316] uppercase tracking-tighter bg-[#f97316]/5 px-2 py-1 rounded-lg"
               >
                  {showEarnings ? "Hide Details" : "View Breakup"}
               </button>
            </div>

            <div className="space-y-4">
               <EarningRow 
                  icon={<Store className="h-4 w-4" />} 
                  label="Shop Commissions (7%)" 
                  value={commission} 
                  sub="From 12 partners"
                  percent={Math.round((commission / revenue) * 100) || 0}
                  color="bg-emerald-500"
               />
               <EarningRow 
                  icon={<Users className="h-4 w-4" />} 
                  label="Platform Fees (Customer)" 
                  value={platformFees} 
                  sub="₹6 per order"
                  percent={Math.round((platformFees / revenue) * 100) || 0}
                  color="bg-orange-500"
               />
               <EarningRow 
                  icon={<Bike className="h-4 w-4" />} 
                  label="Rider Subscription" 
                  value={1200} 
                  sub="Weekly rentals"
                  percent={15}
                  color="bg-indigo-500"
               />
            </div>
            
            {showEarnings && (
               <div className="mt-6 pt-6 border-t border-dashed border-border/40 animate-in fade-in slide-in-from-top-2">
                  <div className="grid grid-cols-3 gap-2">
                     <div className="text-center">
                        <div className="text-[9px] font-bold text-muted-foreground uppercase">Retention</div>
                        <div className="text-sm font-black text-foreground">92%</div>
                     </div>
                     <div className="text-center border-x border-border/40">
                        <div className="text-[9px] font-bold text-muted-foreground uppercase">AOV</div>
                        <div className="text-sm font-black text-foreground">₹412</div>
                     </div>
                     <div className="text-center">
                        <div className="text-[9px] font-bold text-muted-foreground uppercase">CAC</div>
                        <div className="text-sm font-black text-foreground">₹48</div>
                     </div>
                  </div>
               </div>
            )}
         </div>
      </div>

      <div>
        <SectionHeading
          title="Operational Alerts"
          action={
            <button 
              onClick={() => toast.success("All alerts cleared")}
              className="flex items-center gap-1 text-[11px] font-bold text-muted-foreground bg-secondary px-2 py-0.5 rounded active:scale-95"
            >
              Clear All
            </button>
          }
        />
        <div className="space-y-3 px-4">
          <Alert
            icon={AlertTriangle}
            bg="bg-orange-50"
            border="border-orange-100"
            iconColor="text-orange-600"
            title="2 Shop verifications pending"
            sub="Khan Fruit Corner & Patel Mart awaiting approval"
            href="/admin/shops"
          />
          <Alert
            icon={AlertTriangle}
            bg="bg-red-50"
            border="border-red-100"
            iconColor="text-red-600"
            title="1 High-priority refund request"
            sub="Order #ORD482190 — item missing report"
            onClick={() => toast.success("Refund case #482190 opened for review")}
          />
        </div>
      </div>

      <div>
        <SectionHeading 
          title="Leaderboard: Top Shops" 
          action={<Link to="/admin/shops" className="text-xs font-bold text-[#f97316]">Full List →</Link>} 
        />
        <div className="space-y-3 px-4 pb-10">
          {SHOPS.slice(0, 3).map((s, i) => (
            <Link
              key={s.id}
              to="/admin/shops"
              className="flex items-center gap-3 rounded-2xl border border-border/40 bg-white p-4 shadow-sm active:scale-[0.98] transition-transform"
            >
              <div className="h-10 w-10 shrink-0 rounded-xl bg-secondary flex items-center justify-center text-sm font-black text-foreground">
                #{i + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-extrabold text-foreground">{s.name}</div>
                <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium">
                  <span className="flex items-center gap-0.5 text-orange-500"><ShieldCheck className="h-3 w-3 fill-orange-500 text-white" /> VERIFIED</span>
                  <span>•</span>
                  <span>{s.distanceKm} km radius</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-black text-foreground">₹{(120 - i * 18) * 100}</div>
                <div className="text-[10px] font-bold text-emerald-600 flex items-center justify-end">
                   <ArrowUpRight className="h-2.5 w-2.5" /> 12%
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function EarningRow({ icon, label, value, sub, percent, color }: any) {
   return (
      <div 
        onClick={() => toast.info(`Segment Analysis: ${label}`)}
        className="space-y-1.5 cursor-pointer active:scale-[0.99] transition-transform"
      >
         <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
               <div className={`h-8 w-8 rounded-lg ${color} bg-opacity-10 flex items-center justify-center text-foreground opacity-70`}>
                  {icon}
               </div>
               <div>
                  <div className="text-[11px] font-black text-foreground leading-tight">{label}</div>
                  <div className="text-[9px] font-bold text-muted-foreground uppercase">{sub}</div>
               </div>
            </div>
            <div className="text-right">
               <div className="text-sm font-black text-foreground">₹{value.toLocaleString()}</div>
               <div className="text-[9px] font-bold text-muted-foreground">{percent}% share</div>
            </div>
         </div>
         <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
            <div className={`h-full ${color}`} style={{ width: `${percent}%` }} />
         </div>
      </div>
   );
}

function Alert({
  icon: Icon,
  bg,
  border,
  iconColor,
  title,
  sub,
  href,
  onClick
}: {
  icon: any;
  bg: string;
  border: string;
  iconColor: string;
  title: string;
  sub: string;
  href?: string;
  onClick?: () => void;
}) {
  const inner = (
    <div 
      onClick={onClick}
      className={`flex items-start gap-3 rounded-2xl border ${border} ${bg} p-4 transition-all active:scale-[0.98] ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white shadow-sm ${iconColor}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-extrabold text-foreground leading-tight">{title}</div>
        <div className="text-[11px] font-medium text-muted-foreground mt-0.5">{sub}</div>
      </div>
    </div>
  );
  return href ? <Link to={href}>{inner}</Link> : inner;
}
