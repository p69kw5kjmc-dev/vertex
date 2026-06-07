import Link from 'next/link';
import Image from 'next/image';
import { getFeaturedProducts } from '@/lib/products';

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/lifestyle/tshirt-lifestyle.png"
            alt="VERTEX Lifestyle"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 uppercase">
            Future <span className="text-blue-600">Standard</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto font-light">
            Premium streetwear curated for the next generation. Quality fabrics, perfect fits, and trend-forward designs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/products" 
              className="bg-white text-black px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
            >
              Shop Collection
            </Link>
            <Link 
              href="/products?category=tops" 
              className="border border-white text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
            >
              New Arrivals
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-xs uppercase tracking-[0.3em] text-blue-500 font-bold mb-2">The Drop</h2>
            <h3 className="text-4xl font-bold tracking-tighter uppercase">Featured Pieces</h3>
          </div>
          <Link href="/products" className="text-sm uppercase tracking-widest border-b border-white pb-1 hover:text-blue-500 hover:border-blue-500 transition-colors">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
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
      </section>
    </div>
  );
}
