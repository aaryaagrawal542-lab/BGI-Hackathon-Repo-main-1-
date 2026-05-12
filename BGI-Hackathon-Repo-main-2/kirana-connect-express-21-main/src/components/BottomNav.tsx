import { Link, useLocation } from "@tanstack/react-router";
import { Home, Store, ShoppingCart, ClipboardList, User } from "lucide-react";
import { useApp } from "@/lib/store";

const tabs = [
  { to: "/", label: "Home", icon: Home, exact: true },
  { to: "/shops", label: "Shops", icon: Store },
  { to: "/cart", label: "Cart", icon: ShoppingCart, badge: "cart" as const },
  { to: "/orders", label: "Orders", icon: ClipboardList },
  { to: "/profile", label: "Profile", icon: User },
];

export function BottomNav() {
  const location = useLocation();
  const cartCount = useApp((s) => s.cart.reduce((a, c) => a + c.qty, 0));

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border/60 safe-bottom shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <div className="mx-auto flex max-w-md items-stretch justify-between px-1 pt-1 pb-1">
        {tabs.map((t) => {
          const active = t.exact
            ? location.pathname === t.to
            : location.pathname.startsWith(t.to);
          const Icon = t.icon;
          const badge = t.badge === "cart" && cartCount > 0 ? cartCount : null;
          return (
            <Link
              key={t.to}
              to={t.to}
              className="relative flex min-w-0 flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium"
            >
              <div
                className={`relative flex h-7 w-10 items-center justify-center rounded-full transition-all ${
                  active ? "bg-[#f97316]/10 text-[#f97316]" : "text-muted-foreground"
                }`}
              >
                <Icon
                  className="h-[20px] w-[20px]"
                  strokeWidth={active ? 2.5 : 1.8}
                />
                {badge !== null && (
                  <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-[#f97316] px-1 text-[10px] font-bold text-white">
                    {badge}
                  </span>
                )}
              </div>
              <span
                className={`transition-colors ${
                  active ? "text-[#f97316] font-bold" : "text-muted-foreground"
                }`}
              >
                {t.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
