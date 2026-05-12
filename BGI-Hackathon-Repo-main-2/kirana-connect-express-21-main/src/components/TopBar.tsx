import { Link } from "@tanstack/react-router";
import { ChevronDown, Search, MapPin } from "lucide-react";
import { useApp } from "@/lib/store";
import { Logo } from "@/components/Logo";
import { toast } from "sonner";

export function TopBar() {
  const location = useApp((s) => s.location);
  return (
    <header className="sticky top-0 z-30 bg-background text-foreground safe-top border-b border-border/50 backdrop-blur-md bg-white/80">
      <div className="px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Logo />

        {/* Location (Center) */}
        <button 
          onClick={() => toast.info("Location selector coming soon!")}
          className="flex flex-1 items-center justify-center gap-1 text-sm font-bold text-foreground active:scale-95 transition-transform"
        >
          <MapPin className="h-4 w-4 text-primary" fill="currentColor" />
          <span className="truncate max-w-[120px]">{location?.line ?? "Sector 7, Gurgaon"}</span>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </button>

        {/* Right Actions */}
        <Link
          to="/search"
          className="grid h-9 w-9 place-items-center rounded-full bg-secondary/80 hover:bg-secondary active:scale-90 transition-transform"
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}
