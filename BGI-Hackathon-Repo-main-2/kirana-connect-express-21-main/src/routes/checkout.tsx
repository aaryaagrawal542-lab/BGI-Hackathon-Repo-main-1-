import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { EmptyState } from "@/components/PageHeader";
import { useApp, cartTotals } from "@/lib/store";
import { useState } from "react";
import { MapPin, CreditCard, Banknote, Smartphone, Wallet, Zap, Check, ChevronLeft, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-store";
import { loadRazorpayScript } from "@/lib/razorpay";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
});

const PAY_OPTIONS = [
  { id: "UPI", label: "UPI", sub: "Pay via GPay, PhonePe, Paytm", icon: Smartphone, emoji: "📱" },
  { id: "Card", label: "Credit / Debit Card", sub: "Visa, Mastercard, Rupay", icon: CreditCard, emoji: "💳" },
  { id: "Wallet", label: "Wallet", sub: "Use your NearCart wallet", icon: Wallet, emoji: "👛" },
  { id: "COD", label: "Cash on Delivery", sub: "Pay when it arrives", icon: Banknote, emoji: "💵" },
] as const;

function CheckoutPage() {
  const cart = useApp((s) => s.cart);
  const addresses = useApp((s) => s.addresses);
  const placeOrder = useApp((s) => s.placeOrder);
  const clearCart = useApp((s) => s.clearCart);
  const addCoins = useApp((s) => s.addCoins);
  const navigate = useNavigate();
  const [pay, setPay] = useState<(typeof PAY_OPTIONS)[number]["id"]>("UPI");
  const [emergency, setEmergency] = useState(false);
  const [placing, setPlacing] = useState(false);

  const t = cartTotals(cart);
  const emergencyFee = emergency ? 25 : 0;
  const finalTotal = t.total + emergencyFee;
  const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0];

  if (cart.length === 0)
    return (
      <div>
        <EmptyState emoji="🛒" title="Cart is empty" actionLabel="Go shopping" actionTo="/" />
      </div>
    );

  const { user } = useAuth();
  const [showUpiModal, setShowUpiModal] = useState(false);
  const [upiRef, setUpiRef] = useState("");

  const processOrder = async (paymentDetails: any = null) => {
    setPlacing(true);
    try {
      const order = placeOrder({
        shopId: t.shop!.id,
        items: t.items.map(({ product, qty }) => ({
          productId: product.id,
          qty,
          price: product.price,
          name: product.name,
          emoji: product.emoji,
        })),
        subtotal: t.subtotal,
        deliveryFee: t.deliveryFee + emergencyFee,
        platformFee: t.platformFee,
        coinsUsed: 0,
        total: finalTotal,
        etaMin: emergency ? Math.max(8, (t.shop?.etaMin ?? 12) - 4) : t.shop?.etaMin ?? 12,
        address: defaultAddr,
        paymentMode: pay,
        riderName: "Vikas (4.9★)",
      });
      
      // Integrate with backend based on payment method
      if (pay === "Card" || pay === "Wallet") {
        const isLoaded = await loadRazorpayScript();
        if (!isLoaded) {
          toast.error("Razorpay SDK failed to load");
          setPlacing(false);
          return;
        }

        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/payments/create-order`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: order.id, amount: finalTotal, userId: user?.id, shopId: t.shop!.id })
        });
        const data = await res.json();

        const options = {
          key: 'rzp_test_mockkey123', // Demo key
          amount: data.rzpOrder.amount,
          currency: "INR",
          name: "Kirana Connect",
          description: "Grocery Order",
          order_id: data.rzpOrder.id,
          handler: async function (response: any) {
             const verifyRes = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/payments/verify`, {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({ ...response, paymentId: data.paymentId, orderId: order.id })
             });
             const verifyData = await verifyRes.json();
             if(verifyData.success) {
               finalizeOrder(order.id);
             } else {
               toast.error("Payment verification failed");
             }
          },
          prefill: {
            name: user?.name || "Customer",
            contact: user?.phone || "9999999999"
          },
          theme: { color: "#f97316" }
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.on('payment.failed', function (response: any) {
           toast.error(response.error.description);
           setPlacing(false);
        });
        rzp.open();

      } else if (pay === "UPI") {
        // Manual UPI flow API call
        await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/payments/manual-upi`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            orderId: order.id, amount: finalTotal, userId: user?.id, shopId: t.shop!.id, 
            upiId: "shop@ybl", screenshotUrl: upiRef 
          })
        });
        finalizeOrder(order.id);
      } else {
        // COD Flow
        finalizeOrder(order.id);
      }
    } catch (error) {
      toast.error("Failed to place order");
      setPlacing(false);
    }
  };

  const finalizeOrder = (orderId: string) => {
    addCoins(Math.round(finalTotal * 0.02));
    clearCart();
    setPlacing(false);
    navigate({ to: "/order/$orderId", params: { orderId: orderId } });
  };

  // This is the core order placement logic — DO NOT CHANGE
  const onPay = async () => {
    if (!defaultAddr) {
      toast.error("Add a delivery address first");
      return;
    }
    if (pay === "UPI" && !showUpiModal) {
      setShowUpiModal(true);
      return;
    }
    await processOrder();
  };

  return (
    <div className="bg-[#fcfaf8] min-h-screen pb-32">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-border/50">
        <div className="flex items-center gap-3 px-4 py-3">
          <Link to="/cart" className="grid h-9 w-9 place-items-center rounded-full bg-secondary/80">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <div>
            <div className="font-bold">Checkout</div>
            <div className="text-xs text-muted-foreground">{t.itemCount} items • {t.shop?.name ?? ""}</div>
          </div>
        </div>
      </header>

      <div className="space-y-3 px-4 pt-4">
        {/* Delivery Address */}
        <div className="rounded-2xl bg-white border border-border/50 shadow-sm p-4">
          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#fff7f0] shrink-0">
              <MapPin className="h-5 w-5 text-[#f97316]" fill="#f97316" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Deliver to
              </div>
              {defaultAddr ? (
                <>
                  <div className="text-sm font-bold mt-0.5">{defaultAddr.label}</div>
                  <div className="text-xs text-muted-foreground">
                    {defaultAddr.line}, {defaultAddr.city} - {defaultAddr.pincode}
                  </div>
                </>
              ) : (
                <div className="text-sm text-muted-foreground mt-0.5">No address added</div>
              )}
            </div>
            <Link to="/profile" className="shrink-0 text-xs font-bold text-[#f97316]">
              Change
            </Link>
          </div>
        </div>

        {/* Emergency delivery toggle */}
        <button
          onClick={() => setEmergency(!emergency)}
          className={`flex w-full items-center justify-between rounded-2xl border-2 p-4 text-left transition-all ${
            emergency ? "border-[#f97316] bg-[#fff7f0]" : "border-border/50 bg-white"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50">
              <Zap className="h-5 w-5 text-[#f97316]" />
            </div>
            <div>
              <div className="text-sm font-bold">⚡ Emergency delivery</div>
              <div className="text-[11px] text-muted-foreground">Skip the queue • +₹25</div>
            </div>
          </div>
          <div
            className={`grid h-6 w-6 place-items-center rounded-full border-2 transition-all ${
              emergency ? "border-[#f97316] bg-[#f97316] text-white" : "border-border"
            }`}
          >
            {emergency && <Check className="h-3.5 w-3.5" />}
          </div>
        </button>

        {/* Payment methods */}
        <div className="rounded-2xl bg-white border border-border/50 shadow-sm p-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-3">
            Payment method
          </div>
          <div className="space-y-2">
            {PAY_OPTIONS.map((p) => {
              const active = pay === p.id;
              const Icon = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => setPay(p.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border-2 p-3 text-left transition-all ${
                    active ? "border-[#f97316] bg-[#fff7f0]" : "border-border/40 bg-secondary/20"
                  }`}
                >
                  <div className={`grid h-9 w-9 place-items-center rounded-xl shrink-0 ${active ? "bg-[#f97316]" : "bg-secondary"}`}>
                    <Icon className={`h-4 w-4 ${active ? "text-white" : "text-foreground"}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold">{p.label}</div>
                    <div className="text-[11px] text-muted-foreground">{p.sub}</div>
                  </div>
                  <div
                    className={`grid h-5 w-5 place-items-center rounded-full border-2 shrink-0 ${
                      active ? "border-[#f97316] bg-[#f97316] text-white" : "border-border"
                    }`}
                  >
                    {active && <Check className="h-3 w-3" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bill summary */}
        <div className="rounded-2xl bg-white border border-border/50 shadow-sm p-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-3">
            Bill summary
          </div>
          <Row label="Item total" value={`₹${t.subtotal}`} />
          <Row label="Delivery fee" value={t.deliveryFee === 0 ? "FREE" : `₹${t.deliveryFee}`} />
          <Row label="Platform fee" value={`₹${t.platformFee}`} />
          {emergency && <Row label="⚡ Emergency surcharge" value={`₹${emergencyFee}`} />}
          <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-3">
            <span className="text-sm font-bold">Total</span>
            <span className="text-xl font-extrabold">₹{finalTotal}</span>
          </div>
        </div>

        {/* Coins info */}
        <div className="flex items-center gap-2 rounded-xl bg-[#fff7f0] border border-[#ffe5cc] px-3 py-2.5">
          <span className="text-base">🪙</span>
          <span className="text-xs font-semibold text-[#f97316]">
            You'll earn ~{Math.round(finalTotal * 0.02)} coins on this order!
          </span>
        </div>
      </div>

      {/* Sticky pay button */}
      <div className="fixed inset-x-0 bottom-0 z-30 bg-white border-t border-border/50 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] safe-bottom">
        <div className="mx-auto max-w-md">
          <button
            onClick={onPay}
            disabled={placing}
            className="flex w-full items-center justify-between rounded-2xl bg-[#f97316] px-5 py-4 font-bold text-white shadow-sm active:scale-[0.98] transition-all disabled:opacity-70"
          >
            <span className="text-base">₹{finalTotal}</span>
            <span className="text-sm">{placing ? "Placing order…" : `Place Order • ${pay}`}</span>
          </button>
        </div>
      </div>

      {/* Manual UPI Modal */}
      {showUpiModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center">
          <div className="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl animate-in slide-in-from-bottom-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-black">Manual UPI Payment</h3>
              <button onClick={() => setShowUpiModal(false)} className="rounded-full bg-secondary p-1">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-border rounded-2xl bg-secondary/20 mb-4">
              <div className="h-32 w-32 bg-white rounded-xl shadow-sm border border-border flex items-center justify-center text-muted-foreground mb-3">
                [ QR Code ]
              </div>
              <div className="text-sm font-bold text-foreground">UPI ID: shopkeeper@okaxis</div>
              <div className="text-xs text-muted-foreground mt-1">Scan or pay to this ID</div>
            </div>
            <div className="space-y-2 mb-6">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Reference No. / Screenshot URL</label>
              <input
                type="text"
                value={upiRef}
                onChange={(e) => setUpiRef(e.target.value)}
                placeholder="Enter UTR or Image Link"
                className="w-full rounded-xl border-2 border-border bg-secondary/30 px-4 py-3 text-sm focus:border-[#f97316] outline-none transition-colors"
              />
            </div>
            <button
              onClick={() => {
                if (!upiRef) return toast.error("Please provide reference number");
                setShowUpiModal(false);
                processOrder();
              }}
              className="w-full rounded-2xl bg-[#059669] py-4 text-sm font-bold text-white shadow-sm active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <Upload className="h-4 w-4" /> I have paid ₹{finalTotal}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
