/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  ChevronRight, 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Truck, 
  RefreshCcw,
  Instagram,
  Twitter,
  Facebook
} from 'lucide-react';
import { PRODUCTS, CATEGORIES } from './constants';
import { Product, Category } from './types';

interface ProductCardProps {
  product: Product;
  onViewProduct: (id: string) => void;
  key?: string;
}

const ProductCard = ({ 
  product, 
  onViewProduct 
}: ProductCardProps) => (
  <motion.div 
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    className="group"
  >
    <div className="relative aspect-square bg-gray-100 rounded-3xl overflow-hidden mb-6">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
      {product.isNew && (
        <span className="absolute top-4 left-4 bg-pitch-black text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
          New Arrival
        </span>
      )}
      {product.isSale && (
        <span className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
          Sale
        </span>
      )}
      <div className="absolute inset-0 bg-pitch-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
        <button 
          onClick={() => onViewProduct(product.id)}
          className="bg-white text-pitch-black px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-pitch-green transition-colors"
        >
          View Details
        </button>
      </div>
    </div>
    <div className="flex justify-between items-start mb-2">
      <div>
        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">{product.brand}</p>
        <h3 className="text-xl font-bold uppercase leading-tight group-hover:text-pitch-green transition-colors cursor-pointer" onClick={() => onViewProduct(product.id)}>{product.name}</h3>
      </div>
      <div className="text-right">
        {product.isSale ? (
          <>
            <p className="text-lg font-black">${product.salePrice}</p>
            <p className="text-xs text-gray-400 line-through">${product.price}</p>
          </>
        ) : (
          <p className="text-lg font-black">${product.price}</p>
        )}
      </div>
    </div>
    <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
  </motion.div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentView, setCurrentView] = useState<'home' | 'new' | 'brands' | 'sale' | 'brand' | 'product'>('home');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('9');
  const [cart, setCart] = useState<{product: Product, size: string}[]>([]);
  const [showCartToast, setShowCartToast] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  useEffect(() => {
    if (showCartToast) {
      const timer = setTimeout(() => setShowCartToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showCartToast]);

  const addToCart = (product: Product, size: string = selectedSize) => {
    setCart([...cart, { product, size }]);
    setShowCartToast(true);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterSuccess(true);
    setTimeout(() => setNewsletterSuccess(false), 5000);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (view: 'home' | 'new' | 'brands' | 'sale' | 'brand' | 'product', id?: string) => {
    setCurrentView(view);
    if (view === 'brand' && id) setSelectedBrand(id);
    if (view === 'product' && id) setSelectedProductId(id);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const newArrivals = PRODUCTS.filter(p => p.isNew);
  const saleProducts = PRODUCTS.filter(p => p.isSale);
  const brands = Array.from(new Set(PRODUCTS.map(p => p.brand)));

  const selectedProduct = PRODUCTS.find(p => p.id === selectedProductId);
  const brandProducts = PRODUCTS.filter(p => p.brand === selectedBrand);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || currentView !== 'home' ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm text-pitch-black' : 'bg-transparent py-6 text-white'}`}>
        <div className="container-custom flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={() => navigateTo('home')} className="text-2xl font-extrabold tracking-tighter flex items-center gap-1">
              <span className={`bg-pitch-black text-white px-2 py-0.5 rounded italic ${scrolled || currentView !== 'home' ? '' : 'bg-white text-pitch-black'}`}>DJ</span>
              <span>BOOTS</span>
            </button>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium uppercase tracking-wider">
              <button onClick={() => navigateTo('new')} className="hover:text-pitch-green transition-colors">New Arrivals</button>
              <button onClick={() => navigateTo('brands')} className="hover:text-pitch-green transition-colors">Brands</button>
              <button onClick={() => navigateTo('sale')} className="hover:text-pitch-green transition-colors">Sale</button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search size={20} />
            </button>
            <button 
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
              onClick={() => {
                // In a real app, this would open a cart drawer
                alert(`Cart contains ${cart.length} items:\n${cart.map(item => `${item.product.name} (Size ${item.size})`).join('\n')}`);
              }}
            >
              <ShoppingBag size={20} />
              <span className="absolute top-0 right-0 bg-pitch-green text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center text-pitch-black">{cart.length}</span>
            </button>
            <button 
              className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 text-2xl font-bold">
              <button className="text-left" onClick={() => navigateTo('new')}>New Arrivals</button>
              <button className="text-left" onClick={() => navigateTo('brands')}>Brands</button>
              <button className="text-left" onClick={() => navigateTo('sale')}>Sale</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        {currentView === 'home' && (
          <>
            {/* Hero Section */}
            <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-pitch-black text-white">
              <div className="absolute inset-0 opacity-40">
                <img 
                  src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=2000" 
                  alt="Football pitch" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="container-custom relative z-10">
                <motion.div 
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="max-w-2xl"
                >
                  <span className="inline-block px-3 py-1 bg-pitch-green text-pitch-black text-xs font-bold uppercase tracking-widest mb-6 rounded">
                    Season 2026 Collection
                  </span>
                  <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-6 uppercase">
                    Dominate <br />
                    <span className="text-pitch-green italic">The Pitch</span>
                  </h1>
                  <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-lg">
                    Engineered for speed, precision, and control. Discover the latest elite boots from the world's top brands.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button onClick={() => navigateTo('new')} className="btn-primary bg-pitch-green text-pitch-black hover:bg-white flex items-center gap-2">
                      Shop Elite Series <ArrowRight size={18} />
                    </button>
                    <button 
                      onClick={() => {
                        const el = document.getElementById('featured-products');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="btn-outline border-white text-white hover:bg-white hover:text-pitch-black"
                    >
                      View Elite Selection
                    </button>
                  </div>
                </motion.div>
              </div>
              
              {/* Floating Stats - Hardware Feel */}
              <div className="absolute bottom-12 right-12 hidden lg:block">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Weight', value: '185g' },
                    { label: 'Traction', value: 'Elite' },
                    { label: 'Control', value: 'Gripknit' },
                    { label: 'Speed', value: 'Max' }
                  ].map((stat, i) => (
                    <div key={i} className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-lg w-32">
                      <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">{stat.label}</p>
                      <p className="text-xl font-bold font-mono tracking-tighter">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Categories Grid */}
            <section className="py-24 bg-gray-50">
              <div className="container-custom">
                <div className="flex items-end justify-between mb-12">
                  <div>
                    <h2 className="text-4xl font-black uppercase mb-2">Shop By Surface</h2>
                    <p className="text-gray-500">Optimized performance for every ground condition.</p>
                  </div>
                  <button onClick={() => navigateTo('new')} className="hidden md:flex items-center gap-2 font-bold text-sm uppercase tracking-wider hover:text-pitch-green transition-colors">
                    All Categories <ChevronRight size={16} />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {CATEGORIES.map((cat) => (
                    <motion.div 
                      key={cat.id}
                      whileHover={{ y: -10 }}
                      className="group relative h-80 overflow-hidden rounded-2xl cursor-pointer"
                      onClick={() => {
                        setActiveCategory(cat.name);
                        const el = document.getElementById('featured-products');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      <img 
                        src={cat.image} 
                        alt={cat.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-pitch-black/80 via-transparent to-transparent" />
                      <div className="absolute bottom-6 left-6">
                        <h3 className="text-xl font-bold text-white uppercase mb-1">{cat.name}</h3>
                        <p className="text-pitch-green text-xs font-bold uppercase tracking-widest flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          Explore <ArrowRight size={12} />
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Featured Products */}
            <section id="featured-products" className="py-24">
              <div className="container-custom">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
                  <h2 className="text-4xl font-black uppercase">The Elite Selection</h2>
                  <div className="flex flex-wrap gap-2">
                    {['All', 'Firm Ground', 'Soft Ground', 'Artificial Grass', 'Indoor'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                          activeCategory === cat 
                            ? 'bg-pitch-black text-white' 
                            : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product) => (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        onViewProduct={(id) => navigateTo('product', id)}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </section>
          </>
        )}

        {currentView === 'new' && (
          <section className="pt-32 pb-24">
            <div className="container-custom">
              <div className="mb-12">
                <h1 className="text-5xl font-black uppercase mb-4">New Arrivals</h1>
                <p className="text-gray-500">The latest drops from the biggest brands in football.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {newArrivals.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onViewProduct={(id) => navigateTo('product', id)}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {currentView === 'sale' && (
          <section className="pt-32 pb-24">
            <div className="container-custom">
              <div className="mb-12">
                <h1 className="text-5xl font-black uppercase mb-4 text-red-600">Flash Sale</h1>
                <p className="text-gray-500">Elite performance at clearance prices. Limited stock available.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {saleProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onViewProduct={(id) => navigateTo('product', id)}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {currentView === 'brands' && (
          <section className="pt-32 pb-24">
            <div className="container-custom">
              <div className="mb-12">
                <h1 className="text-5xl font-black uppercase mb-4">Official Brands</h1>
                <p className="text-gray-500">We only stock the best. Explore our official brand partners.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {brands.map(brand => (
                  <div 
                    key={brand} 
                    onClick={() => navigateTo('brand', brand)}
                    className="bg-gray-50 p-12 rounded-3xl flex flex-col items-center justify-center group cursor-pointer hover:bg-pitch-black transition-colors"
                  >
                    <h2 className="text-4xl font-black uppercase group-hover:text-pitch-green transition-colors">{brand}</h2>
                    <p className="text-gray-400 mt-4 font-bold uppercase tracking-widest text-xs opacity-0 group-hover:opacity-100 transition-opacity">Shop Collection</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {currentView === 'brand' && selectedBrand && (
          <section className="pt-24 pb-24">
            <div className="h-[300px] bg-pitch-black relative flex items-center justify-center overflow-hidden mb-16">
              <div className="absolute inset-0 opacity-20">
                <img 
                  src={brandProducts[0]?.image || "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=2000"} 
                  className="w-full h-full object-cover blur-sm"
                  alt="Brand background"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative z-10 text-center">
                <h1 className="text-7xl md:text-9xl font-black uppercase text-white tracking-tighter">{selectedBrand}</h1>
                <p className="text-pitch-green font-bold uppercase tracking-[0.5em] mt-4">Elite Performance Series</p>
              </div>
            </div>
            <div className="container-custom">
              <div className="mb-12 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black uppercase">{selectedBrand} Collection</h2>
                  <p className="text-gray-500">Showing {brandProducts.length} elite products.</p>
                </div>
                <button onClick={() => navigateTo('brands')} className="text-xs font-bold uppercase tracking-widest hover:text-pitch-green flex items-center gap-2">
                  <ArrowRight size={14} className="rotate-180" /> Back to Brands
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {brandProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onViewProduct={(id) => navigateTo('product', id)}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {currentView === 'product' && selectedProduct && (
          <section className="pt-32 pb-24">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                <div className="space-y-6">
                  <div className="aspect-square bg-gray-100 rounded-[40px] overflow-hidden">
                    <img 
                      src={selectedProduct.image} 
                      alt={selectedProduct.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="aspect-square bg-gray-100 rounded-2xl overflow-hidden cursor-pointer hover:ring-2 ring-pitch-green transition-all">
                        <img 
                          src={selectedProduct.image} 
                          alt={`${selectedProduct.name} view ${i}`} 
                          className="w-full h-full object-cover opacity-50 hover:opacity-100 transition-opacity"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:sticky lg:top-32">
                  <div className="mb-8">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">{selectedProduct.brand} // {selectedProduct.category}</p>
                    <h1 className="text-5xl font-black uppercase leading-none mb-4">{selectedProduct.name}</h1>
                    <div className="flex items-center gap-4">
                      {selectedProduct.isSale ? (
                        <>
                          <p className="text-3xl font-black text-red-600">${selectedProduct.salePrice}</p>
                          <p className="text-xl text-gray-400 line-through">${selectedProduct.price}</p>
                        </>
                      ) : (
                        <p className="text-3xl font-black">${selectedProduct.price}</p>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-600 text-lg leading-relaxed mb-10">
                    {selectedProduct.description}
                  </p>

                  <div className="mb-10">
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-4">Select Size (UK)</h4>
                    <div className="grid grid-cols-4 gap-2">
                      {['7', '7.5', '8', '8.5', '9', '9.5', '10', '11'].map(size => (
                        <button 
                          key={size} 
                          onClick={() => setSelectedSize(size)}
                          className={`py-3 border rounded-xl text-sm font-bold transition-all ${
                            selectedSize === size 
                              ? 'border-pitch-black bg-pitch-black text-white' 
                              : 'border-gray-200 hover:border-pitch-black'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 mb-12">
                    <button 
                      onClick={() => addToCart(selectedProduct)}
                      className="flex-[2] bg-pitch-black text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-pitch-green hover:text-pitch-black transition-all"
                    >
                      Add to Bag
                    </button>
                    <button className="flex-1 border border-gray-200 py-5 rounded-2xl flex items-center justify-center hover:bg-gray-50 transition-all">
                      <Star size={24} />
                    </button>
                  </div>

                  <div className="space-y-6 pt-12 border-t border-gray-100">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <Truck size={20} />
                      </div>
                      <p className="text-sm font-medium">Free express shipping on this item</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <RefreshCcw size={20} />
                      </div>
                      <p className="text-sm font-medium">30-day free returns</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Trust Signals */}
        <section className="py-16 border-y border-gray-100">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { icon: <Truck />, title: 'Fast Delivery', desc: 'Free shipping on orders over $150' },
                { icon: <ShieldCheck />, title: '100% Authentic', desc: 'Direct from official manufacturers' },
                { icon: <RefreshCcw />, title: 'Easy Returns', desc: '30-day hassle-free return policy' },
                { icon: <Star />, title: 'Elite Support', desc: 'Expert advice from former players' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="p-3 bg-gray-100 rounded-2xl text-pitch-black">
                    {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
                  </div>
                  <div>
                    <h4 className="font-bold uppercase text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter / CTA */}
        <section className="py-24 bg-pitch-black text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <h2 className="text-[20vw] font-black leading-none uppercase select-none">SPEED</h2>
          </div>
          <div className="container-custom relative z-10 text-center max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-6">Join The Elite</h2>
            <p className="text-gray-400 mb-10 text-lg">
              Get exclusive access to limited drops, professional training tips, and early sale access.
            </p>
            {newsletterSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-pitch-green text-pitch-black p-6 rounded-2xl font-bold"
              >
                WELCOME TO THE SQUAD! CHECK YOUR INBOX.
              </motion.div>
            ) : (
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={handleNewsletterSubmit}>
                <input 
                  type="email" 
                  required
                  placeholder="Enter your email" 
                  className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 focus:outline-none focus:border-pitch-green transition-colors"
                />
                <button type="submit" className="btn-primary bg-pitch-green text-pitch-black hover:bg-white">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-white pt-32 px-6"
          >
            <div className="container-custom max-w-4xl">
              <div className="flex items-center justify-between mb-12">
                <div className="flex-1 flex items-center gap-4 border-b-2 border-pitch-black pb-4">
                  <Search size={32} />
                  <input 
                    autoFocus
                    type="text" 
                    placeholder="SEARCH FOR BOOTS, BRANDS, OR SURFACE..."
                    className="w-full text-2xl md:text-4xl font-black uppercase outline-none placeholder:text-gray-200"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button onClick={() => setIsSearchOpen(false)} className="p-4 hover:bg-gray-100 rounded-full transition-colors">
                  <X size={32} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {searchQuery.length > 2 && PRODUCTS.filter(p => 
                  p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                  p.brand.toLowerCase().includes(searchQuery.toLowerCase())
                ).slice(0, 6).map(product => (
                  <div 
                    key={product.id} 
                    onClick={() => {
                      navigateTo('product', product.id);
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="flex items-center gap-4 group cursor-pointer"
                  >
                    <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-gray-400">{product.brand}</p>
                      <h4 className="font-bold uppercase group-hover:text-pitch-green transition-colors">{product.name}</h4>
                      <p className="text-sm font-black">${product.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Toast */}
      <AnimatePresence>
        {showCartToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-[100] bg-pitch-black text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-pitch-green/30"
          >
            <div className="w-10 h-10 bg-pitch-green rounded-full flex items-center justify-center text-pitch-black">
              <ShoppingBag size={20} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider">Added to Bag</p>
              <p className="text-xs text-gray-400">Item successfully added to your selection.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <button onClick={() => navigateTo('home')} className="text-2xl font-extrabold tracking-tighter flex items-center gap-1 mb-6">
                <span className="bg-pitch-black text-white px-2 py-0.5 rounded italic">DJ</span>
                <span>BOOTS</span>
              </button>
              <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                The ultimate destination for football boots. We provide professional-grade equipment to players who demand the best.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-pitch-green transition-colors"><Instagram size={18} /></a>
                <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-pitch-green transition-colors"><Twitter size={18} /></a>
                <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-pitch-green transition-colors"><Facebook size={18} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold uppercase text-sm mb-6">Shop</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><button onClick={() => navigateTo('new')} className="hover:text-pitch-black transition-colors">New Arrivals</button></li>
                <li><button onClick={() => { navigateTo('home'); setActiveCategory('Firm Ground'); }} className="hover:text-pitch-black transition-colors">Firm Ground</button></li>
                <li><button onClick={() => { navigateTo('home'); setActiveCategory('Soft Ground'); }} className="hover:text-pitch-black transition-colors">Soft Ground</button></li>
                <li><button onClick={() => { navigateTo('home'); setActiveCategory('Artificial Grass'); }} className="hover:text-pitch-black transition-colors">Artificial Grass</button></li>
                <li><button onClick={() => { navigateTo('home'); setActiveCategory('Indoor'); }} className="hover:text-pitch-black transition-colors">Indoor & Futsal</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold uppercase text-sm mb-6">Support</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-pitch-black transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-pitch-black transition-colors">Returns & Exchanges</a></li>
                <li><a href="#" className="hover:text-pitch-black transition-colors">Size Guide</a></li>
                <li><a href="#" className="hover:text-pitch-black transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-pitch-black transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold uppercase text-sm mb-6">Contact</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li className="flex items-start gap-3">
                  <span className="font-bold text-pitch-black">Email:</span>
                  support@djboots.shop
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-pitch-black">Phone:</span>
                  +1 (555) 123-4567
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-pitch-black">Address:</span>
                  123 Pitch Side Way,<br />Football City, FC 90210
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 uppercase tracking-widest font-bold">
            <p>© 2026 DJ BOOTS. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-pitch-black transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-pitch-black transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
