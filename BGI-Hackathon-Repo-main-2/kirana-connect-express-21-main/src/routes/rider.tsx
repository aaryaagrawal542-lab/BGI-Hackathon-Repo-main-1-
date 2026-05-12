import { createFileRoute, Outlet, useLocation, Link } from "@tanstack/react-router";
import { PanelShell, StatGrid, SectionHeading } from "@/components/PanelShell";
import { LayoutDashboard, Package, IndianRupee, User, Navigation, MapPin, BellRing, Phone, ChevronRight } from "lucide-react";
import { useApp } from "@/lib/store";
import { useAuth } from "@/lib/auth-store";
import { connectSocket } from "@/lib/socket";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { shopById } from "@/lib/mock-data";
import { RiderMap } from "@/components/RiderMap";

export const Route = createFileRoute("/rider")({
  component: RiderLayout,
});

const TABS = [
  { to: "/rider", label: "Home", icon: LayoutDashboard },
  { to: "/rider/tasks", label: "Deliveries", icon: Package },
  { to: "/rider/earnings", label: "Earnings", icon: IndianRupee },
  { to: "/rider/profile", label: "Profile", icon: User },
];

function RiderLayout() {
  const { user } = useAuth();
  useEffect(() => {
    if (user) connectSocket(user.id, user.role);
  }, [user]);

  const location = useLocation();
  const isRoot = location.pathname === "/rider";
  const [online, setOnline] = useState(true);

  return (
    <PanelShell
      title="Vikas Kumar"
      subtitle="Rider Console • Near Sector 7"
      accent="bg-gradient-to-br from-[#f97316] to-[#fb923c]"
      tabs={TABS}
      topRight={
        <div className="flex items-center gap-2">
           <button 
            onClick={() => toggleNotification()}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/15 active:scale-90 transition-transform"
          >
            <BellRing className="h-5 w-5 text-white" />
          </button>
          <button
            onClick={() => {
              setOnline(!online);
              toast.success(online ? "Shift ended. Enjoy your break!" : "Shift started. Let's ride!");
            }}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold shadow-sm transition-all ${
              online ? "bg-[#059669] text-white" : "bg-black/20 text-white/70"
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${online ? "bg-white animate-pulse" : "bg-white/30"}`} />
            {online ? "ONLINE" : "OFFLINE"}
          </button>
        </div>
      }
    >
      {isRoot ? <RiderHome /> : <Outlet />}
    </PanelShell>
  );
}

function RiderHome() {
  const orders = useApp((s) => s.orders).filter(
    (o) => o.status === "out_for_delivery" || o.status === "packing",
  );
  const advanceOrder = useApp((s) => s.advanceOrder);
  
  // For demo: if no active tasks, show a dummy one
  const displayOrders = orders.length > 0 ? orders : [
    {
      id: "ORD-9921",
      shopId: "shop-1",
      status: "out_for_delivery",
      paymentMode: "COD",
      subtotal: 420,
      address: { label: "H.No 452, Sector 7", line: "Near Community Center, Gurgaon" },
      items: [{ name: "Milk", qty: 2 }]
    }
  ];

  const completed = useApp((s) => s.orders).filter((o) => o.status === "delivered").length;

  return (
    <div className="space-y-6 pt-6 pb-20">
      <div className="px-4">
        <StatGrid
          items={[
            { label: "Today's Earnings", value: "₹820", sub: "12 trips", tint: "#f97316" },
            { label: "Active Tasks", value: String(displayOrders.length), sub: "High priority" },
            { label: "Total Done", value: String(completed + 8), sub: "Last 24h" },
            { label: "Rating", value: "4.9", sub: "★★★★★", tint: "#059669" },
          ]}
        />
      {/* Real-time Navigation Map */}
      <div className="px-4">
        <RiderMap 
          orderId={displayOrders[0].id}
          shopPos={[shopById(displayOrders[0].shopId)?.lat || 28.4595, shopById(displayOrders[0].shopId)?.lng || 77.0266]}
          customerPos={[displayOrders[0].address.lat || 28.4610, displayOrders[0].address.lng || 77.0290]}
          status={displayOrders[0].status}
        />
      </div>>
      </div>

      <div>
        <SectionHeading
          title="Active Task Assignment"
          action={
            <Link to="/rider/tasks" className="text-xs font-bold text-[#f97316]">
              History →
            </Link>
          }
        />
        <div className="space-y-3 px-4">
          {displayOrders.map((o) => {
            const shop = shopById(o.shopId);
            return (
              <div key={o.id} className="rounded-3xl border border-border/40 bg-white p-4 shadow-sm active:scale-[0.99] transition-transform">
                <div className="flex items-center gap-2 mb-4">
                  <span className="rounded-lg bg-[#fff7f0] px-2 py-1 text-[10px] font-black text-[#f97316] uppercase tracking-wider">
                    {o.id.slice(-6)}
                  </span>
                  <span className="text-[11px] font-bold text-muted-foreground">{o.paymentMode}</span>
                  <span className="ml-auto text-xs font-black text-[#059669]">Earning: ₹45</span>
                </div>
                
                <div className="space-y-4 relative before:absolute before:left-[5px] before:top-[14px] before:bottom-[10px] before:w-0.5 before:bg-muted-foreground/10">
                  <div className="flex items-start gap-4 relative">
                    <div className="mt-1.5 h-3 w-3 rounded-full border-2 border-[#f97316] bg-white z-10" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                         <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Pick-up from Shop</div>
                         <div className="text-[9px] font-black text-amber-600 bg-amber-50 px-1.5 rounded">0.8 km away</div>
                      </div>
                      <div className="text-sm font-black text-foreground mt-0.5">{shop?.name || "Sharma General Store"}</div>
                      <div className="text-[11px] text-muted-foreground font-medium truncate">{shop?.address || "Sector 7 Market, Gurgaon"}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 relative">
                    <div className="mt-1.5 h-3 w-3 rounded-full border-2 border-[#059669] bg-white z-10" />
                    <div className="flex-1">
                       <div className="flex items-center justify-between">
                          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Drop-off to Customer</div>
                          <div className="text-[9px] font-black text-emerald-600 bg-emerald-50 px-1.5 rounded">1.4 km from shop</div>
                       </div>
                      <div className="text-sm font-black text-foreground mt-0.5">{o.address.label}</div>
                      <div className="text-[11px] text-muted-foreground font-medium truncate">{o.address.line}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex gap-2">
                   <button 
                    onClick={() => {
                      if (o.status === 'out_for_delivery') {
                         toast.success("Navigating to Google Maps...");
                         window.open("https://maps.google.com", "_blank");
                      } else {
                        advanceOrder(o.id, 'out_for_delivery');
                        toast.success("Order picked up! Navigate to customer.");
                      }
                    }}
                    className="flex-[3] flex items-center justify-center gap-2 rounded-2xl bg-[#f97316] py-3.5 text-sm font-black text-white shadow-lg shadow-[#f97316]/20 active:scale-95 transition-transform"
                   >
                    <Navigation className="h-4.5 w-4.5 fill-white" /> 
                    {o.status === 'out_for_delivery' ? 'Navigate to Customer' : 'Mark as Picked Up'}
                  </button>
                  <button 
                    onClick={() => toast.success("Calling Customer/Shop...")}
                    className="flex-1 grid place-items-center rounded-2xl bg-secondary text-foreground active:scale-95 transition-transform"
                  >
                    <Phone className="h-4.5 w-4.5" />
                  </button>
                </div>
                
                {o.status === 'out_for_delivery' && (
                  <button 
                    onClick={() => {
                      advanceOrder(o.id, 'delivered');
                      toast.success("Order Delivered! Earning ₹45 added.");
                    }}
                    className="mt-2 w-full flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3 text-xs font-black text-white active:scale-95 transition-transform shadow-lg shadow-emerald-600/20"
                  >
                    Mark as Delivered
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Daily Progress */}
      <div className="px-4">
        <div className="rounded-[2.5rem] bg-indigo-900 p-6 text-white relative overflow-hidden shadow-xl">
           <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                 <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center">
                    <IndianRupee className="h-4 w-4 text-[#f97316]" />
                 </div>
                 <span className="text-[11px] font-black uppercase tracking-widest text-indigo-200">Daily Incentive Plan</span>
              </div>
              <h3 className="text-lg font-black leading-tight">Complete 15 trips today<br />to get <span className="text-[#f97316]">₹200 bonus</span></h3>
              
              <div className="mt-6 flex items-center justify-between text-[11px] font-bold text-indigo-300 uppercase mb-2">
                 <span>12 of 15 Done</span>
                 <span className="text-white">80%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                 <div className="h-full w-[80%] bg-[#f97316] shadow-[0_0_12px_rgba(249,115,22,0.6)]" />
              </div>
           </div>
           <Navigation className="absolute -right-8 -bottom-8 h-32 w-32 text-white/5 -rotate-12" />
        </div>
      </div>
    </div>
  );
}
