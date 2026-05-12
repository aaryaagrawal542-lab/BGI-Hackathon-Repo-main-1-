import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { PanelShell } from "@/components/PanelShell";
import { LayoutDashboard, Package, Receipt, IndianRupee, Power, Bell, Settings } from "lucide-react";

export const Route = createFileRoute("/shopkeeper")({
  component: ShopkeeperLayout,
});

const TABS = [
  { to: "/shopkeeper", label: "Home", icon: LayoutDashboard },
  { to: "/shopkeeper/orders", label: "Orders", icon: Receipt },
  { to: "/shopkeeper/products", label: "Catalog", icon: Package },
  { to: "/shopkeeper/earnings", label: "Payouts", icon: IndianRupee },
];

import { useAuth } from "@/lib/auth-store";

function ShopkeeperLayout() {
  const location = useLocation();
  const { toggleNotification } = useAuth();
  const isRoot = location.pathname === "/shopkeeper";
  return (
    <PanelShell
      title="Sharma General Store"
      subtitle="Shopkeeper Console • Active"
      accent="bg-gradient-to-br from-[#f97316] to-[#fb923c]"
      tabs={TABS}
      topRight={
        <div className="flex items-center gap-2">
           <button 
            onClick={() => toggleNotification()}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/15 active:scale-90 transition-transform"
          >
            <Bell className="h-5 w-5 text-white" />
          </button>
          <div className="flex items-center gap-1.5 rounded-full bg-[#059669] px-3 py-1.5 text-[11px] font-bold shadow-sm">
            <div className="h-2 w-2 rounded-full bg-white animate-pulse" /> OPEN
          </div>
        </div>
      }
    >
      {isRoot ? <ShopkeeperDashboard /> : <Outlet />}
    </PanelShell>
  );
}

import { useApp } from "@/lib/store";
import { StatGrid, SectionHeading } from "@/components/PanelShell";
import { productsByShop, shopById } from "@/lib/mock-data";
import { CheckCircle2, XCircle, ShieldCheck, Star, ChevronRight, Store, Clock } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";

function ShopkeeperDashboard() {
  const orders = useApp((s) => s.orders).filter((o) => o.shopId === "shop-1");
  const advanceOrder = useApp((s) => s.advanceOrder);
  const shop = shopById("shop-1")!;
  const products = productsByShop("shop-1");
  
  const pendingReal = orders.filter((o) => o.status === "placed");
  
  // Dummy data as requested
  const pendingDummy = [
    { id: "ORD-9821", total: 420, items: ["Amul Gold Milk (1L) x 2", "Bread (400g) x 1"], time: "2 min ago", type: "COD" },
    { id: "ORD-9818", total: 1150, items: ["Basmati Rice (5kg) x 1", "Sugar (1kg) x 2"], time: "5 min ago", type: "PREPAID" }
  ];

  const todayRevenue = orders.reduce((s, o) => s + o.subtotal, 0) + 1570;

  return (
    <div className="space-y-6 pt-6 pb-20">
      <div className="px-4">
        <StatGrid
          items={[
            { label: "Today's Orders", value: String(orders.length + 2), sub: `${pendingReal.length + 2} pending` },
            { label: "Today's Revenue", value: `₹${todayRevenue}`, tint: "#f97316" },
            { label: "Live Products", value: String(products.length), sub: "3 low stock" },
            { label: "Shop Rating", value: shop.rating.toFixed(1), sub: "Last 30 days" },
          ]}
        />
      </div>

      {/* New Orders Section */}
      <div>
        <SectionHeading
          title="Orders to Accept"
          action={
            <Link to="/shopkeeper/orders" className="text-xs font-bold text-[#f97316]">
              View All →
            </Link>
          }
        />
        <div className="space-y-3 px-4">
          {/* Real Pending */}
          {pendingReal.map((o) => (
             <OrderAcceptCard 
              key={o.id} 
              id={o.id} 
              total={o.subtotal} 
              items={o.items.map(i => `${i.name} x ${i.qty}`)} 
              time="Just now" 
              type={o.paymentMode} 
              onAccept={() => {
                advanceOrder(o.id, "accepted");
                toast.success("Order accepted!");
              }}
              onReject={() => {
                advanceOrder(o.id, "cancelled");
                toast.error("Order rejected");
              }}
            />
          ))}

          {/* Dummy Pending */}
          {pendingDummy.map((o) => (
            <OrderAcceptCard 
              key={o.id} 
              id={o.id} 
              total={o.total} 
              items={o.items} 
              time={o.time} 
              type={o.type} 
              onAccept={() => toast.success("Order accepted!")}
              onReject={() => toast.error("Order rejected")}
            />
          ))}

          {pendingReal.length === 0 && pendingDummy.length === 0 && (
            <div className="rounded-3xl border border-dashed border-border/60 bg-white/50 p-8 text-center flex flex-col items-center">
              <div className="text-4xl mb-2">😴</div>
              <div className="text-sm font-bold text-foreground">No new orders</div>
              <p className="mt-1 text-[11px] text-muted-foreground">New orders from nearby customers will appear here.</p>
            </div>
          )}
        </div>
      </div>

      {/* Store Management Section */}
      <div>
        <SectionHeading title="Quick Settings" />
        <div className="mx-4 space-y-3">
          <div className="rounded-3xl border border-border/40 bg-white p-4 shadow-sm">
             <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-2xl bg-[#fff7f0] flex items-center justify-center">
                  <Store className="h-6 w-6 text-[#f97316]" />
                </div>
                <div className="flex-1">
                   <div className="flex items-center gap-1 text-base font-extrabold leading-tight">
                    {shop.name} <ShieldCheck className="h-4 w-4 text-[#10b981]" />
                  </div>
                  <p className="text-xs text-muted-foreground font-medium truncate max-w-[200px]">{shop.address}</p>
                </div>
                <Link to="/shopkeeper/products" className="grid h-10 w-10 place-items-center rounded-xl bg-secondary active:scale-90">
                  <Settings className="h-5 w-5 text-muted-foreground" />
                </Link>
             </div>
             <div className="grid grid-cols-2 gap-3">
                <Toggle 
                  label="Store Status" 
                  icon={<Power className="h-4 w-4" />} 
                  defaultOn 
                  onLabel="OPEN" 
                  offLabel="CLOSED"
                />
                <Toggle 
                  label="NearCart Delivery" 
                  icon={<IndianRupee className="h-4 w-4" />} 
                  defaultOn 
                  onLabel="AUTO" 
                  offLabel="SELF"
                />
             </div>
          </div>
          
          {/* Store Automation Schedule */}
          <div className="rounded-3xl border border-border/40 bg-white p-4 shadow-sm">
             <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                   <Clock className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                   <div className="text-sm font-bold text-foreground">Auto-Scheduling Active</div>
                   <div className="text-[11px] text-muted-foreground font-medium">Controlled by Admin rules</div>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-3 border-t border-dashed border-border/40 pt-4">
                <div>
                   <div className="text-[9px] font-black text-muted-foreground uppercase">Mon - Sat</div>
                   <div className="text-xs font-black text-foreground">08:00 AM - 10:00 PM</div>
                </div>
                <div>
                   <div className="text-[9px] font-black text-muted-foreground uppercase">Sunday</div>
                   <div className="text-xs font-black text-red-500 uppercase">Weekly Off</div>
                </div>
             </div>
             <button 
               onClick={() => toast.info("Request timing change from Admin")}
               className="mt-4 w-full py-2 rounded-xl bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest active:scale-95 transition-transform"
             >
                Request Schedule Change
             </button>
          </div>
          
          <Link 
            to="/shopkeeper/products"
            className="flex items-center justify-between rounded-2xl bg-white border border-border/40 p-4 shadow-sm active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
               <div className="h-10 w-10 rounded-xl bg-[#f0f9ff] flex items-center justify-center">
                  <Package className="h-5 w-5 text-[#0369a1]" />
               </div>
               <div>
                  <div className="text-sm font-bold text-foreground">Manage Inventory</div>
                  <div className="text-[11px] text-muted-foreground font-medium">Update prices & stock</div>
               </div>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground/40" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function OrderAcceptCard({ id, total, items, time, type, onAccept, onReject }: any) {
  return (
    <div className="rounded-3xl border border-border/40 bg-white p-4 shadow-sm animate-in fade-in slide-in-from-bottom-2">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
           <div className="text-xs font-black text-muted-foreground uppercase tracking-widest">#{id.slice(-4)}</div>
           <div className="flex items-center gap-1 rounded bg-secondary px-1.5 py-0.5 text-[9px] font-black text-foreground uppercase">
              <Clock className="h-2.5 w-2.5" /> {time}
           </div>
        </div>
        <div className="text-lg font-black text-[#f97316]">₹{total}</div>
      </div>
      <div className="mb-4">
        <div className="text-sm font-bold text-foreground">
          {items.length} Items
        </div>
        <div className="mt-1 flex flex-col gap-0.5">
           {items.map((item: string, idx: number) => (
             <div key={idx} className="text-[11px] text-muted-foreground font-medium">• {item}</div>
           ))}
        </div>
        <div className="mt-3 flex items-center gap-2">
           <span className="rounded-md bg-secondary px-1.5 py-0.5 text-[9px] font-black uppercase tracking-tighter text-foreground">{type}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onAccept}
          className="flex flex-[2] items-center justify-center gap-2 rounded-2xl bg-[#f97316] py-3 text-sm font-black text-white shadow-lg shadow-[#f97316]/20 active:scale-95 transition-transform"
        >
          <CheckCircle2 className="h-4 w-4" /> Accept Order
        </button>
        <button
          onClick={onReject}
          className="flex flex-1 items-center justify-center gap-1 rounded-2xl border-2 border-destructive/20 bg-destructive/5 py-3 text-sm font-bold text-destructive active:scale-95 transition-transform"
        >
          Reject
        </button>
      </div>
    </div>
  );
}

import { useState } from "react";
function Toggle({ 
  label, 
  defaultOn, 
  icon,
  onLabel = "ON",
  offLabel = "OFF"
}: { 
  label: string; 
  defaultOn?: boolean; 
  icon?: React.ReactNode;
  onLabel?: string;
  offLabel?: string;
}) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <button
      onClick={() => setOn(!on)}
      className="flex flex-col gap-2 rounded-2xl border border-border/40 bg-[#fcfaf8] p-3 text-left transition-all active:scale-95"
    >
      <div className="flex items-center justify-between w-full">
         <div className={`h-8 w-8 rounded-lg flex items-center justify-center transition-colors ${on ? 'bg-[#f97316] text-white' : 'bg-secondary text-muted-foreground'}`}>
           {icon}
         </div>
         <div
            className={`h-5 w-9 rounded-full p-0.5 transition-colors ${on ? "bg-[#f97316]" : "bg-muted-foreground/30"}`}
          >
            <div
              className={`block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${on ? "translate-x-4" : ""}`}
            />
          </div>
      </div>
      <div>
        <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className={`text-xs font-black transition-colors ${on ? 'text-[#f97316]' : 'text-muted-foreground'}`}>
          {on ? onLabel : offLabel}
        </div>
      </div>
    </button>
  );
}
