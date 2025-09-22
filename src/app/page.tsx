"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * pay.tsx
 * Single-file, high-level professional Furniture Store homepage
 * - All code in this file (no extra installs)
 * - Tailwind CSS utility classes used for styling (add Tailwind for full visual polish)
 * - Long page with many interactive demo features (client-side mock/demo only)
 * - Features included:
 *   Hero with single image upload, Featured collections, Product grid with filters & search,
 *   Product quick-view modal with gallery & variants, Cart & mini-cart, Wishlist, Compare,
 *   Checkout mock, Pricing badges, Testimonials, FAQ, Contact, Newsletter, Admin demo panel,
 *   Theme toggle (dark/light), Responsive layout
 * - Export this file as `app/pay.tsx` in a Next.js app or adapt routing.
 *
 * NOTE: This is a front-end demo. To persist carts, wishlist or integrate payments, you need backend APIs.
 */

type Product = {
  id: string;
  title: string;
  price: number;
  oldPrice?: number;
  rating: number;
  category: string;
  images: string[]; // data URLs or placeholders
  description: string;
  colors?: string[];
  materials?: string[];
};

export default function FurniturePayPage() {
  // Theme
  const [dark, setDark] = useState(false);
  useEffect(() => { if (typeof window !== 'undefined') document.documentElement.classList.toggle('dark', dark); }, [dark]);

  // Hero image single upload
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const heroRef = useRef<HTMLInputElement | null>(null);
  function handleHeroImage(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return; if (!f.type.startsWith('image/')) return alert('Please upload an image.');
    const r = new FileReader(); r.onload = () => setHeroImage(String(r.result)); r.readAsDataURL(f);
  }
  function removeHeroImage(){ setHeroImage(null); if (heroRef.current) heroRef.current.value = ''; }

  // Demo products (placeholder images via SVG data URIs)
  const placeholder = (label: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800' viewBox='0 0 1200 800'><rect width='1200' height='800' fill='%23eef2ff'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='36' fill='%23343a40' font-family='Arial'>${label}</text></svg>`)}`;

  const [products] = useState<Product[]>([
    { id:'p1', title:'Modern Oak Sofa', price:85000, oldPrice:98000, rating:4.6, category:'Sofas', images:[placeholder('Modern Oak Sofa 1'), placeholder('Modern Oak Sofa 2')], description:'A premium oak sofa with comfortable cushions and modern finish.', colors:['Oak','Grey'], materials:['Oak','Fabric'] },
    { id:'p2', title:'Minimalist Coffee Table', price:15000, rating:4.2, category:'Tables', images:[placeholder('Coffee Table')], description:'Sleek coffee table with metal legs and walnut finish.', colors:['Walnut'], materials:['Wood','Metal'] },
    { id:'p3', title:'Ergonomic Office Chair', price:32000, oldPrice:36000, rating:4.7, category:'Chairs', images:[placeholder('Office Chair 1'), placeholder('Office Chair 2')], description:'Adjustable chair with lumbar support for long work sessions.', colors:['Black','White'], materials:['Mesh','PU Leather'] },
    { id:'p4', title:'King Bed Frame', price:120000, rating:4.5, category:'Beds', images:[placeholder('King Bed')], description:'Solid frame with headboard and under-bed storage.', colors:['Walnut','White'], materials:['Wood'] },
    { id:'p5', title:'Modular Shelving Unit', price:45000, rating:4.3, category:'Storage', images:[placeholder('Shelving')], description:'Customizable shelving unit for living or office spaces.', colors:['Black','White'], materials:['Metal','Wood'] },
  ]);

  // Search & Filters
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const categories = Array.from(new Set(products.map(p=>p.category)));

  const filtered = products.filter(p=> (categoryFilter ? p.category===categoryFilter : true) && (p.title.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase())) );

  // Cart, wishlist, compare
  const [cart, setCart] = useState<{product:Product, qty:number, variant?:string}[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);

  function addToCart(p:Product, qty=1, variant?:string){ setCart(c=>{ const idx=c.findIndex(i=>i.product.id===p.id && i.variant===variant); if(idx>-1){ const copy=[...c]; copy[idx].qty += qty; return copy; } return [...c,{product:p,qty,variant}]; }); alert('Added to cart (demo)'); }
  function removeFromCart(id:string){ setCart(c=>c.filter(i=>i.product.id!==id)); }
  function toggleWishlist(id:string){ setWishlist(w=> w.includes(id) ? w.filter(x=>x!==id) : [id,...w]); }
  function toggleCompare(id:string){ setCompare(c=> c.includes(id) ? c.filter(x=>x!==id) : [id,...c].slice(0,3)); }

  // Quick view modal
  const [quick, setQuick] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [qty, setQty] = useState(1);

  function openQuick(p:Product){ setQuick(p); setSelectedImage(p.images?.[0]||null); setSelectedColor(p.colors?.[0]||null); setQty(1); }
  function closeQuick(){ setQuick(null); setSelectedImage(null); setSelectedColor(null); }

  // Checkout mock
  const [checkoutName,setCheckoutName]=useState(''); const [checkoutAddress,setCheckoutAddress]=useState('');
  function placeOrder(){ if(cart.length===0) return alert('Cart is empty'); if(!checkoutName || !checkoutAddress) return alert('Please fill name & address (demo)'); setCart([]); alert('Order placed (demo) — thank you!'); }

  // Admin demo toggle
  const [adminOpen,setAdminOpen]=useState(false);

  // Newsletter
  const [email,setEmail]=useState(''); const [subscribers,setSubscribers]=useState<string[]>([]);
  function subscribe(){ if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return alert('Enter valid email'); setSubscribers(s=>[email,...s]); setEmail(''); alert('Subscribed (demo)'); }

  // Testimonials & FAQ
  const testimonials = [ {name:'Ayesha',text:'Amazing quality and fast delivery.'},{name:'Omar',text:'Furniture fits perfectly in our living room.'} ];
  const faqs = [ {q:'Do you offer delivery?', a:'Yes — delivery options are available (demo).'}, {q:'What about warranty?', a:'All products include a limited warranty in production.'} ];

  // Utility: format price
  const fmt = (n:number) => `Rs ${n.toLocaleString()}`;

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-indigo-50 dark:from-slate-900 dark:to-indigo-900 text-slate-900 dark:text-slate-100">
      {/* Top nav */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/60 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-pink-500 flex items-center justify-center shadow-lg">🛋️</div>
            <div>
              <h1 className="text-lg font-bold">HomeCraft Furniture</h1>
              <div className="text-xs text-slate-500 dark:text-slate-400">Premium furniture — designed for life</div>
            </div>
          </div>

          <nav className="flex items-center gap-3">
            <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search furniture..." className="px-3 py-2 rounded border w-64" />
            <select value={categoryFilter||''} onChange={(e)=>setCategoryFilter(e.target.value||null)} className="px-3 py-2 rounded border">
              <option value=''>All Categories</option>
              {categories.map(c=> <option key={c} value={c}>{c}</option>)}
            </select>
            <button onClick={()=>setDark(d=>!d)} className="px-3 py-2 rounded border">{dark? 'Light' : 'Dark'}</button>
            <button onClick={()=>setAdminOpen(a=>!a)} className="px-3 py-2 rounded border">Admin</button>
            <div className="relative">
              <button className="px-3 py-2 rounded border">Cart ({cart.reduce((s,i)=>s+i.qty,0)})</button>
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 border rounded shadow p-3 hidden md:block">
                <div className="text-sm font-semibold">Mini Cart (demo)</div>
                <div className="mt-2 space-y-2">
                  {cart.length===0 ? <div className="text-xs text-slate-500">Cart is empty</div> : cart.map(i=> (
                    <div key={i.product.id} className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium">{i.product.title}</div>
                        <div className="text-xs text-slate-500">{i.qty} × {fmt(i.product.price)}</div>
                      </div>
                      <div>
                        <button onClick={()=>removeFromCart(i.product.id)} className="text-xs text-red-600">Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <button onClick={()=>{ /* go to checkout (demo) */}} className="px-3 py-2 bg-amber-400 text-white rounded">Checkout</button>
                  <button onClick={()=>setCart([])} className="px-3 py-2 border rounded">Clear</button>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Design your space with handcrafted furniture</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">Explore curated collections, customize materials, and buy with confidence — demo single-file front-end.</p>

          <div className="mt-6 flex gap-3">
            <button onClick={()=>window.scrollTo({top:600, behavior:'smooth'})} className="px-5 py-3 rounded-lg bg-gradient-to-r from-amber-400 to-pink-500 text-white font-semibold shadow">Shop Collections</button>
            <button onClick={()=>window.scrollTo({top:1200, behavior:'smooth'})} className="px-5 py-3 rounded-lg border">Contact Us</button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border shadow-sm">
              <div className="text-xs text-slate-500">Free Delivery</div>
              <div className="text-2xl font-bold">Within city</div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border shadow-sm">
              <div className="text-xs text-slate-500">Warranty</div>
              <div className="text-2xl font-bold">1 Year</div>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col items-center">
          <div className="w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-2xl">
            {heroImage ? (
              <img src={heroImage} alt="Hero" className="w-full h-96 object-cover" />
            ) : (
              <div className="w-full h-96 bg-gradient-to-br from-blue-100 to-indigo-50 dark:from-slate-800 dark:to-indigo-700 flex items-center justify-center p-6">
                <div className="text-center">
                  <h3 className="text-xl font-semibold">Upload a hero image (single)</h3>
                  <p className="text-sm text-slate-500">This image will appear in the hero card.</p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex gap-2">
            <label className="inline-flex items-center gap-2 px-4 py-2 bg-white border rounded cursor-pointer shadow-sm">
              <input ref={heroRef} onChange={handleHeroImage} type="file" accept="image/*" className="hidden" />
              <span className="text-sm">Upload Image</span>
            </label>
            {heroImage && <button onClick={removeHeroImage} className="px-4 py-2 border rounded">Remove</button>}
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-semibold">Featured Collections</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-white dark:bg-slate-800 border shadow">
            <h4 className="font-semibold">Living Room</h4>
            <p className="text-sm text-slate-500 mt-2">Sofas, tables, and storage for modern living rooms.</p>
            <div className="mt-4 flex gap-2">
              <button className="px-3 py-2 bg-amber-400 text-white rounded">View</button>
              <button className="px-3 py-2 border rounded">Customize</button>
            </div>
          </div>
          <div className="p-6 rounded-xl bg-white dark:bg-slate-800 border shadow">
            <h4 className="font-semibold">Office</h4>
            <p className="text-sm text-slate-500 mt-2">Ergonomic desks and chairs for productive workspaces.</p>
            <div className="mt-4 flex gap-2">
              <button className="px-3 py-2 bg-amber-400 text-white rounded">View</button>
              <button className="px-3 py-2 border rounded">Customize</button>
            </div>
          </div>
          <div className="p-6 rounded-xl bg-white dark:bg-slate-800 border shadow">
            <h4 className="font-semibold">Bedroom</h4>
            <p className="text-sm text-slate-500 mt-2">Beds, wardrobes and nightstands for restful sleep.</p>
            <div className="mt-4 flex gap-2">
              <button className="px-3 py-2 bg-amber-400 text-white rounded">View</button>
              <button className="px-3 py-2 border rounded">Customize</button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold">Products</h3>
          <div className="text-sm text-slate-500">Showing {filtered.length} results</div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(p=> (
            <div key={p.id} className="p-4 rounded-xl bg-white dark:bg-slate-800 border shadow hover:shadow-lg transition">
              <div className="relative">
                <img src={p.images[0]} alt={p.title} className="w-full h-48 object-cover rounded" />
                <div className="absolute top-3 right-3 flex gap-2">
                  <button onClick={()=>toggleWishlist(p.id)} className={`p-2 rounded ${wishlist.includes(p.id)? 'bg-red-100 text-red-600' : 'bg-white'}`}>♥</button>
                  <button onClick={()=>toggleCompare(p.id)} className={`p-2 rounded ${compare.includes(p.id)? 'bg-slate-200' : 'bg-white'}`}>⇄</button>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{p.title}</div>
                    <div className="text-xs text-slate-500">{p.category} • {p.rating} ★</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{fmt(p.price)}</div>
                    {p.oldPrice && <div className="text-xs text-slate-400 line-through">{fmt(p.oldPrice)}</div>}
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button onClick={()=>openQuick(p)} className="px-3 py-2 border rounded">Quick View</button>
                  <button onClick={()=>addToCart(p,1)} className="px-3 py-2 bg-amber-400 text-white rounded">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Compare tray */}
      {compare.length>0 && (
        <section className="fixed bottom-6 left-6 z-50">
          <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border shadow">
            <div className="font-semibold">Compare ({compare.length})</div>
            <div className="mt-2 flex gap-2">
              {compare.map(id=> {
                const p = products.find(x=>x.id===id)!;
                return <div key={id} className="text-sm">{p.title}</div>;
              })}
            </div>
            <div className="mt-2 flex gap-2">
              <button onClick={()=>alert('Compare modal (demo)')} className="px-3 py-2 border rounded">Open</button>
              <button onClick={()=>setCompare([])} className="px-3 py-2 border rounded">Clear</button>
            </div>
          </div>
        </section>
      )}

      {/* Quick View Modal */}
      {quick && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-4xl p-6 rounded-xl bg-white dark:bg-slate-900 border shadow-lg">
            <div className="flex gap-6">
              <div className="w-1/2">
                <img src={selectedImage||quick.images[0]} alt={quick.title} className="w-full h-72 object-cover rounded" />
                <div className="mt-3 flex gap-2">
                  {quick.images.map((im,i)=> <img key={i} src={im} onClick={()=>setSelectedImage(im)} className="w-20 h-14 object-cover rounded cursor-pointer" />)}
                </div>
              </div>
              <div className="w-1/2">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-xl font-semibold">{quick.title}</h4>
                    <div className="text-sm text-slate-500">{quick.category} • {quick.rating} ★</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-2xl">{fmt(quick.price)}</div>
                    {quick.oldPrice && <div className="text-xs text-slate-400 line-through">{fmt(quick.oldPrice)}</div>}
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-600">{quick.description}</p>

                <div className="mt-4">
                  <div className="text-sm font-semibold">Color</div>
                  <div className="flex gap-2 mt-2">
                    {(quick.colors||[]).map(c=> <button key={c} onClick={()=>setSelectedColor(c)} className={`px-3 py-2 border rounded ${selectedColor===c? 'bg-slate-200': ''}`}>{c}</button>)}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <button onClick={()=>setQty(q=>Math.max(1,q-1))} className="px-2 py-1 border">-</button>
                    <div className="px-3">{qty}</div>
                    <button onClick={()=>setQty(q=>q+1)} className="px-2 py-1 border">+</button>
                  </div>

                  <div className="flex gap-2 ml-auto">
                    <button onClick={()=>{addToCart(quick,qty,selectedColor||undefined); closeQuick();}} className="px-4 py-2 bg-amber-400 text-white rounded">Add to Cart</button>
                    <button onClick={()=>{toggleWishlist(quick.id);}} className="px-4 py-2 border rounded">Wishlist</button>
                  </div>
                </div>

                <div className="mt-4 text-xs text-slate-500">SKU: {quick.id.toUpperCase()}</div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={closeQuick} className="px-4 py-2 border rounded">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-semibold">Testimonials</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t,idx)=> (
            <blockquote key={idx} className="p-6 rounded-xl bg-white dark:bg-slate-800 border">
              <p className="text-slate-600 dark:text-slate-300">“{t.text}”</p>
              <div className="mt-4 text-sm font-semibold">{t.name}</div>
            </blockquote>
          ))}
        </div>
      </section>

      {/* FAQ & Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-white dark:bg-slate-800 border">
          <h4 className="text-xl font-semibold">FAQ</h4>
          <div className="mt-4 space-y-2">
            {faqs.map((f,idx)=> (
              <details key={idx} className="p-3 border rounded">
                <summary className="font-semibold">{f.q}</summary>
                <div className="mt-2 text-sm text-slate-600">{f.a}</div>
              </details>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-xl bg-white dark:bg-slate-800 border">
          <h4 className="text-xl font-semibold">Contact Us</h4>
          <p className="text-sm text-slate-500 mt-2">For custom orders and bulk requests, reach out below.</p>
          <form onSubmit={(e)=>e.preventDefault()} className="mt-4 grid gap-3">
            <input placeholder="Your name" className="p-3 rounded border" />
            <input placeholder="Email" className="p-3 rounded border" />
            <textarea placeholder="Message" rows={4} className="p-3 rounded border"></textarea>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-amber-400 text-white rounded">Send</button>
              <button className="px-4 py-2 border rounded">Call Us</button>
            </div>
          </form>
        </div>
      </section>

      {/* Checkout Mock */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-semibold">Checkout (Demo)</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 p-6 rounded-xl bg-white dark:bg-slate-800 border">
            <h4 className="font-semibold">Shipping Details</h4>
            <div className="mt-4 grid gap-3">
              <input value={checkoutName} onChange={(e)=>setCheckoutName(e.target.value)} placeholder="Full name" className="p-3 rounded border" />
              <input value={checkoutAddress} onChange={(e)=>setCheckoutAddress(e.target.value)} placeholder="Address" className="p-3 rounded border" />
              <input placeholder="Phone" className="p-3 rounded border" />
            </div>
          </div>

          <div className="p-6 rounded-xl bg-white dark:bg-slate-800 border">
            <h4 className="font-semibold">Order Summary</h4>
            <div className="mt-4 space-y-2 text-sm">
              {cart.length===0 ? <div className="text-xs text-slate-500">No items in cart</div> : cart.map(i=> (
                <div key={i.product.id} className="flex items-center justify-between">
                  <div>{i.product.title} × {i.qty}</div>
                  <div>{fmt(i.product.price * i.qty)}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 font-bold">Total: {fmt(cart.reduce((s,i)=>s + i.product.price*i.qty,0))}</div>
            <div className="mt-4 flex gap-2">
              <button onClick={placeOrder} className="px-4 py-2 bg-amber-400 text-white rounded">Place Order</button>
              <button onClick={()=>setCart([])} className="px-4 py-2 border rounded">Clear Cart</button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter & Admin demo */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-white dark:bg-slate-800 border">
          <h4 className="text-xl font-semibold">Stay updated</h4>
          <p className="text-sm text-slate-500 mt-2">Get collection drops and exclusive offers.</p>
          <div className="mt-4 flex gap-2">
            <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" className="p-3 rounded border flex-1" />
            <button onClick={subscribe} className="px-4 py-2 bg-amber-400 text-white rounded">Subscribe</button>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-white dark:bg-slate-800 border">
          <h4 className="text-xl font-semibold">Admin (Demo)</h4>
          <p className="text-sm text-slate-500 mt-2">Toggle to view a small admin panel mock.</p>
          <div className="mt-4">
            <button onClick={()=>setAdminOpen(a=>!a)} className="px-4 py-2 border rounded">Toggle Admin</button>
            {adminOpen && (
              <div className="mt-4 p-3 border rounded bg-slate-50 dark:bg-slate-900">
                <div className="text-sm">Orders: 12 (demo)</div>
                <div className="text-sm">Products: {products.length}</div>
                <div className="text-sm">Subscribers: {subscribers.length}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h5 className="text-lg font-bold">HomeCraft Furniture</h5>
            <div className="text-sm text-slate-500 mt-2">Design-led furniture crafted with care.</div>
          </div>
          <div className="text-sm text-slate-500">
            <div>Support: support@homecraft.example</div>
            <div>Phone: 0300-1234567</div>
          </div>
          <div className="flex gap-3 items-center">
            <a className="p-3 rounded bg-slate-100 dark:bg-slate-800">Privacy</a>
            <a className="p-3 rounded bg-slate-100 dark:bg-slate-800">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
