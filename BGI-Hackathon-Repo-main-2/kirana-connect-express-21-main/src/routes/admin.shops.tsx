import { createFileRoute } from "@tanstack/react-router";
import { SHOPS } from "@/lib/mock-data";
import { ShieldCheck, Star, MoreVertical, Search, Filter, CheckCircle2, XCircle, Plus, ChevronLeft, TrendingUp, Package, Users, IndianRupee, Settings, MapPin, Phone, Mail } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchShops } from "@/lib/api";

export const Route = createFileRoute("/admin/shops")({
  component: AdminShops,
});

function AdminShops() {
  const { data: shopsData, isLoading } = useQuery({
    queryKey: ['shops'],
    queryFn: fetchShops,
  });

  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);
  
  const displayShops = shopsData || SHOPS;
  const selectedShop = displayShops.find((s: any) => (s.id || s._id) === selectedShopId);

  if (selectedShop) {
    return <ShopDetailView shop={selectedShop} onBack={() => setSelectedShopId(null)} />;
  }

  return (
    <div className="space-y-6 px-4 pt-6 pb-20">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-black text-foreground">Partner Shops</h2>
        <div className="flex items-center gap-2">
           <button className="grid h-9 w-9 place-items-center rounded-xl bg-white border border-border/40 shadow-sm active:scale-90 transition-transform">
             <Plus className="h-4.5 w-4.5 text-[#f97316]" />
           </button>
           <button className="grid h-9 w-9 place-items-center rounded-xl bg-white border border-border/40 shadow-sm">
            <Search className="h-4.5 w-4.5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Verification Summary Chip */}
      <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 flex items-center justify-between">
         <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-orange-600">
               <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
               <div className="text-sm font-black text-foreground leading-tight">2 Pending Verifications</div>
               <div className="text-[10px] font-bold text-orange-600 uppercase tracking-widest">Action Required</div>
            </div>
         </div>
         <button className="text-[11px] font-black text-white bg-orange-600 px-3 py-1.5 rounded-lg shadow-md shadow-orange-600/20 active:scale-95">
            Review All
         </button>
      </div>

      <div className="space-y-4">
        {displayShops.map((s: any) => (
          <div 
            key={s.id || s._id} 
            onClick={() => setSelectedShopId(s.id || s._id)}
            className="rounded-3xl border border-border/40 bg-white p-4 shadow-sm relative overflow-hidden active:scale-[0.99] transition-transform cursor-pointer"
          >
             {/* Shop Status Indicator */}
             <div className="absolute top-0 right-0 px-3 py-1.5 rounded-bl-2xl text-[10px] font-black uppercase tracking-wider flex items-center gap-1 bg-[#fcfaf8] border-l border-b border-border/20 text-muted-foreground">
                <div className={`h-1.5 w-1.5 rounded-full ${s.isOpen ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-red-400'}`} />
                {s.isOpen ? 'Live' : 'Closed'}
             </div>

            <div className="flex items-start gap-4">
              <div className="h-16 w-16 shrink-0 rounded-2xl bg-[#fff7f0] border border-border/30 overflow-hidden shadow-inner">
                <img src={s.image} alt={s.name} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 mt-0.5">
                  <h3 className="truncate text-base font-extrabold text-foreground leading-tight">{s.name}</h3>
                  {s.verified && <ShieldCheck className="h-4 w-4 text-[#f97316] shrink-0" />}
                </div>
                <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mt-1 truncate">{s.owner}</div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex items-center gap-1 rounded-lg bg-[#fffbeb] px-1.5 py-0.5 text-[11px] font-black text-[#d97706]">
                    <Star className="h-3 w-3 fill-current" /> {s.rating}
                  </div>
                  <div className="text-[11px] font-bold text-muted-foreground">• {s.distanceKm} km radius</div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex items-center justify-between border-t border-border/20 pt-4">
               <div className="flex gap-4">
                  <div>
                     <div className="text-[9px] font-black text-muted-foreground uppercase">Daily Orders</div>
                     <div className="text-xs font-black text-foreground">42</div>
                  </div>
                  <div>
                     <div className="text-[9px] font-black text-muted-foreground uppercase">Growth</div>
                     <div className="text-xs font-black text-emerald-600">+12%</div>
                  </div>
               </div>
               <button className="text-[10px] font-black text-[#f97316] uppercase tracking-widest">Details →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShopDetailView({ shop, onBack }: { shop: any; onBack: () => void }) {
   return (
      <div className="min-h-screen bg-[#fcfaf8] pb-20">
         <header className="px-4 pt-6 pb-4 bg-white border-b border-border/40 sticky top-0 z-30">
            <div className="flex items-center justify-between">
               <button onClick={onBack} className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary/50 active:scale-90 transition-transform">
                  <ChevronLeft className="h-6 w-6" />
               </button>
               <h2 className="text-lg font-black text-foreground">Shop Analysis</h2>
               <button className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary/50 active:scale-90 transition-transform">
                  <MoreVertical className="h-5 w-5" />
               </button>
            </div>
         </header>

         <div className="p-4 space-y-6">
            {/* Shop Header Info */}
            <div className="rounded-[2.5rem] bg-white border border-border/40 p-6 shadow-sm">
               <div className="flex flex-col items-center text-center">
                  <div className="h-24 w-24 rounded-[2rem] bg-[#fff7f0] border-4 border-white shadow-xl overflow-hidden mb-4">
                     <img src={shop.image} alt={shop.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex items-center gap-2">
                     <h1 className="text-2xl font-black text-foreground leading-tight">{shop.name}</h1>
                     {shop.verified && <ShieldCheck className="h-6 w-6 text-[#f97316]" />}
                  </div>
                  <p className="text-sm font-bold text-muted-foreground mt-1 uppercase tracking-widest">{shop.owner}</p>
                  
                  <div className="mt-6 flex items-center gap-3 w-full">
                     <div className="flex-1 bg-[#fcfaf8] rounded-2xl p-3 border border-border/20">
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Rating</div>
                        <div className="flex items-center justify-center gap-1 text-base font-black text-foreground">
                           <Star className="h-4 w-4 fill-amber-500 text-amber-500" /> {shop.rating}
                        </div>
                     </div>
                     <div className="flex-1 bg-[#fcfaf8] rounded-2xl p-3 border border-border/20">
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Service Area</div>
                        <div className="text-base font-black text-foreground">{shop.distanceKm} KM</div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Analysis Grid */}
            <div>
               <h3 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground px-1 mb-4">Performance Analysis</h3>
               <div className="grid grid-cols-2 gap-3">
                  <AnalysisCard icon={<TrendingUp />} label="Total Sales" value="₹1.4L" sub="+18% vs last month" tint="#f97316" />
                  <AnalysisCard icon={<Package />} label="Total Orders" value="842" sub="Avg 28/day" tint="#059669" />
                  <AnalysisCard icon={<Users />} label="Customer Base" value="312" sub="84% Repeat rate" tint="#0369a1" />
                  <AnalysisCard icon={<IndianRupee />} label="Commission" value="₹9,800" sub="7% fixed rate" tint="#6366f1" />
               </div>
            </div>

            {/* Store Timings & Automation */}
            <div className="rounded-[2.5rem] bg-white border border-border/40 p-6 shadow-sm">
               <div className="flex items-center gap-2 mb-5">
                  <div className="h-8 w-8 rounded-xl bg-indigo-50 flex items-center justify-center">
                    <Clock className="h-4 w-4 text-indigo-600" />
                  </div>
                  <h3 className="text-sm font-black text-foreground uppercase tracking-widest">Store Timing & Automation</h3>
               </div>
               
               <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                     <div className="bg-[#fcfaf8] p-3 rounded-2xl border border-border/20">
                        <label className="text-[9px] font-black text-muted-foreground uppercase tracking-widest block mb-1">Opening Time</label>
                        <input type="time" defaultValue="08:00" className="bg-transparent border-none p-0 text-sm font-black text-foreground focus:ring-0 w-full" />
                     </div>
                     <div className="bg-[#fcfaf8] p-3 rounded-2xl border border-border/20">
                        <label className="text-[9px] font-black text-muted-foreground uppercase tracking-widest block mb-1">Closing Time</label>
                        <input type="time" defaultValue="22:00" className="bg-transparent border-none p-0 text-sm font-black text-foreground focus:ring-0 w-full" />
                     </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-2xl border-2 border-dashed border-border/30 bg-[#fcfaf8]">
                     <div>
                        <div className="text-xs font-black text-foreground">Emergency Close</div>
                        <div className="text-[9px] font-bold text-muted-foreground uppercase">Toggle store status manually</div>
                     </div>
                     <button 
                        onClick={() => toast.success("Emergency Status Updated")}
                        className="h-6 w-10 rounded-full bg-secondary relative"
                     >
                        <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm" />
                     </button>
                  </div>

                  <button 
                    onClick={() => toast.success("Store Schedule Updated")}
                    className="w-full py-3 rounded-xl bg-indigo-600 text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-transform"
                  >
                    Save Timing Rules
                  </button>
               </div>
            </div>

            {/* Contact & Status */}
            <div className="rounded-3xl border border-border/40 bg-white p-6 shadow-sm space-y-4">
               <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center">
                     <MapPin className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                     <div className="text-[10px] font-black text-muted-foreground uppercase">Address</div>
                     <div className="text-sm font-bold text-foreground truncate">{shop.address}</div>
                  </div>
               </div>
               <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center">
                     <Phone className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                     <div className="text-[10px] font-black text-muted-foreground uppercase">Owner Contact</div>
                     <div className="text-sm font-bold text-foreground">+91 98765 43210</div>
                  </div>
               </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 pt-4">
               {!shop.verified ? (
                  <>
                     <button 
                        onClick={() => toast.success("Partner Approved!")}
                        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#f97316] py-4 text-sm font-black text-white shadow-xl shadow-[#f97316]/20 active:scale-95 transition-transform"
                     >
                        <CheckCircle2 className="h-5 w-5" /> Approve Shop Partner
                     </button>
                     <button className="w-full rounded-2xl bg-red-50 py-4 text-sm font-black text-red-600 active:scale-95 transition-transform">
                        Reject Verification
                     </button>
                  </>
               ) : (
                  <div className="grid grid-cols-2 gap-3">
                     <button className="flex items-center justify-center gap-2 rounded-2xl bg-secondary py-4 text-sm font-black text-foreground active:scale-95">
                        <Settings className="h-4 w-4" /> Edit Shop
                     </button>
                     <button className="flex items-center justify-center gap-2 rounded-2xl bg-red-50 py-4 text-sm font-black text-red-600 active:scale-95">
                        Deactivate
                     </button>
                  </div>
               )}
            </div>
         </div>
      </div>
   );
}

function AnalysisCard({ icon, label, value, sub, tint }: any) {
   return (
      <div className="rounded-3xl border border-border/40 bg-white p-4 shadow-sm">
         <div className={`h-8 w-8 rounded-lg flex items-center justify-center mb-3`} style={{ backgroundColor: `${tint}15`, color: tint }}>
            {icon}
         </div>
         <div className="text-2xl font-black text-foreground leading-tight">{value}</div>
         <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">{label}</div>
         <div className="mt-2 text-[9px] font-black text-[#059669] uppercase tracking-tighter">{sub}</div>
      </div>
   );
}
