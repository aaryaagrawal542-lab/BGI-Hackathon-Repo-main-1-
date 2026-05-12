import { Link, useRouter } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";

export function PageHeader({
  title,
  subtitle,
  back = true,
  right,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
  right?: ReactNode;
}) {
  const router = useRouter();
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border/50 bg-white/80 backdrop-blur-md px-4 py-3 safe-top shadow-sm">
      {back ? (
        <button
          onClick={() => router.history.back()}
          className="grid h-9 w-9 place-items-center rounded-full bg-secondary/80 active:scale-90 transition-transform"
          aria-label="Back"
        >
          <ChevronLeft className="h-5 w-5 text-foreground" />
        </button>
      ) : null}
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-base font-extrabold text-foreground">{title}</h1>
        {subtitle && <div className="truncate text-[11px] font-medium text-muted-foreground">{subtitle}</div>}
      </div>
      {right}
    </header>
  );
}

export function EmptyState({
  emoji,
  title,
  subtitle,
  actionLabel,
  actionTo,
}: {
  emoji: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionTo?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 px-8 py-20 text-center">
      <div className="text-7xl mb-2 drop-shadow-lg">{emoji}</div>
      <div>
        <h3 className="text-xl font-black text-foreground">{title}</h3>
        {subtitle && <p className="mt-2 max-w-[240px] text-sm font-medium text-muted-foreground leading-relaxed">{subtitle}</p>}
      </div>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-4 rounded-2xl bg-[#f97316] px-8 py-3.5 text-sm font-black text-white shadow-lg shadow-[#f97316]/20 active:scale-95 transition-transform"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
