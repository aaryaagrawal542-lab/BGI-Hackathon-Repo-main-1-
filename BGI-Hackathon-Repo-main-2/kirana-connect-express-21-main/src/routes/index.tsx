import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { TopBar } from "@/components/TopBar";
import { ShopCard } from "@/components/ShopCard";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, SHOPS, PRODUCTS } from "@/lib/mock-data";
import { MapPin, Search, Mic } from "lucide-react";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NearCart — Local groceries delivered fast" },
    ],
  }),
  component: Home,
});

function Home() {
  const navigate = useNavigate();
  const location = useApp((s) => s.location);
  
  // Custom groupings for the UI
  const trending = PRODUCTS.slice(0, 4);
  const dairyEssentials = PRODUCTS.filter(p => p.categoryId === "dairy").slice(0, 4);
  const freshArrivals = PRODUCTS.filter(p => p.categoryId === "fruits" || p.categoryId === "vegetables").slice(0, 4);

  return (
    <div className="bg-[#fcfaf8] min-h-screen pb-20">
      <TopBar />

      {/* Header Delivery Info & Search */}
      <div className="px-4 pt-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs text-muted-foreground">Delivering to</div>
            <div className="mt-1 flex items-center gap-1.5 font-bold">
              <MapPin className="h-4 w-4 text-primary" fill="currentColor" />
              <span>{location?.line ?? "Sector 7, Gurgaon"}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-coin/20 px-3 py-1.5 text-sm font-bold">
            <span>🪙</span> 450
          </div>
        </div>

        <div 
          onClick={() => navigate({ to: "/search" })}
          className="mt-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm border border-border/50 cursor-text"
        >
          <Search className="h-5 w-5 text-muted-foreground" />
          <span className="flex-1 text-sm text-muted-foreground">Search groceries, fruits, shops...</span>
          <Mic className="h-5 w-5 text-muted-foreground" />
        </div>
      </div>

      {/* Banner */}
      <section className="mt-6 px-4">
        <div className="relative overflow-hidden rounded-2xl bg-[#fff7f0] p-5 shadow-sm border border-[#ffe5d0]">
          <div className="relative z-10 w-2/3">
            <h2 className="text-xl font-bold text-[#f97316]">50% OFF on First Order</h2>
            <p className="mt-1 text-sm text-muted-foreground">Use code: NEAR50</p>
            <Link 
              to="/shops"
              className="mt-3 inline-block rounded-lg bg-[#f97316] px-4 py-1.5 text-sm font-bold text-white shadow-sm active:scale-95 transition-transform"
            >
              Explore
            </Link>
          </div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 opacity-90">
            <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=300&q=80" alt="Groceries" className="w-full h-full object-cover rounded-tl-3xl opacity-0" />
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=300&q=80')] bg-cover bg-center rounded-tl-[40px] border-4 border-white shadow-md"></div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mt-8 px-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Categories</h2>
          <Link to="/search" className="text-sm font-semibold text-primary">
            See All
          </Link>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-y-4 gap-x-2">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to="/category/$categoryId"
              params={{ categoryId: c.id }}
              className="flex flex-col items-center gap-1.5 active:scale-95 group"
            >
              <div className="h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem] overflow-hidden rounded-2xl bg-secondary/50 shadow-sm border border-border/50 group-hover:shadow-md transition-shadow">
                <img src={c.image} alt={c.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-[10px] sm:text-[11px] font-medium leading-tight text-center w-full truncate">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Nearby Shops */}
      <section className="mt-8 pl-4 pr-0">
        <div className="mb-4 pr-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Nearby Shops</h2>
          <Link to="/shops" className="text-sm font-semibold text-primary">
            View All
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 pr-4 no-scrollbar">
          {SHOPS.map((s) => (
            <div key={s.id} className="w-[280px] md:w-[320px] shrink-0">
              <ShopCard shop={s} />
            </div>
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <section className="mt-4 pl-4 pr-0">
        <div className="mb-4 pr-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Trending Now</h2>
          <Link to="/search" className="text-sm font-semibold text-primary">
            See All
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 pr-4 no-scrollbar">
          {trending.map((p) => (
            <div key={p.id} className="w-[140px] md:w-[180px] shrink-0">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Dairy Essentials */}
      <section className="mt-4 pl-4 pr-0">
        <div className="mb-4 pr-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Dairy Essentials</h2>
          <Link to="/search" className="text-sm font-semibold text-primary">
            See All
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 pr-4 no-scrollbar">
          {dairyEssentials.map((p) => (
            <div key={p.id} className="w-[140px] md:w-[180px] shrink-0">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Fresh Arrivals */}
      <section className="mt-4 pl-4 pr-0">
        <div className="mb-4 pr-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Fresh Arrivals</h2>
          <Link to="/search" className="text-sm font-semibold text-primary">
            See All
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 pr-4 no-scrollbar">
          {freshArrivals.map((p) => (
            <div key={p.id} className="w-[140px] md:w-[180px] shrink-0">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
