import { createFileRoute, notFound, Link, useNavigate } from "@tanstack/react-router";
import type { Product } from "@/lib/mock-data";
import { EmptyState } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, productsByCategory } from "@/lib/mock-data";
import { ChevronLeft, ShoppingCart, Search, Filter, Star, ArrowUpDown } from "lucide-react";
import { useApp } from "@/lib/store";
import { useState } from "react";

export const Route = createFileRoute("/category/$categoryId")({
  loader: ({ params }) => {
    const cat = CATEGORIES.find((c) => c.id === params.categoryId);
    if (!cat) throw notFound();
    return { category: cat, products: productsByCategory(cat.id) };
  },
  notFoundComponent: () => <EmptyState emoji="📂" title="Category not found" actionLabel="Home" actionTo="/" />,
  component: CategoryPage,
});

function CategoryPage() {
  const { category, products } = Route.useLoaderData();
  const navigate = useNavigate();
  const cart = useApp((s) => s.cart);
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  
  const [activeFilter, setActiveFilter] = useState("Popular");

  return (
    <div className="bg-[#fcfaf8] min-h-screen pb-20">
      {/* Custom Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-border/50 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate({ to: "/" })}
              className="grid h-9 w-9 place-items-center rounded-full bg-secondary/80 shrink-0"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex flex-col">
              <h1 className="text-base font-bold text-foreground leading-tight">{category.name}</h1>
              <span className="text-[11px] text-muted-foreground font-medium">{products.length} items nearby</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/search" className="grid h-9 w-9 place-items-center rounded-full bg-secondary/80">
              <Search className="h-4.5 w-4.5" />
            </Link>
            <Link to="/cart" className="relative grid h-9 w-9 place-items-center rounded-full bg-secondary/80">
              <ShoppingCart className="h-4.5 w-4.5" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-[#f97316] px-1 text-[10px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Dynamic Filters as requested */}
        <div className="flex gap-2 overflow-x-auto px-4 py-2.5 no-scrollbar bg-[#fcfaf8]/50 backdrop-blur-sm">
           <FilterChip 
              icon={<Filter className="h-3 w-3" />} 
              label="Filters" 
              active={false} 
           />
           <FilterChip 
              label="Rating 4.0+" 
              active={activeFilter === "Rating"} 
              onClick={() => setActiveFilter("Rating")}
           />
           <FilterChip 
              label="Price: Low to High" 
              active={activeFilter === "Price"} 
              onClick={() => setActiveFilter("Price")}
           />
           <FilterChip 
              label="Under 500g" 
              active={activeFilter === "Weight"} 
              onClick={() => setActiveFilter("Weight")}
           />
           <FilterChip 
              label="Top Brands" 
              active={activeFilter === "Brand"} 
              onClick={() => setActiveFilter("Brand")}
           />
           <FilterChip 
              label="Organic" 
              active={activeFilter === "Type"} 
              onClick={() => setActiveFilter("Type")}
           />
        </div>
      </header>

      {/* Category Hero Banner */}
      <section className="px-4 pt-4">
        <div 
          className="relative overflow-hidden rounded-[2rem] h-32 flex items-center px-6 shadow-sm border border-border/40"
          style={{ backgroundColor: category.color || '#fff7f0' }}
        >
          <div className="relative z-10">
            <h2 className="text-xl font-extrabold text-foreground">{category.name}</h2>
            <p className="text-[11px] font-bold text-muted-foreground mt-1 max-w-[150px]">Fresh & handpicked from your nearest local shops</p>
          </div>
          <div className="absolute right-[-10px] bottom-[-10px] w-32 h-32 rotate-12 opacity-90">
            <img src={category.image} alt={category.name} className="w-full h-full object-cover rounded-2xl border-4 border-white shadow-lg" />
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-black uppercase tracking-widest text-muted-foreground">Showing Results</h2>
          <button className="flex items-center gap-1 text-[11px] font-black text-[#f97316] bg-[#f97316]/10 px-2.5 py-1 rounded-lg">
            <ArrowUpDown className="h-3 w-3" /> Sort: {activeFilter}
          </button>
        </div>
        
        {products.length === 0 ? (
          <div className="py-20">
            <EmptyState emoji="📭" title="Nothing here yet" subtitle="No shops near you stock this category." />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 pb-10">
            {products.map((p: Product) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterChip({ label, active, onClick, icon }: any) {
   return (
      <button 
         onClick={onClick}
         className={`flex items-center gap-1.5 shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-bold border transition-all active:scale-95 ${
            active 
               ? "bg-[#f97316] border-[#f97316] text-white shadow-md shadow-[#f97316]/20" 
               : "bg-white border-border/60 text-muted-foreground hover:border-border"
         }`}
      >
         {icon}
         {label}
      </button>
   );
}
