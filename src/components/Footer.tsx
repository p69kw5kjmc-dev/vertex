import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold tracking-tighter mb-4">VERTEX</h3>
            <p className="text-gray-400 max-w-xs text-sm leading-relaxed">
              Curated, trend-forward streetwear and contemporary fashion pieces — sourced from vetted suppliers, shipped direct.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/products" className="hover:text-white">All Collections</Link></li>
              <li><Link href="/products?category=tops" className="hover:text-white">Tops</Link></li>
              <li><Link href="/products?category=bottoms" className="hover:text-white">Bottoms</Link></li>
              <li><Link href="/products?category=accessories" className="hover:text-white">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-white">Shipping Policy</Link></li>
              <li><Link href="#" className="hover:text-white">Returns & Exchanges</Link></li>
              <li><Link href="#" className="hover:text-white">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-white">FAQ</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500 text-center md:text-left">© 2025 VERTEX. All rights reserved.</p>
          <div className="flex space-x-6">
             <span className="text-[10px] text-gray-500 uppercase tracking-widest">Obsidian Black</span>
             <span className="text-[10px] text-gray-500 uppercase tracking-widest">Electric Cobalt</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
