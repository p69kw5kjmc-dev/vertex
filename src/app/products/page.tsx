import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/lib/products';

export default function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const category = searchParams.category;
  const filteredProducts = category
    ? products.filter((p) => p.category.toLowerCase() === category.toLowerCase())
    : products;

  return (
    <div className="bg-black text-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-black tracking-tighter uppercase mb-4">
            {category ? category : 'All Collections'}
          </h1>
          <div className="flex flex-wrap gap-4 text-xs font-bold uppercase tracking-widest">
            <Link 
              href="/products" 
              className={`px-4 py-2 border ${!category ? 'bg-white text-black' : 'border-white/20 text-gray-400 hover:border-white hover:text-white'}`}
            >
              All
            </Link>
            <Link 
              href="/products?category=tops" 
              className={`px-4 py-2 border ${category === 'tops' ? 'bg-white text-black' : 'border-white/20 text-gray-400 hover:border-white hover:text-white'}`}
            >
              Tops
            </Link>
            <Link 
              href="/products?category=bottoms" 
              className={`px-4 py-2 border ${category === 'bottoms' ? 'bg-white text-black' : 'border-white/20 text-gray-400 hover:border-white hover:text-white'}`}
            >
              Bottoms
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {filteredProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`} className="group">
              <div className="relative aspect-[3/4] bg-zinc-900 overflow-hidden mb-4">
                <Image
                  src={product.id === 'VTX-001' ? '/images/products/white-tshirt-white-bg.png' : 
                       product.id === 'VTX-002' ? '/images/products/black-hoodie-white-bg.png' :
                       '/images/lifestyle/joggers-lifestyle.png'}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h4 className="text-sm font-bold tracking-tight uppercase group-hover:text-blue-500 transition-colors">{product.name}</h4>
              <p className="text-zinc-500 text-sm mt-1">${product.retail_price}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
