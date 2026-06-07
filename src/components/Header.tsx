"use client";

import Link from "next/link";
import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-brand-black p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-black tracking-tighter text-brand-black uppercase">
              VERTEX
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/products" className="text-xs font-bold tracking-widest uppercase hover:text-brand-cobalt transition-colors">
              New Drops
            </Link>
            <Link href="/products?category=tops" className="text-xs font-bold tracking-widest uppercase hover:text-brand-cobalt transition-colors">
              Tops
            </Link>
            <Link href="/products?category=bottoms" className="text-xs font-bold tracking-widest uppercase hover:text-brand-cobalt transition-colors">
              Bottoms
            </Link>
            <Link href="/products?category=accessories" className="text-xs font-bold tracking-widest uppercase hover:text-brand-cobalt transition-colors">
              Accessories
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-brand-black p-2 hover:text-brand-cobalt transition-colors">
              <Search size={20} />
            </button>
            <Link href="/cart" className="text-brand-black p-2 hover:text-brand-cobalt transition-colors relative">
              <ShoppingBag size={20} />
              <span className="absolute top-1 right-1 bg-brand-cobalt text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                0
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 py-4 px-4 space-y-4">
          <Link href="/products" onClick={() => setIsMenuOpen(false)} className="block text-sm font-bold uppercase tracking-widest">New Drops</Link>
          <Link href="/products?category=tops" onClick={() => setIsMenuOpen(false)} className="block text-sm font-bold uppercase tracking-widest">Tops</Link>
          <Link href="/products?category=bottoms" onClick={() => setIsMenuOpen(false)} className="block text-sm font-bold uppercase tracking-widest">Bottoms</Link>
          <Link href="/products?category=accessories" onClick={() => setIsMenuOpen(false)} className="block text-sm font-bold uppercase tracking-widest">Accessories</Link>
        </div>
      )}
    </header>
  );
}
