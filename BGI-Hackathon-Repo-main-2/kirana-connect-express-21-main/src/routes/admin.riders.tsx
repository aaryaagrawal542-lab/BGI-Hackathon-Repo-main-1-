import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, MoreVertical, Search, Filter, CheckCircle2, UserCheck, Bike, Plus, ChevronLeft, TrendingUp, Clock, MapPin, Phone, Award, Package, IndianRupee } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/riders")({
  component: AdminRiders,
});

function AdminRiders() {
  const [selectedRiderId, setSelectedRiderId] = useState<string | null>(null);
  
  const riders = [
    { id: "RD-100482", name: "Vikas Kumar", trips: 248, rating: 4.9, status: "online", cashInHand: 450, totalEarnings: 12400, shiftStart: "08:00 AM" },
    { id: "RD-100483", name: "Rahul Singh", trips: 189, rating: 4.8, status: "online", cashInHand: 0, totalEarnings: 9800, shiftStart: "10:30 AM" },
    { id: "RD-100484", name: "Mohit Yadav", trips: 312, rating: 4.7, status: "offline", cashInHand: 120, totalEarnings: 15600, shiftStart: "N/A" },
    { id: "RD-100485", name: "Sanjay Patel", trips: 92, rating: 4.6, status: "verifying", cashInHand: 0, totalEarnings: 4200, shiftStart: "N/A" },
  ];

  const selectedRider = riders.find(r => r.id === selectedRiderId);

  if (selectedRider) {
    return <RiderDetailView rider={selectedRider} onBack={() => setSelectedRiderId(null)} />;
  }

  return (
    <div className="space-y-6 px-4 pt-6 pb-20">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-black text-foreground">Delivery Fleet</h2>
        <div className="flex items-center gap-2">
           <button className="grid h-9 w-9 place-items-center rounded-xl bg-white border border-border/40 shadow-sm active:scale-90 transition-transform">
             <Plus className="h-4.5 w-4.5 text-[#f97316]" />
           </button>
           <button className="grid h-9 w-9 place-items-center rounded-xl bg-white border border-border/40 shadow-sm">
            <Search className="h-4.5 w-4.5 text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {riders.map((r) => (
          <div 
            key={r.id} 
            onClick={() => setSelectedRiderId(r.id)}
            className="rounded-3xl border border-border/40 bg-white p-4 shadow-sm active:scale-[0.99] transition-transform cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 shrink-0 rounded-2xl bg-secondary flex items-center justify-center text-sm font-black text-foreground relative">
                {r.name.split(" ").map((n) => n[0]).join("")}
                <div className={`absolute -right-1 -bottom-1 h-3.5 w-3.5 rounded-full border-2 border-white ${
                  r.status === 'online' ? 'bg-emerald-500' : r.status === 'offline' ? 'bg-slate-400' : 'bg-amber-400 animate-pulse'
                }`} />
              </div>
              
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <h3 className="truncate text-sm font-extrabold text-foreground leading-tight">{r.name}</h3>
                  {r.status !== "verifying" && <ShieldCheck className="h-3.5 w-3.5 text-[#f97316] shrink-0" />}
                </div>
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">ID: {r.id}</div>
                <div className="mt-1 flex items-center gap-3">
                   <div className="flex items-center gap-1 text-[11px] font-bold text-foreground">
                      <Bike className="h-3 w-3 text-muted-foreground" /> {r.trips} Trips
                   </div>
                   <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                      ★ {r.rating}
                   </div>
                </div>
              </div>

              <div className="text-right">
                 <div className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                   r.status === 'online' ? 'bg-emerald-50 text-emerald-600' : r.status === 'offline' ? 'bg-slate-100 text-slate-500' : 'bg-amber-50 text-amber-600'
                 }`}>
                   {r.status}
                 </div>
                 <div className="mt-1 text-[9px] font-black text-[#f97316]">₹{r.totalEarnings} total</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="rounded-3xl bg-[#fcfaf8] border-2 border-dashed border-border/40 p-6 flex flex-col items-center text-center">
         <div className="h-12 w-12 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-3">
            <Bike className="h-6 w-6 text-muted-foreground" />
         </div>
         <h4 className="text-sm font-bold text-foreground">Hiring Open</h4>
         <p className="text-[11px] font-medium text-muted-foreground mt-1">New rider applications pending review in Sector 4 Cluster.</p>
         <button className="mt-4 text-[11px] font-black text-[#f97316] uppercase tracking-widest">Review Applications →</button>
      </div>
    </div>
  );
}

function RiderDetailView({ rider, onBack }: { rider: any; onBack: () => void }) {
   return (
      <div className="min-h-screen bg-[#fcfaf8] pb-20">
         <header className="px-4 pt-6 pb-4 bg-white border-b border-border/40 sticky top-0 z-30">
            <div className="flex items-center justify-between">
               <button onClick={onBack} className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary/50 active:scale-90 transition-transform">
                  <ChevronLeft className="h-6 w-6" />
               </button>
               <h2 className="text-lg font-black text-foreground">Rider Analytics</h2>
               <button className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary/50 active:scale-90 transition-transform">
                  <MoreVertical className="h-5 w-5" />
               </button>
            </div>
         </header>

         <div className="p-4 space-y-6">
            <div className="rounded-[2.5rem] bg-white border border-border/40 p-6 shadow-sm">
               <div className="flex flex-col items-center text-center">
                  <div className="h-20 w-20 rounded-2xl bg-slate-900 flex items-center justify-center text-2xl font-black text-white shadow-xl mb-4 relative">
                     {rider.name.split(" ").map((n:any) => n[0]).join("")}
                     <div className="absolute -right-2 -bottom-2 h-8 w-8 rounded-full bg-white border-2 border-[#fcfaf8] shadow-md flex items-center justify-center">
                        <Award className="h-4 w-4 text-[#f97316]" />
                     </div>
                  </div>
                  <h1 className="text-xl font-black text-foreground leading-tight">{rider.name}</h1>
                  <p className="text-[10px] font-bold text-muted-foreground mt-1 uppercase tracking-[0.2em]">Partner Since May 2024 • {rider.id}</p>
                  
                  <div className="mt-6 grid grid-cols-2 gap-3 w-full">
                     <div className="bg-[#f0fdf4] rounded-2xl p-3 border border-emerald-100">
                        <div className="text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-1">Status</div>
                        <div className="text-sm font-black text-emerald-700 uppercase">{rider.status}</div>
                     </div>
                     <div className="bg-[#fcfaf8] rounded-2xl p-3 border border-border/20">
                        <div className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-1">Shift Start</div>
                        <div className="text-sm font-black text-foreground">{rider.shiftStart}</div>
                     </div>
                  </div>
               </div>
            </div>

            <div>
               <h3 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground px-1 mb-4">Core Performance</h3>
               <div className="grid grid-cols-2 gap-3">
                  <MiniStat icon={<Package />} label="Total Trips" value={rider.trips} tint="#f97316" />
                  <MiniStat icon={<Star />} label="Avg Rating" value={`${rider.rating} ★`} tint="#059669" />
                  <MiniStat icon={<IndianRupee />} label="Total Earnings" value={`₹${rider.totalEarnings}`} tint="#6366f1" />
                  <MiniStat icon={<Clock />} label="On-time Rate" value="98.2%" tint="#f59e0b" />
               </div>
            </div>

            <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl relative overflow-hidden">
               <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                     <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Financial Ledger</div>
                     <TrendingUp className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div className="flex items-end justify-between">
                     <div>
                        <div className="text-2xl font-black">₹{rider.cashInHand}</div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Cash in Hand (COD)</div>
                     </div>
                     <button className="bg-white text-slate-900 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-white/10">Settle Now</button>
                  </div>
               </div>
               <div className="absolute right-[-20px] top-[-20px] h-32 w-32 rounded-full bg-white/5" />
            </div>

            <div className="flex flex-col gap-3">
               <button className="w-full flex items-center justify-center gap-2 rounded-2xl bg-secondary py-4 text-sm font-black text-foreground active:scale-95">
                  <Phone className="h-4 w-4" /> Call Partner
               </button>
               <button className="w-full flex items-center justify-center gap-2 rounded-2xl bg-red-50 py-4 text-sm font-black text-red-600 active:scale-95">
                  Deactivate ID
               </button>
            </div>
         </div>
      </div>
   );
}

function MiniStat({ icon, label, value, tint }: any) {
   return (
      <div className="rounded-3xl border border-border/40 bg-white p-4 shadow-sm">
         <div className="h-7 w-7 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: `${tint}15`, color: tint }}>
            {icon}
         </div>
         <div className="text-lg font-black text-foreground">{value}</div>
         <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">{label}</div>
      </div>
   );
}
