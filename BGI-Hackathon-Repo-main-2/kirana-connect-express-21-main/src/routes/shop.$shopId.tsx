import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { EmptyState } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { shopById, productsByShop, CATEGORIES } from "@/lib/mock-data";
import { ShieldCheck, Star, Clock, MapPin, Phone, ChevronLeft } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/shop/$shopId")({
  loader: ({ params }) => {
    const shop = shopById(params.shopId);
    if (!shop) throw notFound();
    return { shop };
  },
  notFoundComponent: () => (
    <EmptyState emoji="🏪" title="Shop not found" actionLabel="Browse shops" actionTo="/shops" />
  ),
  component: ShopPage,
});

function ShopPage() {
  const { shop } = Route.useLoaderData();
  const products = productsByShop(shop.id);
  const cats = CATEGORIES.filter((c) => products.some((p) => p.categoryId === c.id));
  const [activeCat, setActiveCat] = useState<string>("all");
  const list = activeCat === "all" ? products : products.filter((p) => p.categoryId === activeCat);

  return (
    <div className="bg-[#fcfaf8] min-h-screen pb-24">
      {/* Custom back header */}
      <header className="sticky top-0 z-30 bg-white border-b border-border/50">
        <div className="flex items-center gap-3 px-4 py-3">
          <Link to="/shops" className="grid h-9 w-9 place-items-center rounded-full bg-secondary/80 shrink-0">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="font-bold truncate">{shop.name}</div>
            <div className="text-xs text-muted-foreground">{shop.etaMin} min • {shop.distanceKm} km</div>
          </div>
          <a
            href="tel:+919876543210"
            className="grid h-9 w-9 place-items-center rounded-full bg-[#f97316]/10 shrink-0"
          >
            <Phone className="h-4 w-4 text-[#f97316]" />
          </a>
        </div>
      </header>

      {/* Shop hero banner */}
      <div className="relative h-44 w-full overflow-hidden">
        <img src={shop.image} alt={shop.name} className="h-full w-full object-cover brightness-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        {/* Open/Closed badge */}
        {shop.isOpen ? (
          <div className="absolute top-3 right-3 rounded-md bg-[#059669] px-2.5 py-1 text-[11px] font-extrabold text-white">
            OPEN
          </div>
        ) : (
          <div className="absolute top-3 right-3 rounded-md bg-red-500 px-2.5 py-1 text-[11px] font-extrabold text-white">
            CLOSED
          </div>
        )}

        {/* Shop info overlay */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold drop-shadow-md">{shop.name}</h1>
            {shop.verified && <ShieldCheck className="h-5 w-5 text-[#10b981] shrink-0 drop-shadow-md" />}
          </div>
          <div className="mt-1 flex items-center gap-1 text-xs opacity-90">
            <MapPin className="h-3 w-3" /> {shop.address}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-black/30 backdrop-blur-sm px-2.5 py-1 text-[11px] font-bold">
              <Star className="h-3 w-3 fill-[#f59e0b] text-[#f59e0b]" /> {shop.rating}
            </span>
            <span className="flex items-center gap-1 rounded-full bg-black/30 backdrop-blur-sm px-2.5 py-1 text-[11px] font-bold">
              <Clock className="h-3 w-3" /> {shop.etaMin} min
            </span>
            <span className="flex items-center gap-1 rounded-full bg-black/30 backdrop-blur-sm px-2.5 py-1 text-[11px] font-bold">
              <MapPin className="h-3 w-3" /> {shop.distanceKm} km
            </span>
          </div>
        </div>
      </div>

      {/* Category filter chips */}
      <div className="sticky top-[58px] z-20 flex gap-2 overflow-x-auto bg-white border-b border-border/50 px-4 py-2.5 no-scrollbar shadow-sm">
        <Chip active={activeCat === "all"} onClick={() => setActiveCat("all")}>All</Chip>
        {cats.map((c) => (
          <Chip key={c.id} active={activeCat === c.id} onClick={() => setActiveCat(c.id)}>
            {c.emoji} {c.name}
          </Chip>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 gap-3 p-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {list.length === 0 && (
        <div className="px-4 py-12 text-center text-muted-foreground">
          <div className="text-4xl mb-3">🔍</div>
          <div className="font-semibold">No products in this category</div>
        </div>
      )}

      <div className="px-4 pb-6 text-center text-xs text-muted-foreground">
        Looking for something else?{" "}
        <Link to="/shops" className="font-bold text-[#f97316]">
          Browse other shops
        </Link>
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
        active
          ? "bg-[#f97316] text-white shadow-sm"
          : "bg-secondary text-foreground/80 border border-border/40"
      }`}
    >
      {children}
    </button>
  );
}
