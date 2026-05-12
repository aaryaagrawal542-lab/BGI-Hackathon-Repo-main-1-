import { createFileRoute } from "@tanstack/react-router";
import { useApp } from "@/lib/store";
import { shopById } from "@/lib/mock-data";
import { Package, MapPin, CheckCircle, Clock, Star, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/rider/tasks")({
  component: Tasks,
});

function Tasks() {
  const realOrders = useApp((s) => s.orders).filter(o => o.status === 'delivered').reverse();
  
  // Dummy history data as requested
  const dummyHistory = [
    { id: "ORD-7721", shopName: "Grover Sweets", address: "H.No 124, Sector 7", earning: 42, items: 3, date: "Yesterday, 8:30 PM", rating: 5, review: "Excellent speed, very polite!" },
    { id: "ORD-7718", shopName: "Sharma Store", address: "Flat 402, Sunshine Apts", earning: 38, items: 1, date: "Yesterday, 6:15 PM", rating: 4, review: "Good delivery." },
    { id: "ORD-7692", shopName: "Fresh Veggies", address: "Plot 82, Urban Estate", earning: 55, items: 8, date: "10 May, 2:45 PM", rating: 5, review: "Carefully handled the eggs!" },
  ];

  const totalEarnings = dummyHistory.reduce((s, h) => s + h.earning, 0) + (realOrders.length * 40);

  return (
    <div className="space-y-6 px-4 pt-6 pb-24">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-black text-foreground">Delivery History</h2>
        <div className="flex flex-col items-end">
           <span className="text-[11px] font-black text-[#f97316] uppercase tracking-widest">Total Earnings</span>
           <span className="text-sm font-black text-foreground">₹{totalEarnings}</span>
        </div>
      </div>

      <div className="space-y-3">
        {/* Real Orders if any */}
        {realOrders.map((o) => (
          <HistoryCard 
            key={o.id}
            id={o.id}
            shopName={shopById(o.shopId)?.name || "Store"}
            address={o.address.label}
            earning={40}
            items={o.items.length}
            date="Today"
            status="delivered"
          />
        ))}

        {/* Dummy History */}
        {dummyHistory.map((h) => (
          <HistoryCard 
            key={h.id}
            id={h.id}
            shopName={h.shopName}
            address={h.address}
            earning={h.earning}
            items={h.items}
            date={h.date}
            status="delivered"
            rating={h.rating}
            review={h.review}
          />
        ))}
      </div>

      {/* Customer Reviews Section as requested */}
      <div className="mt-8 pt-6 border-t border-border/40">
        <SectionHeading title="Recent Customer Reviews" />
        <div className="space-y-3">
          {dummyHistory.filter(h => h.review).map((h) => (
            <div key={`rev-${h.id}`} className="rounded-3xl bg-[#fcfaf8] border border-border/20 p-4 shadow-sm">
               <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1">
                     {[...Array(5)].map((_, i) => (
                       <Star key={i} className={`h-3 w-3 ${i < h.rating ? 'fill-[#f59e0b] text-[#f59e0b]' : 'text-muted-foreground/30'}`} />
                     ))}
                  </div>
                  <span className="text-[9px] font-bold text-muted-foreground uppercase">{h.date}</span>
               </div>
               <div className="flex gap-3">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white shadow-sm">
                     <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground leading-snug">"{h.review}"</p>
                    <div className="mt-1 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">— Order #{h.id.slice(-4)}</div>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-4 flex items-center justify-between px-1">
      <h3 className="text-sm font-black text-foreground uppercase tracking-widest">{title}</h3>
    </div>
  );
}

function HistoryCard({ id, shopName, address, earning, items, date, status, rating, review }: any) {
  return (
    <div className="rounded-3xl border border-border/40 bg-white p-4 shadow-sm active:scale-[0.99] transition-transform">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-emerald-50 text-emerald-600">
            <CheckCircle className="h-4 w-4" />
          </div>
          <div className="text-xs font-black text-foreground uppercase tracking-wider">{id.slice(-6)}</div>
        </div>
        <div className="text-right">
          <div className="text-sm font-black text-[#059669]">₹{earning}.00</div>
          <div className="text-[9px] font-black text-muted-foreground uppercase">Earning</div>
        </div>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-2 text-[11px] font-bold text-foreground truncate">
          <Package className="h-3 w-3 text-muted-foreground shrink-0" />
          <span className="truncate">{shopName}</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-bold text-muted-foreground truncate">
          <MapPin className="h-3 w-3 text-muted-foreground shrink-0" />
          <span className="truncate">{address}</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border/40 pt-3">
        <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
          {date}
        </div>
        <div className="text-[10px] font-bold text-muted-foreground">
          {items} items • {rating ? `${rating} ★` : 'Completed'}
        </div>
      </div>
    </div>
  );
}
