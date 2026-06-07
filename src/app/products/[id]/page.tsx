import Image from 'next/image';
import { getProductById } from '@/lib/products';
import { notFound } from 'next/navigation';

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-black text-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative aspect-[3/4] bg-zinc-900 overflow-hidden">
            <Image
              src={product.id === 'VTX-001' ? '/images/products/white-tshirt-white-bg.png' : 
                   product.id === 'VTX-002' ? '/images/products/black-hoodie-white-bg.png' :
                   '/images/lifestyle/joggers-lifestyle.png'}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <h2 className="text-xs uppercase tracking-[0.3em] text-blue-500 font-bold mb-2">{product.category} / {product.subcategory}</h2>
              <h1 className="text-4xl font-black tracking-tighter uppercase mb-4">{product.name}</h1>
              <p className="text-2xl text-white font-light">${product.retail_price}</p>
            </div>

            <div className="mb-8">
              <h3 className="text-xs uppercase tracking-widest font-bold mb-3 text-gray-400">Description</h3>
              <p className="text-gray-300 leading-relaxed">{product.description}</p>
            </div>

            <div className="mb-8">
              <h3 className="text-xs uppercase tracking-widest font-bold mb-3 text-gray-400">Select Size</h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button 
                    key={size}
                    className="w-12 h-12 border border-white/20 flex items-center justify-center text-sm font-bold hover:bg-white hover:text-black transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-xs uppercase tracking-widest font-bold mb-3 text-gray-400">Color: {product.colors[0]}</h3>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button 
                    key={color}
                    className="px-4 py-2 border border-white/20 text-xs font-bold uppercase tracking-widest hover:border-white transition-colors"
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white py-5 text-sm font-bold uppercase tracking-[0.2em] hover:bg-blue-700 transition-colors mb-4">
              Add to Bag
            </button>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-white/10 p-4">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-1">Shipping</h4>
                <p className="text-xs">{product.shipping_days_estimate} Days Delivery</p>
              </div>
              <div className="border border-white/10 p-4">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-1">Returns</h4>
                <p className="text-xs">14 Day Return Policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
