import { createFileRoute, notFound, Link, useNavigate } from "@tanstack/react-router";
import { PageHeader, EmptyState } from "@/components/PageHeader";
import { useApp, type OrderStatus } from "@/lib/store";
import { shopById } from "@/lib/mock-data";
import { Check, Clock, Phone, MessageCircle, MapPin, ChevronLeft, Package, XCircle, Star, Sparkles, Navigation } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useLiveOrderTracking } from "@/hooks/useLiveOrderTracking";
import { LiveTrackingMap } from "@/components/LiveTrackingMap";

export const Route = createFileRoute("/order/$orderId")({
  component: OrderTrackingPage,
});

const STEPS: { id: OrderStatus; label: string; sub: string; emoji: string }[] = [
  { id: "placed", label: "Order placed", sub: "Waiting for shop to accept", emoji: "✅" },
  { id: "accepted", label: "Shop accepted", sub: "Shopkeeper is preparing", emoji: "🏪" },
  { id: "packing", label: "Packing", sub: "Items being packed fresh", emoji: "📦" },
  { id: "out_for_delivery", label: "Out for delivery", sub: "Rider is on the way", emoji: "🛵" },
  { id: "delivered", label: "Delivered", sub: "Enjoy your order!", emoji: "🎉" },
];

function OrderTrackingPage() {
  const { orderId } = Route.useParams();
  const order = useApp((s) => s.orders.find((o) => o.id === orderId));
  const cancelOrder = useApp((s) => s.cancelOrder);
  const navigate = useNavigate();
  const { riderLocation } = useLiveOrderTracking(orderId);

  if (!order) {
    return (
      <div>
        <PageHeader title="Order" />
        <EmptyState emoji="🔎" title="Order not found" actionLabel="My orders" actionTo="/orders" />
      </div>
    );
  }

  const shop = shopById(order.shopId);
  const currentIdx = STEPS.findIndex((s) => s.id === order.status);
  const isDone = order.status === "delivered";
  const isCancelled = order.status === "cancelled";
  const currentStep = STEPS[currentIdx];

  const handleCancel = () => {
    cancelOrder(order.id);
    toast.error("Order cancelled successfully");
  };

  if (isCancelled) {
    return (
      <div className="bg-[#fcfaf8] min-h-screen">
        <header className="sticky top-0 z-30 bg-white border-b border-border/50">
          <div className="flex items-center gap-3 px-4 py-3">
            <Link to="/orders" className="grid h-9 w-9 place-items-center rounded-full bg-secondary/80">
              <ChevronLeft className="h-5 w-5" />
            </Link>
            <div className="font-bold">Order Cancelled</div>
          </div>
        </header>
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
           <div className="h-24 w-24 rounded-full bg-red-50 flex items-center justify-center mb-4">
              <XCircle className="h-12 w-12 text-red-500" />
           </div>
           <h2 className="text-xl font-black text-foreground">This order was cancelled</h2>
           <p className="mt-2 text-sm text-muted-foreground">Any refund (if applicable) will be processed in 3-5 business days.</p>
           <Link to="/" className="mt-8 rounded-2xl bg-[#f97316] px-8 py-4 text-sm font-black text-white shadow-lg shadow-[#f97316]/20">
              Order Something Else
           </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fcfaf8] min-h-screen pb-10">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-border/50">
        <div className="flex items-center gap-3 px-4 py-3">
          <Link to="/orders" className="grid h-9 w-9 place-items-center rounded-full bg-secondary/80">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="font-black text-foreground text-base tracking-tight">{order.id}</div>
            {shop && <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">{shop.name}</div>}
          </div>
          {order.status === 'placed' && (
             <button 
              onClick={handleCancel}
              className="text-[10px] font-black text-red-500 uppercase tracking-widest border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-50 transition-colors"
             >
               Cancel
             </button>
          )}
        </div>
      </header>

      {/* AS REQUESTED: Recovering/Improving Tracking Process with a Live Map Simulation */}
      {/* Real-time Map Tracking */}
      <section className="relative px-4 mt-4">
        <LiveTrackingMap 
          orderId={orderId}
          initialRiderPos={riderLocation || undefined}
          shopPos={[shop?.lat || 28.4595, shop?.lng || 77.0266]}
          customerPos={[order.address.lat || 28.4610, order.address.lng || 77.0290]}
        />
      </section>

      {/* Progress Line */}
      {!isDone && (
        <div className="px-4 mt-4">
           <div className="h-1 w-full bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#f97316] animate-pulse" 
                style={{ width: '100%' }} 
              />
           </div>
        </div>
      )}

      {/* Vertical Steps (The core tracking process) */}
      <section className="px-4 mt-6">
        <div className="rounded-[2.5rem] bg-white border border-border/40 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
             <h3 className="text-sm font-black text-foreground uppercase tracking-widest">Delivery Progress</h3>
             <span className="text-[10px] font-bold text-muted-foreground bg-secondary px-2 py-1 rounded-lg">LIVE</span>
          </div>
          <ol className="relative ml-2">
            {STEPS.map((s, i) => {
              const reached = i <= currentIdx;
              const isCurrent = i === currentIdx && !isDone;
              return (
                <li key={s.id} className="flex gap-5 pb-8 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div
                      className={`grid h-10 w-10 place-items-center rounded-2xl text-xs font-black shrink-0 transition-all duration-500 ${
                        reached
                          ? isDone ? "bg-emerald-500 text-white" : "bg-[#f97316] text-white shadow-lg shadow-[#f97316]/20"
                          : "bg-secondary/40 text-muted-foreground border border-border/20"
                      } ${isCurrent ? "ring-8 ring-[#f97316]/10 scale-110" : ""}`}
                    >
                      {reached ? <Check className="h-5 w-5" strokeWidth={3} /> : i + 1}
                    </div>
                    {i < STEPS.length - 1 && (
                      <div
                        className={`mt-2 w-1 flex-1 min-h-[32px] rounded-full transition-all duration-700 ${
                          i < currentIdx
                            ? isDone ? "bg-emerald-500" : "bg-[#f97316]"
                            : "bg-secondary"
                        }`}
                      />
                    )}
                  </div>
                  <div className="flex-1 pt-1">
                    <div className={`text-sm font-black ${reached ? "text-foreground" : "text-muted-foreground/50"}`}>
                      {s.label}
                    </div>
                    <div className="text-[11px] font-bold text-muted-foreground mt-0.5 uppercase tracking-tight">{s.sub}</div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* AS REQUESTED: Rate your Rider Section (shown after delivery) */}
      {isDone && (
        <section className="px-4 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
           <div className="rounded-[2.5rem] bg-slate-900 p-8 text-center text-white shadow-2xl shadow-slate-900/30 border border-white/5">
              <div className="mx-auto h-20 w-20 rounded-3xl bg-white/10 flex items-center justify-center text-4xl mb-4">
                 🏆
              </div>
              <h2 className="text-xl font-black mb-1">Rate your delivery!</h2>
              <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-6">How was {order.riderName || 'the rider'}?</p>
              
              <div className="flex justify-center gap-3 mb-8">
                 {[1,2,3,4,5].map(i => (
                    <button key={i} className="active:scale-90 transition-transform">
                       <Star className={`h-8 w-8 ${i <= 4 ? 'fill-[#f97316] text-[#f97316]' : 'text-white/20'}`} />
                    </button>
                 ))}
              </div>

              <div className="grid grid-cols-2 gap-2 mb-8">
                 {["Fast Delivery", "Polite", "Safe Handling", "On Time"].map(tag => (
                    <button key={tag} className="rounded-xl bg-white/10 py-3 text-[10px] font-black uppercase tracking-widest border border-white/5 active:bg-[#f97316] active:border-[#f97316] transition-all">
                       {tag}
                    </button>
                 ))}
              </div>

              <button 
                onClick={() => {
                   toast.success("Thank you for your feedback!");
                   navigate({ to: "/orders" });
                }}
                className="w-full rounded-2xl bg-[#f97316] py-4 text-sm font-black uppercase tracking-widest shadow-lg shadow-[#f97316]/20 active:scale-95 transition-transform"
              >
                Submit Review
              </button>
           </div>
        </section>
      )}

      {/* Order Summary & Invoice */}
      <section className="px-4 pt-4 pb-10">
         <div className="rounded-[2.5rem] bg-white border border-border/40 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
               <div className="flex items-center gap-2">
                 <Package className="h-4 w-4 text-muted-foreground" />
                 <div className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">Order Summary</div>
               </div>
               {isDone && (
                 <button 
                   onClick={() => window.open(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/payments/invoice/${order.id}`, '_blank')}
                   className="text-[10px] font-black text-[#f97316] uppercase tracking-widest bg-[#fff7f0] px-2.5 py-1.5 rounded-lg flex items-center gap-1 active:scale-95 transition-transform"
                 >
                   Download Invoice
                 </button>
               )}
            </div>
            <div className="space-y-4">
               {order.items.map(it => (
                  <div key={it.productId} className="flex items-center justify-between text-sm">
                     <div className="flex items-center gap-3">
                        <span className="text-base">{it.emoji}</span>
                        <span className="font-bold text-foreground">{it.name} <span className="text-muted-foreground ml-1">×{it.qty}</span></span>
                     </div>
                     <span className="font-black text-foreground">₹{it.price * it.qty}</span>
                  </div>
               ))}
            </div>
            <div className="mt-6 pt-6 border-t border-dashed border-border/40 flex items-center justify-between">
               <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Total Paid</div>
               <div className="text-2xl font-black text-foreground">₹{order.total}</div>
            </div>
         </div>
         
         <Link
          to="/orders"
          className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-secondary/40 py-4 text-sm font-black text-foreground active:scale-95 transition-transform"
        >
          ← VIEW ALL ORDERS
        </Link>
      </section>
    </div>
  );
}
