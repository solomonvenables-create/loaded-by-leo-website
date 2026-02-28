/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, Menu, X, Instagram, Heart, 
  Plus, Minus, Trash2, ChevronRight, MessageCircle 
} from 'lucide-react';

// --- Types ---
interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  tags: string[];
  price?: number; // Individual price if bought separately
}

interface CartItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  type: 'cookie' | 'bundle';
  bundleSize?: number;
  selectedFlavors?: string[];
}

// --- Data ---
const PRODUCTS: Product[] = [
  {
    id: 'biscoff-bomb',
    name: 'Biscoff Bomb',
    description: 'Biscoff cream filled cookie topped with lotus biscuit, lotus crumbs and white chocolate chips.',
    image: '/images/lotus.png',
    tags: ['Lotus']
  },
  {
    id: 'muy-bueno',
    name: 'Muy Bueno',
    description: 'Nutella filled cookie topped with kinder bueno and kinder bueno crumbs.',
    image: '/images/bueno.png',
    tags: ['Chocolate', 'Nutella']
  },
  {
    id: 'smores-campfire',
    name: 'Smores Campfire',
    description: "Marshmallow filled cookie topped with hershey's chocolate and graham cracker crumbs.",
    image: '/images/smore.png',
    tags: ['Chocolate']
  },
  {
    id: 'reeses-pb-cup',
    name: 'Reeses PB cup',
    description: "Peanut butter filled cookie topped with reese's cup.",
    image: '/images/reece.png',
    tags: ['PB']
  },
  {
    id: 'nutella-core',
    name: 'Nutella core',
    description: 'Nutella filled cookie with chocolate chips and nutella drizzle.',
    image: '/images/nutella.png',
    tags: ['Chocolate', 'Nutella']
  },
  {
    id: 'cookie-monster',
    name: 'Cookie Monster',
    description: 'Nutella filled cookie topped with m&ms and mini m&ms.',
    image: '/images/m-and-m.png',
    tags: ['Nutella']
  }
];

const BUNDLES = [
  { id: 'bundle-3', count: 3, price: 35, label: 'Bundle of 3' },
  { id: 'bundle-6', count: 6, price: 65, label: 'Bundle of 6' },
  { id: 'bundle-9', count: 9, price: 95, label: 'Bundle of 9' }
];

const PROCESS_STEPS = [
  { id: 1, text: 'Dm or Whatsapp me with your order anytime.' },
  { id: 2, text: 'Cookies are ‘made to order’ weekly to ensure ultimate freshness and zero waste.' },
  { id: 3, text: 'The deadline to order is Wednesday.' },
  { id: 4, text: 'Cookies are freshly baked on Friday and ready for collection/ delivery in the afternoon to ensure best quality and freshness.' }
];

// --- Components ---

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedBundle, setSelectedBundle] = useState<typeof BUNDLES[0] | null>(null);
  const [bundleFlavors, setBundleFlavors] = useState<string[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    method: 'Pickup',
    notes: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'menu', 'bundles', 'process', 'order'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.tags.includes(activeFilter));
  }, [activeFilter]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.type === 'cookie');
      if (existing) {
        return prev.map(item => item.id === product.id && item.type === 'cookie' 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
        );
      }
      return [...prev, { 
        id: product.id, 
        name: product.name, 
        quantity: 1, 
        price: 15, // Default individual price
        type: 'cookie' 
      }];
    });
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  const addBundleToCart = () => {
    if (!selectedBundle) return;
    setCart(prev => [...prev, {
      id: `${selectedBundle.id}-${Date.now()}`,
      name: selectedBundle.label,
      quantity: 1,
      price: selectedBundle.price,
      type: 'bundle',
      bundleSize: selectedBundle.count,
      selectedFlavors: bundleFlavors
    }]);
    setSelectedBundle(null);
    setBundleFlavors([]);
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleInstagramCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    
    let message = `Hi Loaded by Leo! I'd like to place an order:\n\n`;
    
    cart.forEach(item => {
      message += `• ${item.quantity}x ${item.name}`;
      if (item.type === 'bundle' && item.selectedFlavors) {
        message += ` (${item.selectedFlavors.join(', ')})`;
      }
      message += ` - ${item.price * item.quantity}dhs\n`;
    });
    
    message += `\nTotal: ${cartTotal}dhs\n\n`;
    message += `Name: ${formData.name}\n`;
    message += `Phone: ${formData.phone}\n`;
    message += `Method: ${formData.method}\n`;
    if (formData.notes) message += `Notes: ${formData.notes}\n`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://ig.me/m/loadedbyleo?text=${encodedMessage}`, '_blank');
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FDF8F5] text-[#5D4037] font-sans selection:bg-[#7A0000] selection:text-white">
      
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-black tracking-tighter uppercase cursor-pointer" onClick={() => scrollTo('home')}>
              Loaded by Leo
            </h1>
            <div className="hidden md:flex gap-6 uppercase text-xs font-bold tracking-widest">
              {['home', 'menu', 'bundles', 'process', 'order'].map(id => (
                <button 
                  key={id} 
                  onClick={() => scrollTo(id)}
                  className={`hover:text-[#7A0000] transition-colors ${activeSection === id ? 'text-[#7A0000]' : ''}`}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => { scrollTo('order'); setIsCartOpen(true); }}
              className="hidden sm:flex items-center gap-2 bg-[#7A0000] text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#5D4037] transition-all shadow-lg active:scale-95"
            >
              Order Now
            </button>
            <button onClick={() => setIsCartOpen(true)} className="relative p-2 hover:bg-[#FAD9D5] rounded-full transition-colors">
              <ShoppingBag className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-[#7A0000] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
            <button onClick={() => setIsMenuOpen(true)} className="md:hidden p-2">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-white p-8 flex flex-col items-center justify-center gap-8"
          >
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 p-2">
              <X className="w-8 h-8" />
            </button>
            {['home', 'menu', 'bundles', 'process', 'order'].map(id => (
              <button 
                key={id} 
                onClick={() => scrollTo(id)}
                className="text-4xl font-black uppercase tracking-tighter hover:text-[#7A0000]"
              >
                {id}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-[#FAD9D5]/20">
        <div className="absolute inset-0 z-0 opacity-10">
          <img src="/images/lotus.png" className="absolute top-[-10%] left-[-10%] w-1/3 rotate-12" alt="" />
          <img src="/images/bueno.png" className="absolute bottom-[-10%] right-[-10%] w-1/3 -rotate-12" alt="" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-7xl md:text-[10rem] font-black text-[#7A0000] leading-[0.85] mb-4 uppercase tracking-tighter">
              Loaded <br /> By Leo
            </h1>
            <p className="text-xl md:text-3xl font-bold uppercase tracking-[0.3em] text-[#5D4037]/60 mb-12">
              loaded cookies
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => { scrollTo('order'); setIsCartOpen(true); }}
                className="bg-[#7A0000] text-white px-12 py-5 rounded-full text-lg font-black uppercase tracking-widest hover:bg-[#5D4037] transition-all shadow-2xl active:scale-95"
              >
                Order Now
              </button>
              <button 
                onClick={() => scrollTo('menu')}
                className="bg-white text-[#5D4037] px-12 py-5 rounded-full text-lg font-black uppercase tracking-widest hover:bg-[#FAD9D5] transition-all shadow-xl active:scale-95"
              >
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">Our Cookies</h2>
          <p className="text-lg uppercase tracking-widest text-[#5D4037]/50 font-bold">Handcrafted with obsession</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {['All', 'Chocolate', 'Nutella', 'Lotus', 'PB'].map(filter => (
            <button 
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${activeFilter === filter ? 'bg-[#7A0000] text-white shadow-lg' : 'bg-white text-[#5D4037] hover:bg-[#FAD9D5]'}`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Alternating Side-by-Side Layout */}
        <div className="space-y-32">
          {filteredProducts.map((product, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              key={product.id}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24`}
            >
              {/* Image Container */}
              <div 
                className="w-full md:w-1/2 cursor-pointer group"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative aspect-square bg-[#FAD9D5]/20 rounded-[60px] overflow-hidden flex items-center justify-center p-12 transition-transform duration-700 group-hover:scale-[1.02]">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain transform transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6" 
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 flex items-center justify-center">
                    <button className="opacity-0 group-hover:opacity-100 bg-white text-brand-maroon px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all transform translate-y-4 group-hover:translate-y-0">
                      View Details
                    </button>
                  </div>
                </div>
              </div>

              {/* Text Container */}
              <div className="w-full md:w-1/2 text-center md:text-left">
                <div className="flex gap-2 mb-6 justify-center md:justify-start">
                  {product.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-black uppercase tracking-widest bg-brand-peach/50 px-3 py-1 rounded-full text-brand-maroon">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 leading-tight">
                  {product.name}
                </h3>
                <p className="text-lg md:text-xl text-brand-brown/70 mb-10 leading-relaxed font-display font-medium uppercase tracking-wide">
                  {product.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="bg-brand-maroon text-white px-10 py-4 rounded-full text-sm font-black uppercase tracking-widest hover:bg-brand-brown transition-all shadow-lg active:scale-95"
                  >
                    Add to Order
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bundles Section */}
      <section id="bundles" className="py-24 bg-[#FAD9D5]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">Loaded Bundles</h2>
            <p className="text-lg uppercase tracking-widest text-[#5D4037]/50 font-bold">The more you load, the more you save</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BUNDLES.map((bundle) => (
              <motion.div 
                key={bundle.id}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedBundle(bundle)}
                className="bg-white p-12 rounded-[50px] shadow-xl text-center flex flex-col items-center cursor-pointer border-2 border-transparent hover:border-[#7A0000] transition-all"
              >
                <span className="text-[#7A0000] font-black tracking-widest uppercase text-xs mb-4">{bundle.label}</span>
                <h3 className="text-8xl font-black text-[#5D4037] mb-2 uppercase tracking-tighter">{bundle.count}</h3>
                <p className="text-[#5D4037]/40 font-bold uppercase tracking-widest mb-8">Cookies</p>
                <div className="text-4xl font-black text-[#7A0000] uppercase mb-10">{bundle.price}dhs</div>
                <button className="w-full bg-[#7A0000] text-white py-5 rounded-full font-black uppercase tracking-widest hover:bg-[#5D4037] transition-all shadow-lg">
                  Select Flavors
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 max-w-4xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">The Process</h2>
          <p className="text-lg uppercase tracking-widest text-[#5D4037]/50 font-bold">Freshly baked, just for you</p>
        </div>

        <div className="relative space-y-12">
          <div className="absolute left-[23px] top-0 bottom-0 w-px bg-[#FAD9D5]" />
          {PROCESS_STEPS.map((step) => (
            <div key={step.id} className="flex gap-8 items-start relative">
              <div className="w-12 h-12 rounded-full bg-[#7A0000] text-white flex items-center justify-center font-black text-xl shrink-0 z-10 shadow-lg">
                {step.id}
              </div>
              <p className="text-xl md:text-2xl font-bold leading-tight pt-2">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Order Section */}
      <section id="order" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8">Place Your Order</h2>
            <p className="text-xl text-[#5D4037]/70 mb-12 leading-relaxed">
              Fill out the details below and we'll prepare your Instagram message automatically. 
              Fresh cookies are just a few clicks away!
            </p>
            
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 p-6 bg-[#FDF8F5] rounded-3xl">
                <Instagram className="w-8 h-8 text-[#7A0000]" />
                <div>
                  <p className="font-black uppercase tracking-widest text-xs opacity-40">Instagram</p>
                  <a href="https://instagram.com/loadedbyleo" target="_blank" className="text-xl font-bold hover:text-[#7A0000]">@loadedbyleo</a>
                </div>
              </div>
              <button 
                onClick={() => window.open('https://instagram.com/loadedbyleo', '_blank')}
                className="bg-[#5D4037] text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-black transition-all"
              >
                DM on Instagram
              </button>
            </div>
          </div>

          <form onSubmit={handleInstagramCheckout} className="bg-[#FDF8F5] p-10 md:p-16 rounded-[60px] shadow-sm">
            <div className="space-y-8">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest mb-3 opacity-50">Your Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white border-none px-8 py-5 rounded-3xl text-lg focus:ring-2 focus:ring-[#7A0000] transition-all"
                  placeholder="Leo Smith"
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest mb-3 opacity-50">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-white border-none px-8 py-5 rounded-3xl text-lg focus:ring-2 focus:ring-[#7A0000] transition-all"
                  placeholder="+971 50 000 0000"
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest mb-3 opacity-50">Pickup or Delivery</label>
                <div className="flex gap-4">
                  {['Pickup', 'Delivery'].map(m => (
                    <button 
                      key={m}
                      type="button"
                      onClick={() => setFormData({...formData, method: m})}
                      className={`flex-1 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all ${formData.method === m ? 'bg-[#7A0000] text-white shadow-lg' : 'bg-white text-[#5D4037]'}`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest mb-3 opacity-50">Notes</label>
                <textarea 
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                  className="w-full bg-white border-none px-8 py-5 rounded-3xl text-lg focus:ring-2 focus:ring-[#7A0000] transition-all min-h-[120px]"
                  placeholder="Any special requests?"
                />
              </div>
              
              <button 
                type="submit"
                disabled={cart.length === 0}
                className="w-full bg-[#7A0000] text-white py-6 rounded-full text-xl font-black uppercase tracking-widest hover:bg-[#5D4037] transition-all shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                <Instagram className="w-6 h-6" />
                Checkout on Instagram
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-[#5D4037] text-white text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-8">Loaded by Leo</h2>
          <div className="flex justify-center gap-8 mb-12">
            <a href="#" className="hover:text-[#FAD9D5] transition-colors uppercase text-xs font-black tracking-widest">Home</a>
            <a href="#" className="hover:text-[#FAD9D5] transition-colors uppercase text-xs font-black tracking-widest">Menu</a>
            <a href="#" className="hover:text-[#FAD9D5] transition-colors uppercase text-xs font-black tracking-widest">Order</a>
          </div>
          <p className="text-white/30 text-sm uppercase tracking-widest font-bold">
            © 2026 Loaded by Leo. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-[80] bg-white w-full max-w-md shadow-2xl flex flex-col"
            >
              <div className="p-8 border-b flex justify-between items-center">
                <h2 className="text-2xl font-black uppercase tracking-tighter">Your Cart</h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-[#FAD9D5] rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
                    <ShoppingBag className="w-20 h-20 mb-4" />
                    <p className="text-xl font-bold uppercase tracking-widest">Your cart is empty</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <h4 className="text-lg font-black uppercase tracking-tighter">{item.name}</h4>
                        {item.selectedFlavors && (
                          <p className="text-xs text-[#5D4037]/60 uppercase font-bold mt-1">
                            {item.selectedFlavors.join(', ')}
                          </p>
                        )}
                        <div className="flex items-center gap-4 mt-4">
                          <div className="flex items-center gap-3 bg-[#FDF8F5] px-3 py-1.5 rounded-full">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-[#7A0000]">
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-black text-sm w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-[#7A0000]">
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <button onClick={() => updateQuantity(item.id, -item.quantity)} className="text-red-500 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-lg">{item.price * item.quantity}dhs</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-8 bg-[#FDF8F5] border-t">
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-sm font-black uppercase tracking-widest opacity-40">Subtotal</span>
                    <span className="text-3xl font-black">{cartTotal}dhs</span>
                  </div>
                  <button 
                    onClick={() => { setIsCartOpen(false); scrollTo('order'); }}
                    className="w-full bg-[#7A0000] text-white py-5 rounded-full font-black uppercase tracking-widest hover:bg-[#5D4037] transition-all shadow-xl"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-[100] bg-white md:w-full md:max-w-4xl rounded-[60px] shadow-2xl overflow-hidden flex flex-col md:flex-row"
            >
              <button onClick={() => setSelectedProduct(null)} className="absolute top-8 right-8 z-10 p-3 bg-white/80 backdrop-blur rounded-full shadow-lg">
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-full md:w-1/2 bg-[#FAD9D5]/20 flex items-center justify-center p-12">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-contain transform hover:scale-110 transition-transform duration-700" />
              </div>
              
              <div className="w-full md:w-1/2 p-12 md:p-16 flex flex-col justify-center">
                <div className="flex gap-2 mb-4">
                  {selectedProduct.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-black uppercase tracking-widest bg-[#FAD9D5] px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 leading-tight">{selectedProduct.name}</h2>
                <p className="text-lg text-[#5D4037]/70 mb-10 leading-relaxed uppercase font-bold tracking-wide">
                  {selectedProduct.description}
                </p>
                <button 
                  onClick={() => addToCart(selectedProduct)}
                  className="w-full bg-[#7A0000] text-white py-5 rounded-full font-black uppercase tracking-widest hover:bg-[#5D4037] transition-all shadow-xl flex items-center justify-center gap-3"
                >
                  <Plus className="w-5 h-5" />
                  Add to Order
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Bundle Flavor Selection Modal */}
      <AnimatePresence>
        {selectedBundle && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setSelectedBundle(null); setBundleFlavors([]); }}
              className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-[100] bg-white md:w-full md:max-w-2xl rounded-[60px] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-10 md:p-12 border-b flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-black uppercase tracking-tighter">{selectedBundle.label}</h2>
                  <p className="text-xs font-black uppercase tracking-widest opacity-40 mt-1">Choose {selectedBundle.count} flavors</p>
                </div>
                <button onClick={() => { setSelectedBundle(null); setBundleFlavors([]); }} className="p-3 hover:bg-[#FAD9D5] rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-10 md:p-12 space-y-4">
                {PRODUCTS.map(product => {
                  const count = bundleFlavors.filter(f => f === product.name).length;
                  return (
                    <div key={product.id} className="flex items-center justify-between p-4 bg-[#FDF8F5] rounded-3xl">
                      <div className="flex items-center gap-4">
                        <img src={product.image} className="w-12 h-12 object-contain" alt="" />
                        <span className="font-black uppercase tracking-tighter">{product.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => {
                            const idx = bundleFlavors.indexOf(product.name);
                            if (idx > -1) {
                              const newFlavors = [...bundleFlavors];
                              newFlavors.splice(idx, 1);
                              setBundleFlavors(newFlavors);
                            }
                          }}
                          className="p-2 hover:text-[#7A0000] disabled:opacity-20"
                          disabled={count === 0}
                        >
                          <Minus className="w-5 h-5" />
                        </button>
                        <span className="font-black w-4 text-center">{count}</span>
                        <button 
                          onClick={() => {
                            if (bundleFlavors.length < selectedBundle.count) {
                              setBundleFlavors([...bundleFlavors, product.name]);
                            }
                          }}
                          className="p-2 hover:text-[#7A0000] disabled:opacity-20"
                          disabled={bundleFlavors.length === selectedBundle.count}
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-10 md:p-12 bg-[#FDF8F5] border-t">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-black uppercase tracking-widest opacity-40">Selected: {bundleFlavors.length}/{selectedBundle.count}</span>
                  <span className="text-2xl font-black">{selectedBundle.price}dhs</span>
                </div>
                <button 
                  disabled={bundleFlavors.length !== selectedBundle.count}
                  onClick={addBundleToCart}
                  className="w-full bg-[#7A0000] text-white py-5 rounded-full font-black uppercase tracking-widest hover:bg-[#5D4037] transition-all shadow-xl disabled:opacity-50"
                >
                  Add Bundle to Cart
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
