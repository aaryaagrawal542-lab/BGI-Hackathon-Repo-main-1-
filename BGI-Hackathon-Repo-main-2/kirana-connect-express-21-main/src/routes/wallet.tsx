import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/TopBar";
import { useApp } from "@/lib/store";
import { Coins, Wallet as WalletIcon, Gift, Users, Plus, ArrowDownLeft, ArrowUpRight, Share2 } from "lucide-react";

export const Route = createFileRoute("/wallet")({
  component: WalletPage,
});

function WalletPage() {
  const coins = useApp((s) => s.coins);
  const balance = useApp((s) => s.walletBalance);

  return (
    <div className="bg-[#fcfaf8] min-h-screen pb-24">
      <TopBar />
      <div className="px-4 pt-4 pb-6">
        <h1 className="text-2xl font-bold">Wallet & Rewards</h1>

        {/* Balance cards */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-gradient-to-br from-[#f97316] to-[#fb923c] p-4 text-white shadow-sm">
            <WalletIcon className="h-5 w-5 opacity-90" />
            <div className="mt-3 text-[11px] font-bold uppercase tracking-wider opacity-90">
              Wallet Balance
            </div>
            <div className="text-2xl font-extrabold">₹{balance}</div>
            <button className="mt-2 flex items-center gap-1 rounded-lg bg-white/20 px-2.5 py-1 text-xs font-bold">
              <Plus className="h-3 w-3" /> Add money
            </button>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[#f59e0b] to-[#fbbf24] p-4 shadow-sm">
            <Coins className="h-5 w-5" />
            <div className="mt-3 text-[11px] font-bold uppercase tracking-wider opacity-80">
              NearCart Coins
            </div>
            <div className="text-2xl font-extrabold">{coins}</div>
            <div className="mt-2 text-[11px] font-semibold opacity-80 bg-black/10 rounded-lg px-2 py-1 w-fit">
              1 coin = ₹1
            </div>
          </div>
        </div>

        {/* Coins progress bar */}
        <div className="mt-4 rounded-2xl bg-white border border-border/50 shadow-sm p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold">🪙 {coins} / 500 coins</span>
            <span className="text-xs text-muted-foreground">Redeem at ₹500</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-secondary overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#f97316] to-[#f59e0b] transition-all"
              style={{ width: `${Math.min((coins / 500) * 100, 100)}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Earn coins on every order. {Math.max(0, 500 - coins)} more coins to unlock ₹500 reward!
          </p>
        </div>

        {/* Promo cards */}
        <h2 className="mt-5 text-lg font-bold">Earn More</h2>
        <div className="mt-3 space-y-2.5">
          <PromoRow
            icon={Gift}
            tint="#fff7f0"
            iconColor="#f97316"
            title="Refer a friend → ₹100 each"
            sub="They sign up, you both earn instantly"
            badge="₹100"
          />
          <PromoRow
            icon={Share2}
            tint="#f0fdf4"
            iconColor="#10b981"
            title="Share & earn on each order"
            sub="Post your order, get 5 bonus coins"
            badge="5 coins"
          />
          <PromoRow
            icon={Users}
            tint="#eff6ff"
            iconColor="#3b82f6"
            title="Family grocery plan"
            sub="Auto-reorder monthly essentials"
            badge="20% off"
          />
        </div>

        <h2 className="mt-6 text-lg font-bold">Recent Activity</h2>
        <div className="mt-3 divide-y divide-border/40 rounded-2xl bg-white border border-border/50 shadow-sm overflow-hidden">
          <Activity type="in" title="Cashback on order ORD482911" amount={24} sub="2 days ago" />
          <Activity type="out" title="Used coins on ORD471290" amount={50} sub="5 days ago" />
          <Activity type="in" title="Welcome bonus" amount={150} sub="When you joined" />
          <Activity type="in" title="Referral reward — Amit joined" amount={100} sub="2 weeks ago" />
        </div>
      </div>
    </div>
  );
}

function PromoRow({
  icon: Icon, tint, iconColor, title, sub, badge,
}: {
  icon: React.ComponentType<{ className?: string }>;
  tint: string;
  iconColor: string;
  title: string;
  sub: string;
  badge: string;
}) {
  return (
    <button className="flex w-full items-center gap-3 rounded-2xl bg-white border border-border/50 shadow-sm p-4 text-left active:scale-[0.99] transition-transform">
      <div
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
        style={{ background: tint }}
      >
        <Icon className="h-5 w-5" style={{ color: iconColor }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-bold truncate">{title}</div>
        <div className="text-[11px] text-muted-foreground mt-0.5">{sub}</div>
      </div>
      <span className="shrink-0 rounded-full bg-[#f97316]/10 px-2.5 py-1 text-xs font-bold text-[#f97316]">
        {badge}
      </span>
    </button>
  );
}

function Activity({ type, title, amount, sub }: { type: "in" | "out"; title: string; amount: number; sub: string }) {
  const isIn = type === "in";
  const Icon = isIn ? ArrowDownLeft : ArrowUpRight;
  return (
    <div className="flex items-center gap-3 p-4">
      <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${isIn ? "bg-[#f0fdf4] text-[#10b981]" : "bg-red-50 text-red-400"}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold">{title}</div>
        <div className="text-[11px] text-muted-foreground mt-0.5">{sub}</div>
      </div>
      <div className={`text-sm font-bold shrink-0 ${isIn ? "text-[#10b981]" : "text-red-400"}`}>
        {isIn ? "+" : "−"}₹{amount}
      </div>
    </div>
  );
}
