import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { EmptyState } from "@/components/PageHeader";
import { productById, shopById, productsByCategory } from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";
import { ShieldCheck, Truck, RotateCcw, ChevronLeft, Star, Minus, Plus, ShoppingCart, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/product/$productId")({
  loader: ({ params }) => {
    const product = productById(params.productId);
    if (!product) throw notFound();
    const shop = shopById(product.shopId)!;
    return { product, shop };
  },
  notFoundComponent: () => (
    <EmptyState emoji="📦" title="Product not found" actionLabel="Go home" actionTo="/" />
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product, shop } = Route.useLoaderData();
  const cart = useApp((s) => s.cart);
  const addToCart = useApp((s) => s.addToCart);
  const setQty = useApp((s) => s.setQty);
  const navigate = useNavigate();
  const inCart = cart.find((c) => c.productId === product.id);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const similar = productsByCategory(product.categoryId).filter((p) => p.id !== product.id).slice(0, 4);
  const totalCartItems = cart.reduce((a, c) => a + c.qty, 0);

  return (
    <div className="bg-[#fcfaf8] min-h-screen pb-28">
      {/* Custom header */}
      <header className="sticky top-0 z-30 bg-white border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => navigate({ to: -1 as never })}
            className="grid h-9 w-9 place-items-center rounded-full bg-secondary/80"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="font-bold">Product Details</span>
          <Link
            to="/cart"
            className="relative grid h-9 w-9 place-items-center rounded-full bg-secondary/80"
          >
            <ShoppingCart className="h-4.5 w-4.5" />
            {totalCartItems > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-[#f97316] px-1 text-[10px] font-bold text-white">
                {totalCartItems}
              </span>
            )}
          </Link>
        </div>
      </header>

      {/* Product image */}
      <div className="relative bg-white">
        <div className="mx-auto aspect-square max-h-72 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain mix-blend-multiply p-6"
          />
        </div>
        {discount > 0 && (
          <div className="absolute top-4 left-4 rounded-xl bg-[#f97316] px-3 py-1 text-[13px] font-extrabold text-white shadow-sm">
            {discount}% OFF
          </div>
        )}
      </div>

      <div className="px-4 pt-4">
        {/* Name, unit, price */}
        <div className="rounded-2xl bg-white border border-border/50 shadow-sm p-4 overflow-hidden relative">
          <div className="text-xs text-muted-foreground font-medium">{product.unit}</div>
          <h1 className="mt-1 text-xl font-extrabold leading-tight">{product.name}</h1>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl font-extrabold text-foreground">₹{product.price}</div>
              {product.mrp > product.price && (
                <div className="text-base text-muted-foreground line-through font-medium opacity-60">₹{product.mrp}</div>
              )}
            </div>

            {/* Inline Add Button */}
            <div className="shrink-0">
              {inCart ? (
                <div className="flex items-center gap-3 rounded-xl bg-[#f97316] p-1 shadow-md shadow-[#f97316]/20">
                  <button
                    onClick={() => setQty(product.id, inCart.qty - 1)}
                    className="grid h-8 w-8 place-items-center text-white active:scale-90 transition-transform"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-4 text-center text-sm font-black text-white">{inCart.qty}</span>
                  <button
                    onClick={() => setQty(product.id, inCart.qty + 1)}
                    className="grid h-8 w-8 place-items-center text-white active:scale-90 transition-transform"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    addToCart(product.id);
                    toast.success("Added to cart");
                  }}
                  className="rounded-xl border-2 border-[#f97316] bg-[#f97316]/5 px-6 py-2 text-sm font-black text-[#f97316] shadow-sm active:scale-95 transition-all"
                >
                  ADD
                </button>
              )}
            </div>
          </div>

          {/* AS REQUESTED: Process Order shortcut directly under amount */}
          {inCart && (
            <button
              onClick={() => navigate({ to: "/checkout" })}
              className="mt-4 flex w-full items-center justify-between rounded-xl bg-[#f97316] px-4 py-3.5 text-white shadow-lg shadow-[#f97316]/20 animate-in slide-in-from-top-2 duration-300"
            >
              <span className="text-[11px] font-black uppercase tracking-widest">Process the Order</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {/* Savings highlight */}
          {product.mrp > product.price && !inCart && (
            <div className="mt-2 text-[13px] font-semibold text-[#10b981]">
              You save ₹{product.mrp - product.price} on this item 🎉
            </div>
          )}

          {/* Rating row */}
          <div className="mt-3 flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg bg-[#f0fdf4] px-2 py-1">
              <Star className="h-3.5 w-3.5 fill-[#059669] text-[#059669]" />
              <span className="text-[13px] font-bold text-[#059669]">4.5</span>
            </div>
            <span className="text-xs text-muted-foreground">124 ratings</span>
          </div>
        </div>

        {/* Shop card */}
        <Link
          to="/shop/$shopId"
          params={{ shopId: shop.id }}
          className="mt-3 flex items-center gap-3 rounded-2xl bg-white border border-border/50 shadow-sm p-4 active:scale-[0.99]"
        >
          <div className="h-12 w-12 shrink-0 rounded-xl overflow-hidden border border-border/30">
            <img src={shop.image} alt={shop.name} className="h-full w-full object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-sm font-bold">
              <span className="truncate">{shop.name}</span>
              {shop.verified && <ShieldCheck className="h-4 w-4 text-[#10b981] shrink-0" />}
            </div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">
              {shop.distanceKm} km away • {shop.etaMin} min delivery
            </div>
          </div>
          <span className="shrink-0 text-xs font-bold text-[#f97316]">Visit →</span>
        </Link>

        {/* USP features */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Feature icon={Truck} label={`${shop.etaMin} min delivery`} color="#f97316" />
          <Feature icon={ShieldCheck} label="Verified shop" color="#10b981" />
          <Feature icon={RotateCcw} label="Easy returns" color="#3b82f6" />
        </div>

        {/* About */}
        <div className="mt-3 rounded-2xl bg-white border border-border/50 shadow-sm p-4">
          <h3 className="text-sm font-bold">About this item</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Sourced fresh from <span className="font-semibold text-foreground">{shop.name}</span>, your trusted
            neighbourhood store. No dark stores, no warehouse markup — just the price your local kirana would charge.
          </p>
        </div>

        {/* Similar products */}
        {similar.length > 0 && (
          <div className="mt-5">
            <h3 className="mb-3 text-lg font-bold">You might also like</h3>
            <div className="grid grid-cols-2 gap-3">
              {similar.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky add to cart footer */}
      <div className="fixed inset-x-0 bottom-0 z-30 bg-white border-t border-border/50 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] safe-bottom">
        <div className="mx-auto max-w-md">
          {inCart ? (
            <button
              onClick={() => navigate({ to: "/checkout" })}
              className="flex w-full items-center justify-between rounded-2xl bg-[#f97316] px-5 py-4 font-black text-white shadow-xl shadow-[#f97316]/20 active:scale-[0.98] transition-all"
            >
              <div className="flex flex-col items-start">
                 <span className="text-base leading-none">₹{product.price * inCart.qty}</span>
                 <span className="text-[10px] uppercase tracking-widest opacity-80 mt-1">{inCart.qty} Item in cart</span>
              </div>
              <div className="flex items-center gap-1 text-sm uppercase tracking-widest">
                 Process Order <ArrowRight className="h-4 w-4" />
              </div>
            </button>
          ) : (
            <button
              onClick={() => {
                addToCart(product.id);
                toast.success(`${product.name} added to cart!`);
              }}
              className="flex w-full items-center justify-between rounded-2xl bg-[#f97316] px-5 py-4 text-white shadow-xl shadow-[#f97316]/20 active:scale-[0.98] transition-all"
            >
              <span className="text-[15px] font-extrabold">₹{product.price}</span>
              <span className="text-sm font-black uppercase tracking-widest">Add to Cart +</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Feature({
  icon: Icon,
  label,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  color: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5 rounded-2xl bg-white border border-border/50 p-3 text-center shadow-sm">
      <div
        className="grid h-9 w-9 place-items-center rounded-xl"
        style={{ background: `${color}15` }}
      >
        <Icon className="h-4 w-4" style={{ color }} />
      </div>
      <span className="text-[10px] font-bold leading-tight">{label}</span>
    </div>
  );
}
