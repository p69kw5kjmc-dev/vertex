import Link from "next/link";
import { ArrowLeft, Trash2, ShieldCheck } from "lucide-react";
import { getAllProducts } from "@/lib/products";

export default function CartPage() {
  const allProducts = getAllProducts();
  const mockCartItems = allProducts.slice(0, 2).map(p => ({
    ...p,
    quantity: 1,
    selectedSize: "L"
  }));

  const subtotal = mockCartItems.reduce((acc, item) => acc + item.retail_price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 15.00;
  const total = subtotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl font-black uppercase tracking-tighter italic">Your Bag</h1>
        <Link href="/products" className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-brand-grey hover:text-brand-black transition-colors group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>Continue Shopping</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-8">
          {mockCartItems.map((item) => (
            <div key={item.id} className="flex space-x-6 border-b border-gray-100 pb-8">
              <div className="w-24 h-32 md:w-32 md:h-40 bg-gray-100 flex-shrink-0 relative">
                <div className="absolute inset-0 flex items-center justify-center text-[8px] text-brand-grey uppercase tracking-widest text-center px-2 font-bold">
                  Image Preview
                </div>
              </div>
              
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-xs font-black uppercase tracking-widest text-brand-black">{item.name}</h3>
                    <button className="text-brand-grey hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="text-[10px] text-brand-grey uppercase tracking-widest font-bold mt-1">Size: {item.selectedSize}</p>
                </div>

                <div className="flex justify-between items-end">
                  <div className="flex items-center border border-gray-200">
                    <button className="px-3 py-1 text-xs font-bold hover:bg-gray-50">-</button>
                    <span className="px-3 py-1 text-[10px] font-black border-x border-gray-200">{item.quantity}</span>
                    <button className="px-3 py-1 text-xs font-bold hover:bg-gray-50">+</button>
                  </div>
                  <p className="text-xs font-black text-brand-black">${item.retail_price.toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="bg-gray-50 p-8 space-y-6">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-8">Order Summary</h2>
            
            <div className="space-y-4 text-[10px] uppercase tracking-widest font-bold">
              <div className="flex justify-between text-brand-grey">
                <span>Subtotal</span>
                <span className="text-brand-black">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-brand-grey">
                <span>Shipping</span>
                <span className="text-brand-black">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-brand-grey pt-4 border-t border-gray-200">
                <span className="text-brand-black">Total</span>
                <span className="text-brand-black text-lg font-black">${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full bg-brand-black text-brand-white py-5 text-xs font-black uppercase tracking-[0.2em] hover:bg-brand-cobalt transition-colors">
              Checkout
            </button>

            <div className="flex items-center justify-center space-x-2 text-[8px] uppercase tracking-widest font-black text-brand-grey mt-6">
              <ShieldCheck size={14} />
              <span>Secure Payment Powered by Stripe</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
