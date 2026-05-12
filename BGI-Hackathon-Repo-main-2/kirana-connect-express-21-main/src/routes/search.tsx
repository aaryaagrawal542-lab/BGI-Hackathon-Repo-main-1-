import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS, CATEGORIES, SHOPS } from "@/lib/mock-data";
import { useState } from "react";
import { Search, ArrowLeft, Mic, X, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/search")({
  component: SearchPage,
});

const POPULAR_TAGS = ["Atta", "Milk", "Tomato", "Eggs", "Paneer", "Bread", "Onion", "Sugar", "Dal", "Rice"];

function SearchPage() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const results =
    q.trim().length === 0
      ? []
      : PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q.toLowerCase()) ||
            p.categoryId.toLowerCase().includes(q.toLowerCase())
        );

  const shopResults =
    q.trim().length === 0
      ? []
      : SHOPS.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="bg-[#fcfaf8] min-h-screen pb-24">
      {/* Search header */}
      <header className="sticky top-0 z-30 bg-white border-b border-border/50 px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate({ to: "/" })}
            className="grid h-9 w-9 place-items-center rounded-full bg-secondary/80 shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex flex-1 items-center gap-2 rounded-xl bg-secondary/60 border border-border/40 px-3 py-2.5">
            <Search className="h-4 w-4 text-muted-foreground shrink-0" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search groceries, fruits, shops..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
            />
            {q ? (
              <button onClick={() => setQ("")}>
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            ) : (
              <Mic className="h-4 w-4 text-muted-foreground shrink-0" />
            )}
          </div>
        </div>
      </header>

      <div className="px-4 pt-4">
        {q.trim().length === 0 ? (
          <>
            {/* Popular searches */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="h-4 w-4 text-[#f97316]" />
                <span className="text-sm font-bold">Popular searches</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {POPULAR_TAGS.map((t) => (
                  <button
                    key={t}
                    onClick={() => setQ(t)}
                    className="rounded-full bg-white border border-border/50 shadow-sm px-4 py-1.5 text-sm font-medium active:scale-95"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Browse categories */}
            <div className="mt-6">
              <div className="text-sm font-bold mb-3">Browse Categories</div>
              <div className="grid grid-cols-4 gap-3">
                {CATEGORIES.slice(0, 8).map((c) => (
                  <Link
                    key={c.id}
                    to="/category/$categoryId"
                    params={{ categoryId: c.id }}
                    className="flex flex-col items-center gap-1.5 active:scale-95"
                  >
                    <div className="h-16 w-16 rounded-2xl overflow-hidden border border-border/40 shadow-sm">
                      <img src={c.image} alt={c.name} className="h-full w-full object-cover" />
                    </div>
                    <span className="text-[11px] font-medium text-center leading-tight w-full truncate">{c.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </>
        ) : results.length === 0 && shopResults.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <div className="text-lg font-bold">No results for "{q}"</div>
            <p className="mt-2 text-sm text-muted-foreground">Try a different search term</p>
            <button
              onClick={() => setQ("")}
              className="mt-4 text-[#f97316] font-semibold text-sm"
            >
              Clear search
            </button>
          </div>
        ) : (
          <>
            {/* Shop results */}
            {shopResults.length > 0 && (
              <div className="mb-5">
                <div className="text-sm font-bold mb-3">Shops ({shopResults.length})</div>
                <div className="flex flex-col gap-2.5">
                  {shopResults.map((s) => (
                    <Link
                      key={s.id}
                      to="/shop/$shopId"
                      params={{ shopId: s.id }}
                      className="flex items-center gap-3 rounded-2xl bg-white border border-border/50 shadow-sm p-3"
                    >
                      <div className="h-12 w-12 rounded-xl overflow-hidden shrink-0">
                        <img src={s.image} alt={s.name} className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <div className="font-bold text-sm">{s.name}</div>
                        <div className="text-xs text-muted-foreground">{s.address}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Product results */}
            {results.length > 0 && (
              <>
                <div className="text-sm font-bold mb-3">Products ({results.length})</div>
                <div className="grid grid-cols-2 gap-3 pb-6">
                  {results.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
