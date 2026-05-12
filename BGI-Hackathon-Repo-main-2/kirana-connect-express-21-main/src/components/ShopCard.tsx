import { Link } from "@tanstack/react-router";
import { Star, Clock, ShieldCheck } from "lucide-react";
import type { Shop } from "@/lib/mock-data";
import { useShopStatus } from "@/hooks/useShopStatus";

export function ShopCard({ shop }: { shop: Shop }) {
  const { isOpen, closeReason } = useShopStatus(shop.id, shop.isOpen);

  return (
    <Link
      to={isOpen ? `/shop/${shop.id}` : "#"}
      onClick={(e) => {
        if (!isOpen) {
          e.preventDefault();
        }
      }}
      className={`flex flex-col overflow-hidden rounded-[20px] bg-white border border-border/50 shadow-sm block w-full ${!isOpen ? 'opacity-75' : ''}`}
    >
      <div className="relative h-36 w-full bg-secondary">
        <img src={shop.image} alt={shop.name} className={`h-full w-full object-cover brightness-75 ${!isOpen ? 'grayscale-[50%]' : ''}`} />
        {isOpen ? (
          <div className="absolute top-3 right-3 rounded-md bg-[#059669] px-2 py-0.5 text-[10px] font-extrabold text-white tracking-wider shadow-sm">
            OPEN
          </div>
        ) : (
          <div className="absolute top-3 right-3 rounded-md bg-destructive px-2 py-0.5 text-[10px] font-extrabold text-white tracking-wider shadow-sm">
            CLOSED: {closeReason?.toUpperCase() || "UNAVAILABLE"}
          </div>
        )}
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-[17px] font-bold drop-shadow-md">{shop.name}</h3>
            {shop.verified && <ShieldCheck className="h-4 w-4 shrink-0 text-[#10b981] fill-white drop-shadow-md" />}
          </div>
          <div className="mt-0.5 text-xs opacity-90 drop-shadow-md truncate">
            {shop.address}
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-between p-3.5 text-[13px] font-medium text-muted-foreground">
        <span className="flex items-center gap-1 text-[#f59e0b]">
          <Star className="h-4 w-4 fill-current" /> {shop.rating} <span className="text-muted-foreground opacity-60">({Math.floor(Math.random() * 200) + 100})</span>
        </span>
        <span>{shop.distanceKm} km</span>
        <span className="text-[#10b981] font-bold">{shop.etaMin} min</span>
        <span>₹19 delivery</span>
      </div>
    </Link>
  );
}
