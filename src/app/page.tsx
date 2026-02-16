"use client";

import React, { useState, useEffect } from 'react';

// --- TYPES ---
type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
};

type CartItem = Product & {
  quantity: number;
};

export default function SaminaBukhariStore() {
  // --- STATE MANAGEMENT ---
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // --- SAMPLE DATA ---
  const products: Product[] = [
    { id: 1, name: "Royal Velvet Mink", price: 120, category: "Premium", image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Sherpa Fleece Cloud", price: 85, category: "Casual", image: "https://images.unsplash.com/photo-1543333309-844b95699713?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "Classic Woolen Throw", price: 150, category: "Bridal", image: "https://images.unsplash.com/photo-1615529151169-7b1ff50dc7f2?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Weighted Calm Blanket", price: 200, category: "New Arrival", image: "https://images.unsplash.com/photo-1520106093251-40899066601f?auto=format&fit=crop&q=80&w=800" },
    { id: 5, name: "Faux Fur Luxury", price: 180, category: "Premium", image: "https://images.unsplash.com/photo-1629079447841-d83b19997047?auto=format&fit=crop&q=80&w=800" },
    { id: 6, name: "Hand-Knitted Chunky", price: 95, category: "Casual", image: "https://images.unsplash.com/photo-1578320339911-7f730391054c?auto=format&fit=crop&q=80&w=800" },
    { id: 7, name: "Diamond Quilt Satin", price: 220, category: "Bridal", image: "https://images.unsplash.com/photo-1606131731447-3f0b6281ae3c?auto=format&fit=crop&q=80&w=800" },
    { id: 8, name: "Organic Cotton Snug", price: 75, category: "Kids", image: "https://images.unsplash.com/photo-1627311006927-440263640b3c?auto=format&fit=crop&q=80&w=800" },
  ];

  // --- ACTIONS ---
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-[#4A4238] font-sans selection:bg-[#E5D3C5]">
      
      {/* --- NAVBAR --- */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E5D3C5] px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <h1 className="text-3xl font-serif tracking-[0.2em] uppercase mb-4 text-[#8C7B6C]">Samina Bukhari</h1>
          <div className="flex flex-wrap justify-center gap-6 text-xs font-medium uppercase tracking-widest text-[#6B5E51]">
            <a href="#" className="hover:text-[#C5A386] transition">Home</a>
            <a href="#collections" className="hover:text-[#C5A386] transition">Collections</a>
            <a href="#products" className="hover:text-[#C5A386] transition">Shop All</a>
            <a href="#about" className="hover:text-[#C5A386] transition">About</a>
            <a href="#custom" className="hover:text-[#C5A386] transition">Custom Order</a>
            <button onClick={() => setIsCartOpen(true)} className="relative hover:text-[#C5A386]">
              Cart ({cart.length})
            </button>
            <button onClick={() => setIsAdminOpen(true)} className="hover:text-[#C5A386]">Admin</button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1528913122102-31e31ebcd077?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Blanket Hero" 
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative text-center text-white px-4">
          <p className="uppercase tracking-[0.5em] text-sm mb-4">The Winter Edit 2026</p>
          <h2 className="text-5xl md:text-7xl font-serif mb-8">Elegance in Every Layer</h2>
          <a href="#products" className="bg-white text-[#4A4238] px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-[#E5D3C5] transition duration-500">
            Shop Collection
          </a>
        </div>
      </section>

      {/* --- COLLECTIONS --- */}
      <section id="collections" className="py-20 px-6 max-w-7xl mx-auto">
        <h3 className="text-3xl font-serif text-center mb-16 italic">Curated Collections</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {["Bridal Set", "Party Warmers", "Casual Comfort", "Kids Softness", "New Arrivals"].map((cat, i) => (
            <div key={i} className="group relative h-80 overflow-hidden cursor-pointer">
              <img 
                src={`https://images.unsplash.com/photo-1511732351157-1865efda8b1a?auto=format&fit=crop&q=60&w=400&sig=${i}`} 
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                alt={cat}
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <span className="text-white uppercase tracking-widest text-sm font-semibold border-b border-white pb-1">{cat}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- PRODUCTS GRID --- */}
      <section id="products" className="py-20 bg-[#F9F6F2]">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-serif text-center mb-12">Our Signature Blankets</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="group bg-white p-4 shadow-sm hover:shadow-xl transition-all duration-300 relative">
                <div className="aspect-[4/5/] overflow-hidden mb-4 relative">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <button 
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-4 right-4 text-2xl"
                  >
                    {wishlist.includes(product.id) ? "❤️" : "♡"}
                  </button>
                </div>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">{product.category}</p>
                <h4 className="font-medium text-lg mb-2">{product.name}</h4>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-light text-[#8C7B6C]">${product.price}</span>
                  <div className="flex gap-2">
                    {['S', 'M', 'L'].map(s => <span key={s} className="text-[10px] border border-gray-200 px-1">{s}</span>)}
                  </div>
                </div>
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full mt-4 bg-[#4A4238] text-white py-3 text-xs uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition duration-300"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CUSTOM ORDER FORM --- */}
      <section id="custom" className="py-20 px-6 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-serif mb-6">Custom Design Request</h3>
            <p className="text-sm leading-relaxed mb-8 opacity-75">
              Need a specific size or a custom embroidery? Samina Bukhari offers bespoke winter solutions tailored to your bedroom aesthetic.
            </p>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }}>
              <input type="text" placeholder="Full Name" className="w-full border-b border-[#E5D3C5] py-2 focus:outline-none focus:border-[#4A4238]" required />
              <div className="flex gap-4">
                <input type="text" placeholder="Width (cm)" className="w-1/2 border-b border-[#E5D3C5] py-2 focus:outline-none focus:border-[#4A4238]" />
                <input type="text" placeholder="Length (cm)" className="w-1/2 border-b border-[#E5D3C5] py-2 focus:outline-none focus:border-[#4A4238]" />
              </div>
              <select className="w-full border-b border-[#E5D3C5] py-2 bg-transparent text-gray-500">
                <option>Select Fabric: Velvet Mink</option>
                <option>Select Fabric: Organic Wool</option>
                <option>Select Fabric: Heavy Fleece</option>
              </select>
              <textarea placeholder="Special Instructions" className="w-full border-b border-[#E5D3C5] py-2 focus:outline-none h-24" />
              <button className="bg-[#8C7B6C] text-white px-8 py-3 uppercase text-xs tracking-widest hover:bg-[#4A4238] transition">Submit Inquiry</button>
              {formSubmitted && <p className="text-green-600 text-xs italic">Thank you! We will contact you shortly.</p>}
            </form>
          </div>
          <div className="bg-[#E5D3C5]/20 p-8 rounded-full border border-dashed border-[#8C7B6C]/30 text-center">
             <img src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=60&w=400" className="rounded-full w-full grayscale opacity-80" alt="Craftsmanship" />
             <p className="mt-4 text-xs italic tracking-widest">Handcrafted Excellence</p>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800" alt="Samina Bukhari" className="z-10 relative" />
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#F9F6F2] -z-0/" />
          </div>
          <div>
            <h3 className="text-4xl font-serif mb-6">About Samina Bukhari</h3>
            <p className="text-gray-600 leading-loose mb-6">
              Founded on the belief that winters should be embraced with warmth and style, Samina Bukhari has been crafting premium blankets for over a decade. Every piece in our collection is meticulously selected for its texture, weight, and durability.
            </p>
            <p className="text-gray-600 leading-loose italic">
              "My mission is to transform every bedroom into a sanctuary of warmth."
            </p>
          </div>
        </div>
      </section>

      {/* --- REVIEWS & FAQ --- */}
      <section className="py-20 bg-[#F9F6F2]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-serif mb-16">Stories of Warmth</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white p-8 border border-[#E5D3C5]">
                <div className="flex justify-center text-[#C5A386] mb-4">★★★★★</div>
                <p className="text-sm italic mb-6">"The softest blanket I have ever owned. The quality of the mink is exceptional."</p>
                <p className="uppercase text-[10px] tracking-widest font-bold">— Customer Review {i}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- LOOKBOOK VIDEO --- */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-center font-serif text-3xl mb-12">Winter Campaign 2026</h3>
          <div className="aspect-video w-full bg-black">
            <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                title="Fashion Lookbook"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* --- FOOTER & CONTACT --- */}
      <footer className="bg-[#4A4238] text-[#F9F6F2] py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-sm">
          <div className="col-span-1">
            <h4 className="text-2xl font-serif mb-6 tracking-widest uppercase">Samina Bukhari</h4>
            <p className="opacity-60 leading-relaxed">Luxury winter essentials for the modern home.</p>
          </div>
          <div>
            <h5 className="font-bold mb-6 uppercase tracking-widest">Quick Links</h5>
            <ul className="space-y-3 opacity-80">
              <li><a href="#" className="hover:text-white">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white">Refund Policy</a></li>
              <li><a href="#" className="hover:text-white">Size Guide</a></li>
              <li><a href="#" className="hover:text-white">Wholesale</a></li>
            </ul>
          </div>
          <div className="col-span-2">
            <h5 className="font-bold mb-6 uppercase tracking-widest">Stay Connected</h5>
            <div className="flex gap-4 mb-8">
              <input type="email" placeholder="Email Address" className="bg-transparent border-b border-[#F9F6F2]/30 py-2 w-full focus:outline-none" />
              <button className="border border-[#F9F6F2] px-6 py-2 uppercase text-[10px] hover:bg-white hover:text-black transition">Join</button>
            </div>
            <div className="flex gap-6 text-xl">
              <span>Instagram</span> <span>Facebook</span> <span>Pinterest</span>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-[10px] uppercase tracking-widest flex justify-between">
          <p>© 2026 Samina Bukhari Luxury. All rights reserved.</p>
          <p>Handcrafted for Perfection</p>
        </div>
      </footer>

      {/* --- SHOPPING CART MODAL --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100/] flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full p-8 flex flex-col">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-serif uppercase tracking-widest">Your Cart</h3>
              <button onClick={() => setIsCartOpen(false)} className="text-2xl">&times;</button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-6">
              {cart.length === 0 ? (
                <p className="text-center opacity-50 mt-20">Your cart is currently empty.</p>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 border-b border-[#F9F6F2] pb-4">
                    <img src={item.image} className="w-20 h-24 object-cover" alt="" />
                    <div className="flex-1">
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-xs opacity-60">Qty: {item.quantity}</p>
                      <p className="text-sm font-bold mt-1">${item.price * item.quantity}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="border-t border-[#F9F6F2] pt-6">
                <div className="flex justify-between text-xl mb-6">
                  <span className="font-serif">Total</span>
                  <span className="font-serif font-bold">${cartTotal}</span>
                </div>
                <button className="w-full bg-[#4A4238] text-white py-4 uppercase tracking-widest text-xs hover:bg-black transition">Checkout</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- ADMIN LOGIN MODAL --- */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-[100/] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsAdminOpen(false)} />
          <div className="relative w-full max-w-sm bg-white p-10 text-center">
            <h3 className="text-2xl font-serif mb-6 uppercase tracking-widest">Staff Portal</h3>
            <div className="space-y-4">
              <input type="text" placeholder="Access ID" className="w-full border border-[#E5D3C5] px-4 py-3 text-sm focus:outline-none" />
              <input type="password" placeholder="Passcode" className="w-full border border-[#E5D3C5] px-4 py-3 text-sm focus:outline-none" />
              <button className="w-full bg-[#8C7B6C] text-white py-3 uppercase tracking-widest text-[10px]">Login to Dashboard</button>
            </div>
            <button onClick={() => setIsAdminOpen(false)} className="mt-6 text-xs underline opacity-40">Cancel</button>
          </div>
        </div>
      )}

      {/* --- WHATSAPP FLOATING BUTTON --- */}
      <a 
        href="https://wa.me/your-number" 
        className="fixed bottom-8 right-8 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition z-50"
        title="Chat with us"
      >
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
      </a>

    </div>
  );
}