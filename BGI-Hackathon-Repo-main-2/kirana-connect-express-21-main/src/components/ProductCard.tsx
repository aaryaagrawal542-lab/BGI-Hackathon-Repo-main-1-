import { Plus, Minus, Store, ArrowRight } from "lucide-react";
import { useApp } from "@/lib/store";
import { productById, shopById, type Product } from "@/lib/mock-data";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const cart = useApp((s) => s.cart);
  const addToCart = useApp((s) => s.addToCart);
  const setQty = useApp((s) => s.setQty);
  const navigate = useNavigate();
  const inCart = cart.find((c) => c.productId === product.id);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  
  const shop = shopById(product.shopId);

  return (
    <div className="flex flex-col rounded-2xl border border-border/60 bg-white p-2.5 shadow-sm overflow-hidden h-full active:scale-[0.98] transition-transform">
      <Link to="/product/$productId" params={{ productId: product.id }} className="relative bg-secondary/30 rounded-xl overflow-hidden aspect-square block">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply" />
        {discount > 0 && (
          <span className="absolute left-0 top-0 rounded-br-lg bg-[#f97316] px-2 py-0.5 text-[10px] font-black text-white">
            {discount}% OFF
          </span>
        )}
      </Link>
      <div className="mt-2.5 flex flex-1 flex-col justify-between">
        <div>
          <div className="line-clamp-2 text-[13px] font-bold leading-tight text-foreground">{product.name}</div>
          <div className="mt-0.5 text-[10px] text-muted-foreground font-medium">{product.unit}</div>
        </div>
        
        <div className="mt-3 flex items-center justify-between gap-1">
          <div className="min-w-0">
            <div className="text-sm font-black text-foreground leading-none">₹{product.price}</div>
            {product.mrp > product.price && (
              <div className="text-[10px] text-muted-foreground line-through font-medium mt-0.5">₹{product.mrp}</div>
            )}
          </div>
          
          {inCart ? (
            <div className="flex items-center gap-1 rounded-lg bg-[#f97316] text-white p-0.5 shadow-md shadow-[#f97316]/20">
              <button
                className="grid h-6 w-6 place-items-center active:scale-95"
                onClick={(e) => { e.preventDefault(); setQty(product.id, inCart.qty - 1); }}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-4 text-center text-xs font-black">{inCart.qty}</span>
              <button
                className="grid h-6 w-6 place-items-center active:scale-95"
                onClick={(e) => { e.preventDefault(); setQty(product.id, inCart.qty + 1); }}
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              className="rounded-lg border-2 border-[#f97316] bg-white px-4 py-1 text-[11px] font-black text-[#f97316] active:scale-95 hover:bg-[#f97316]/5 transition-all shadow-sm"
              onClick={(e) => {
                e.preventDefault();
                addToCart(product.id);
                toast.success(`${product.name} added`);
              }}
            >
              ADD
            </button>
          )}
        </div>

        {/* AS REQUESTED: Show 'Process Order' link in card if items are in cart */}
        {inCart && (
          <button 
            onClick={(e) => {
               e.preventDefault();
               navigate({ to: "/checkout" });
            }}
            className="mt-2.5 flex items-center justify-center gap-1 rounded-lg bg-[#f97316]/10 py-1.5 text-[9px] font-black text-[#f97316] uppercase tracking-widest active:scale-95"
          >
            Process Order <ArrowRight className="h-3 w-3" />
          </button>
        )}

        {/* Shop Name Display */}
        {!inCart && (
          <div className="mt-2.5 pt-2 border-t border-border/40 flex items-center gap-1 text-[9px] font-bold text-muted-foreground truncate">
            <Store className="h-2.5 w-2.5 shrink-0" />
            <span className="truncate">{shop?.name || "Local Store"}</span>
          </div>
        )}
      </div>
    </div>
  );
}
