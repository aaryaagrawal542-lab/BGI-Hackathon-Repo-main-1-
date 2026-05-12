import { createFileRoute } from "@tanstack/react-router";
import { productsByShop } from "@/lib/mock-data";
import { Plus, Pencil, Search, Filter, MoreVertical, X, Image as ImageIcon, Check, Trash2, Camera } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/shopkeeper/products")({
  component: ShopProducts,
});

function ShopProducts() {
  const initialProducts = productsByShop("shop-1");
  const [products, setProducts] = useState(initialProducts);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);

  const handleSave = (updatedProduct: any) => {
    if (isAdding) {
      setProducts([{ ...updatedProduct, id: `p-${Date.now()}` }, ...products]);
      toast.success("Product added to catalog!");
    } else {
      setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
      toast.success("Product updated successfully!");
    }
    setEditingProduct(null);
    setIsAdding(false);
  };

  return (
    <div className="px-4 pt-6 pb-24 relative">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-black text-foreground">Product Catalog</h2>
        <div className="flex items-center gap-2">
           <button className="grid h-9 w-9 place-items-center rounded-xl bg-white border border-border/40 shadow-sm">
            <Search className="h-4.5 w-4.5 text-muted-foreground" />
          </button>
           <button className="grid h-9 w-9 place-items-center rounded-xl bg-white border border-border/40 shadow-sm">
            <Filter className="h-4.5 w-4.5 text-muted-foreground" />
          </button>
        </div>
      </div>

      <button 
        onClick={() => {
          setIsAdding(true);
          setEditingProduct({ name: "", unit: "", price: 0, mrp: 0, image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=200", inStock: true });
        }}
        className="mb-6 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#f97316]/30 bg-[#f97316]/5 py-4 text-sm font-black text-[#f97316] active:scale-[0.98] transition-transform shadow-sm"
      >
        <Plus className="h-4 w-4" /> Add New Product
      </button>

      <div className="space-y-3">
        {products.map((p) => (
          <div key={p.id} className="flex items-center gap-3 rounded-3xl border border-border/40 bg-white p-3 shadow-sm active:scale-[0.99] transition-transform">
            <div className="h-16 w-16 shrink-0 rounded-2xl bg-[#fcfaf8] border border-border/30 overflow-hidden relative group">
              <img src={p.image} alt={p.name} className="h-full w-full object-contain mix-blend-multiply p-2" />
              {!p.inStock && <div className="absolute inset-0 bg-white/60 flex items-center justify-center text-[8px] font-black text-red-600 uppercase">Out of Stock</div>}
            </div>
            
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="truncate text-sm font-extrabold text-foreground leading-tight">{p.name}</h3>
                  <div className="mt-0.5 text-[11px] font-bold text-muted-foreground">{p.unit}</div>
                </div>
                <button className="grid h-7 w-7 place-items-center rounded-lg bg-secondary/50 text-muted-foreground active:scale-90">
                  <MoreVertical className="h-3.5 w-3.5" />
                </button>
              </div>
              
              <div className="mt-2 flex items-end justify-between">
                <div>
                  <div className={`text-[10px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded w-fit mb-1 ${p.inStock ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'}`}>
                    {p.inStock ? 'In Stock' : 'Out of Stock'}
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-base font-black text-foreground">₹{p.price}</span>
                    {p.mrp > p.price && <span className="text-[11px] font-medium text-muted-foreground line-through">₹{p.mrp}</span>}
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setIsAdding(false);
                    setEditingProduct(p);
                  }}
                  className="flex items-center gap-1 rounded-xl bg-[#f97316]/10 px-3 py-1.5 text-[11px] font-bold text-[#f97316] active:scale-95 transition-transform"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit/Add Product Modal Overlay */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-[2px] animate-in fade-in">
          <div className="w-full max-w-md rounded-t-[2.5rem] bg-white p-6 shadow-2xl animate-in slide-in-from-bottom-full duration-300">
            <div className="flex items-center justify-between mb-6">
               <h3 className="text-xl font-black text-foreground">{isAdding ? 'Add New Product' : 'Edit Product'}</h3>
               <button 
                onClick={() => setEditingProduct(null)}
                className="grid h-10 w-10 place-items-center rounded-full bg-secondary active:scale-90"
               >
                 <X className="h-5 w-5" />
               </button>
            </div>

            <div className="space-y-5 overflow-y-auto max-h-[70vh] pb-6 no-scrollbar">
               {/* Photo Section as requested */}
               <div className="flex flex-col items-center">
                  <div className="relative h-28 w-28 rounded-3xl bg-secondary border-2 border-dashed border-border flex items-center justify-center overflow-hidden group">
                     {editingProduct.image ? (
                       <img src={editingProduct.image} className="h-full w-full object-contain mix-blend-multiply p-2" />
                     ) : (
                       <ImageIcon className="h-8 w-8 text-muted-foreground" />
                     )}
                     <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera className="h-6 w-6 text-white" />
                     </div>
                  </div>
                  <button className="mt-2 text-[10px] font-black text-[#f97316] uppercase tracking-widest">Change Photo</button>
               </div>

               <div className="space-y-4">
                  <Input label="Product Name" value={editingProduct.name} onChange={(v) => setEditingProduct({...editingProduct, name: v})} />
                  <div className="grid grid-cols-2 gap-4">
                     <Input label="Price (₹)" type="number" value={editingProduct.price} onChange={(v) => setEditingProduct({...editingProduct, price: Number(v)})} />
                     <Input label="MRP (₹)" type="number" value={editingProduct.mrp} onChange={(v) => setEditingProduct({...editingProduct, mrp: Number(v)})} />
                  </div>
                  <Input label="Weight/Unit (e.g. 500g, 1L)" value={editingProduct.unit} onChange={(v) => setEditingProduct({...editingProduct, unit: v})} />
                  
                  {/* Stock Status Toggle */}
                  <div className="pt-2">
                     <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3">Inventory Status</div>
                     <div className="grid grid-cols-2 gap-3">
                        <button 
                           onClick={() => setEditingProduct({...editingProduct, inStock: true})}
                           className={`flex items-center justify-center gap-2 rounded-2xl py-3 text-xs font-black transition-all ${editingProduct.inStock ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-secondary text-muted-foreground'}`}
                        >
                           {editingProduct.inStock && <Check className="h-4 w-4" />} In Stock
                        </button>
                        <button 
                           onClick={() => setEditingProduct({...editingProduct, inStock: false})}
                           className={`flex items-center justify-center gap-2 rounded-2xl py-3 text-xs font-black transition-all ${!editingProduct.inStock ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'bg-secondary text-muted-foreground'}`}
                        >
                           {!editingProduct.inStock && <Check className="h-4 w-4" />} Out of Stock
                        </button>
                     </div>
                  </div>
               </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-border/40">
               <button 
                  onClick={() => setEditingProduct(null)}
                  className="flex-1 rounded-2xl bg-secondary py-4 text-sm font-black text-foreground active:scale-95"
               >
                  Cancel
               </button>
               <button 
                  onClick={() => handleSave(editingProduct)}
                  className="flex-[2] rounded-2xl bg-[#f97316] py-4 text-sm font-black text-white shadow-xl shadow-[#f97316]/20 active:scale-95 transition-transform"
               >
                  Save Product Info
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }: any) {
   return (
      <div>
         <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">{label}</label>
         <input 
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="mt-1.5 w-full rounded-2xl border-2 border-border/40 bg-[#fcfaf8] px-4 py-3 text-sm font-bold text-foreground outline-none focus:border-[#f97316] transition-colors"
         />
      </div>
   );
}
