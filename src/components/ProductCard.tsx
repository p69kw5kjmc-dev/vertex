import Link from "next/link";
import { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
        {/* We don't have real images in the JSON yet, but we'll use placeholder or first image if exists */}
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-brand-grey text-xs uppercase tracking-widest font-bold">
            No Image
          </div>
        )}
        <div className="absolute bottom-4 left-4 right-4">
          <button className="w-full bg-brand-black text-brand-white py-3 text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Quick Add
          </button>
        </div>
      </div>
      <div className="mt-4 flex justify-between items-start">
        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-brand-black">
            {product.name}
          </h3>
          <p className="mt-1 text-[10px] text-brand-grey uppercase font-medium">
            {product.category}
          </p>
        </div>
        <p className="text-[10px] font-black text-brand-black">
          ${product.retail_price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}
