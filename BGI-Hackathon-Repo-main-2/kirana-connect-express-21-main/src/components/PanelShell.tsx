import { Link, useLocation, Outlet } from "@tanstack/react-router";
import type { ReactNode, ComponentType } from "react";
import { ChevronLeft } from "lucide-react";

export type PanelTab = {
  to: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
};

export function PanelShell({
  title,
  subtitle,
  accent,
  tabs,
  topRight,
  children,
}: {
  title: string;
  subtitle?: string;
  accent: string; // tailwind bg class
  tabs: PanelTab[];
  topRight?: ReactNode;
  children?: ReactNode;
}) {
  const location = useLocation();
  return (
    <div className="flex min-h-screen flex-col bg-[#fcfaf8]">
      <header className={`${accent} px-4 pb-14 pt-4 text-white relative overflow-hidden`}>
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Link to="/" className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider opacity-80 hover:opacity-100 transition-opacity">
                <ChevronLeft className="h-3 w-3" /> NearCart Home
              </Link>
              <h1 className="mt-2 truncate text-2xl font-black leading-tight drop-shadow-md">{title}</h1>
              {subtitle && <div className="truncate text-xs font-medium opacity-90 drop-shadow-sm mt-0.5">{subtitle}</div>}
            </div>
            {topRight}
          </div>
        </div>
        {/* Decorative circles */}
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
        <div className="absolute -right-2 -bottom-8 h-20 w-20 rounded-full bg-white/10" />
      </header>

      <div className="flex-1 -mt-6 relative z-20 bg-[#fcfaf8] rounded-t-[2.5rem] px-1 pb-24">
        {children ?? <Outlet />}
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-30 mx-auto max-w-md border-t border-border/40 bg-white/80 backdrop-blur-md safe-bottom shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <div className="flex items-stretch justify-between px-1 pt-1.5 pb-1">
          {tabs.map((t) => {
            const active =
              t.to === tabs[0].to
                ? location.pathname === t.to
                : location.pathname.startsWith(t.to);
            const Icon = t.icon;
            return (
              <Link
                key={t.to}
                to={t.to}
                className="flex min-w-0 flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium transition-all"
              >
                <div
                  className={`relative flex h-7 w-10 items-center justify-center rounded-full transition-all ${
                    active ? "bg-[#f97316]/10 text-[#f97316]" : "text-muted-foreground"
                  }`}
                >
                  <Icon className="h-[20px] w-[20px]" strokeWidth={active ? 2.5 : 1.8} />
                </div>
                <span className={`transition-colors ${active ? "text-[#f97316] font-bold" : "text-muted-foreground"}`}>
                  {t.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function StatGrid({ items }: { items: { label: string; value: string; sub?: string; tint?: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map((s) => (
        <div key={s.label} className="rounded-2xl border border-border/40 bg-white p-4 shadow-sm active:scale-[0.98] transition-transform">
          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            {s.label}
          </div>
          <div className="mt-1 text-2xl font-black" style={s.tint ? { color: s.tint } : undefined}>
            {s.value}
          </div>
          {s.sub && <div className="text-[11px] font-medium text-muted-foreground mt-0.5">{s.sub}</div>}
        </div>
      ))}
    </div>
  );
}

export function SectionHeading({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between px-4">
      <h2 className="text-base font-extrabold text-foreground">{title}</h2>
      {action}
    </div>
  );
}
