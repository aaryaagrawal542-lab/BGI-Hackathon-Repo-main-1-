import { createFileRoute, Link } from "@tanstack/react-router";
import { TopBar } from "@/components/TopBar";
import { useApp } from "@/lib/store";
import { useAuth } from "@/lib/auth-store";
import {
  ChevronRight, MapPin, HelpCircle, Bell, Crown,
  ShieldCheck, Store, Bike, LogOut, Phone, Coins, Star,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const authUser = useAuth((s) => s.user);
  const { toggleNotification } = useAuth();
  const addresses = useApp((s) => s.addresses);
  const orders = useApp((s) => s.orders);
  const coins = useApp((s) => s.coins);

  const initial = authUser?.name?.[0]?.toUpperCase() ?? "G";

  return (
    <div className="bg-[#fcfaf8] min-h-screen pb-24">
      <TopBar />
      <div className="px-4 pt-4 pb-6">

        {/* Profile card */}
        <div className="rounded-3xl bg-gradient-to-br from-[#f97316] to-[#fb923c] p-6 text-white shadow-xl shadow-[#f97316]/20">
          <div className="flex items-center gap-5">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 text-2xl font-black border-2 border-white/40 shrink-0">
              {initial}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xl font-black truncate">{authUser?.name ?? "Guest User"}</div>
              <div className="text-sm font-bold opacity-90 truncate">{authUser?.phone ?? "+91 XXXXXXXXXX"}</div>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex items-center gap-1 rounded-lg bg-white/20 px-2 py-0.5 text-[10px] font-black uppercase">
                  <Coins className="h-3 w-3" /> {coins} coins
                </div>
                <div className="flex items-center gap-1 rounded-lg bg-white/20 px-2 py-0.5 text-[10px] font-black uppercase">
                  <Star className="h-3 w-3 fill-white" /> Premium
                </div>
              </div>
            </div>
            <Link to="/login" className="shrink-0 rounded-xl bg-white px-3 py-1.5 text-xs font-black text-[#f97316] shadow-sm active:scale-90 transition-transform">
              Edit
            </Link>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <StatCard label="Orders" value={orders.length} emoji="📦" />
          <StatCard label="Addresses" value={addresses.length} emoji="📍" />
          <StatCard label="Coins" value={coins} emoji="🪙" />
        </div>

        {/* My Account */}
        <Section title="My Account">
          <Item icon={MapPin} label="Saved addresses" sub={`${addresses.length} saved`} onClick={() => toast.info("Address manager coming soon!")} />
          <Item icon={Bell} label="Notifications" sub="Order updates, offers" onClick={() => toggleNotification()} />
          <Item icon={Phone} label="Call support" sub="Respond in <5 min" onClick={() => toast.success("Connecting to priority support...")} />
          <Item icon={Crown} label="Senior citizen mode" sub="Larger fonts, priority support" onClick={() => toast.success("Senior citizen mode enabled!")} />
        </Section>

        {/* Become a partner */}
        <Section title="Become a Partner">
          <Item icon={Store} label="Sell on NearCart" sub="Shopkeeper dashboard" to="/shopkeeper" />
          <Item icon={Bike} label="Deliver with us" sub="Earn ₹15k–25k / month" to="/rider" />
          <Item icon={ShieldCheck} label="Admin console" sub="Internal" to="/admin" />
        </Section>

        {/* Support */}
        <Section title="Support & Legal">
          <Item icon={HelpCircle} label="Help & FAQs" sub="We reply in <5 min" onClick={() => toast.info("FAQ portal opened")} />
          <Item icon={LogOut} label="Log out" sub="See you soon" to="/login" />
        </Section>

        <p className="mt-8 text-center text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-50">
          NearCart v1.0 — Hyperlocal. Trusted. Local. ❤️
        </p>
      </div>
    </div>
  );
}

function StatCard({ label, value, emoji }: { label: string; value: number | string; emoji: string }) {
  return (
    <div className="rounded-2xl bg-white border border-border/50 shadow-sm p-3 text-center active:scale-95 transition-transform">
      <div className="text-xl mb-1">{emoji}</div>
      <div className="text-lg font-black text-foreground">{value}</div>
      <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5">
      <div className="mb-2 px-1 text-[10px] font-black uppercase tracking-widest text-muted-foreground">{title}</div>
      <div className="divide-y divide-border/40 overflow-hidden rounded-[2rem] bg-white border border-border/50 shadow-sm">
        {children}
      </div>
    </div>
  );
}

function Item({
  icon: Icon, label, sub, to, onClick
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  sub?: string;
  to?: string;
  onClick?: () => void;
}) {
  const inner = (
    <div className="flex items-center gap-3 px-5 py-4 active:bg-secondary/20 transition-colors">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#fff7f0] shrink-0">
        <Icon className="h-5 w-5 text-[#f97316]" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-black text-foreground">{label}</div>
        {sub && (
          <div
            className="truncate text-[11px] font-bold text-muted-foreground mt-0.5"
            dangerouslySetInnerHTML={{ __html: sub }}
          />
        )}
      </div>
      <ChevronRight className="h-4 w-4 text-muted-foreground/40 shrink-0" />
    </div>
  );
  
  if (to) return <Link to={to}>{inner}</Link>;
  return <button onClick={onClick} className="w-full text-left outline-none">{inner}</button>;
}
