import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/TopBar";
import { ShopCard } from "@/components/ShopCard";
import { SHOPS } from "@/lib/mock-data";

export const Route = createFileRoute("/shops")({
  component: ShopsPage,
});

function ShopsPage() {
  const sorted = [...SHOPS].sort((a, b) => a.distanceKm - b.distanceKm);
  return (
    <div className="bg-[#fcfaf8] min-h-screen pb-20">
      <TopBar />
      
      <div className="px-4 pt-4">
        <h1 className="text-2xl font-bold text-foreground">Nearby Shops</h1>
        
        {/* Filter Chips */}
        <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-2">
          <button className="shrink-0 rounded-full bg-[#f97316] px-4 py-1.5 text-[13px] font-bold text-white shadow-sm active:scale-95">
            All Shops
          </button>
          <button className="shrink-0 rounded-full border border-border bg-white px-4 py-1.5 text-[13px] font-semibold text-foreground active:scale-95">
            Open Now
          </button>
          <button className="shrink-0 rounded-full border border-border bg-white px-4 py-1.5 text-[13px] font-semibold text-foreground active:scale-95">
            Under 12 Min
          </button>
          <button className="shrink-0 rounded-full border border-border bg-white px-4 py-1.5 text-[13px] font-semibold text-foreground active:scale-95">
            Top Rated
          </button>
        </div>

        {/* Sort Controls */}
        <div className="mt-3 flex items-center gap-4 text-[13px]">
          <span className="text-muted-foreground font-medium">Sort by:</span>
          <button className="font-bold text-[#f97316] bg-[#f97316]/10 px-2 py-0.5 rounded">Distance</button>
          <button className="font-semibold text-muted-foreground">Rating</button>
          <button className="font-semibold text-muted-foreground">Delivery Time</button>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 mt-2">
        {sorted.map((s) => (
          <ShopCard key={s.id} shop={s} />
        ))}
      </div>
    </div>
  );
}
