"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, X, Check, Eye, HelpCircle, Phone, 
  MapPin, Trophy, Target, Users, ArrowRight 
} from 'lucide-react';
import { products, categories, categoryDescriptions, Product } from './data';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Filter Logic: Includes category match + search text match
  const filteredProducts = useMemo(() => {
    let result = products;
    if (activeCategory !== "All") {
      result = result.filter(p => p.category === activeCategory);
    }
    if (searchQuery.trim().length > 0) {
      result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return result;
  }, [activeCategory, searchQuery]);

  // Badge Color Map
  const getBadgeStyle = (badge?: string) => {
    switch(badge) {
      case 'Premium': return 'bg-gray-900 text-white';
      case 'Popular': return 'bg-primary text-white';
      case 'New': return 'bg-green-600 text-white';
      case 'Best Value': return 'bg-blue-600 text-white';
      default: return 'hidden';
    }
  };

  return (
    <div className="flex flex-col w-full bg-gray-50/50">
      
      {/* 1. CATEGORY INTRO SECTION */}
      <section className="bg-white py-16 md:py-24 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-secondary mb-6">Our <span className="text-primary">Premium Collections</span></h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our wide range of imported tiles, bathware, and premium fittings designed specifically for modern homes and commercial spaces.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex flex-col items-center">
        
        {/* 2. SEARCH FUNCTIONALITY */}
        <div className="w-full max-w-2xl mx-auto mb-10 relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="text-gray-400 w-5 h-5" />
          </div>
          <input 
            type="text" 
            placeholder="Search for tiles, faucets, marble..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 text-secondary placeholder-gray-400 rounded-full py-4 pl-12 pr-6 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-lg"
          />
        </div>

        {/* 3. ADVANCED FILTER UI */}
        <div className="flex flex-wrap justify-center gap-3 mb-8 w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setSearchQuery(''); }}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 relative overflow-hidden ${
                activeCategory === cat 
                  ? "bg-secondary text-white shadow-md shadow-secondary/20" 
                  : "bg-white text-gray-500 border border-gray-200 hover:border-gray-400 hover:text-secondary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 9. CATEGORY DESCRIPTION */}
        <motion.div 
          key={activeCategory} 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 max-w-4xl"
        >
          <div className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-3">
            {activeCategory} Selection
          </div>
          <p className="text-gray-500 text-lg">{categoryDescriptions[activeCategory]}</p>
        </motion.div>

        {/* Grid and States */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 w-full text-gray-400">
            <Search className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p className="text-xl font-medium">No products found matching your search.</p>
            <button onClick={() => {setSearchQuery(''); setActiveCategory('All');}} className="mt-4 text-primary font-bold hover:underline">
              Clear Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={product.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-shadow border border-gray-100 group flex flex-col"
                >
                  {/* Image & Badges */}
                  <div className="relative h-72 w-full overflow-hidden">
                    <Image
                      src={product.image || "/images/fallback.jpg"}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                     onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
                    
                    {product.badge && (
                      <div className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold uppercase tracking-wide rounded-md shadow-sm z-10 ${getBadgeStyle(product.badge)}`}>
                        {product.badge}
                      </div>
                    )}

                    {/* Quick Action Overlay */}
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-4 z-20">
                      <button 
                        onClick={() => setQuickViewProduct(product)}
                        className="bg-white text-secondary px-6 py-2.5 rounded-full font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2"
                      >
                        <Eye className="w-4 h-4" /> Quick View
                      </button>
                      <Link 
                        href={`/quote?product=${encodeURIComponent(product.name)}`}
                        className="bg-primary text-white border border-primary/50 px-6 py-2.5 rounded-full font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2"
                      >
                        Get Quote  <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{product.category}</p>
                    <h3 className="text-xl font-bold text-secondary mb-3">{product.name}</h3>
                    
                    <ul className="space-y-2 flex-1 mb-6 mt-2 border-t border-gray-50 pt-4">
                      {product.features.map((feat, i) => (
                        <li key={i} className="flex items-start text-sm text-gray-500">
                          <Check className="w-4 h-4 text-primary mr-2 mt-0.5 shrink-0" />
                          <span className="leading-tight">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* 6. PRODUCT GUIDANCE SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-16 h-16 bg-white shadow-sm border border-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-secondary mb-4">Not sure which product to choose?</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Our massive catalog can be overwhelming. Let our interior design experts guide you through the materials, finishes, and durability metrics perfectly suited for your home.
          </p>
          <Link href="/quote" className="inline-flex bg-secondary hover:bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg shadow-secondary/10 hover:shadow-primary/20 items-center">
            Get a Free Consultation <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

      {/* 7. TRUST STRIP */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 divide-x-0 sm:divide-x divide-gray-100">
            {[
              { icon: Trophy, num: "20+", label: "Years Experience" },
              { icon: Target, num: "11,000+", label: "Projects Delivered" },
              { icon: Users, num: "15,000+", label: "Trusted Clients" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center p-4">
                <stat.icon className="w-8 h-8 text-primary mb-3" />
                <h4 className="text-3xl font-extrabold text-secondary tracking-tight mb-1">{stat.num}</h4>
                <p className="text-gray-500 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SHOWROOM CTA SECTION */}
      <section className="py-24 bg-secondary text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/images/showroom1.jpg" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover opacity-10" alt="Showroom Background"  onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Experience It Physically</h2>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed font-light">
            Visit our <strong>Vadodara showroom</strong> to explore full-size physical displays, thousands of mockups, and true-to-life textures before you make any decisions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="bg-primary text-white hover:bg-highlight px-10 py-4 rounded-lg font-bold text-lg transition-colors shadow-xl flex items-center justify-center gap-2">
              <MapPin className="w-5 h-5" /> Get Directions
            </Link>
            <a href="tel:+919898713167" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-secondary px-10 py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" /> Call Now
            </a>
          </div>
        </div>
      </section>

      {/* 5. QUICK VIEW MODAL (IMPORTANT) */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto px-4 py-8">
            {/* Backdrop overlay */}
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-secondary/80 backdrop-blur-sm cursor-pointer"
              onClick={() => setQuickViewProduct(null)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/10 hover:bg-black/20 text-secondary rounded-full flex items-center justify-center transition-colors"
                onClick={() => setQuickViewProduct(null)}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full md:w-1/2 h-64 md:h-auto min-h-[350px]">
                <Image src={quickViewProduct.image || "/images/fallback.jpg"} alt={quickViewProduct.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover"  onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
                {quickViewProduct.badge && (
                  <div className={`absolute top-6 left-6 px-4 py-1.5 text-sm font-bold uppercase tracking-wide rounded-md shadow-md ${getBadgeStyle(quickViewProduct.badge)}`}>
                    {quickViewProduct.badge}
                  </div>
                )}
              </div>
              
              <div className="flex-1 p-8 md:p-12 flex flex-col justify-center bg-gray-50/30">
                <p className="text-sm font-bold text-primary uppercase tracking-widest mb-2">
                  {quickViewProduct.category}
                </p>
                <h3 className="text-3xl md:text-4xl font-extrabold text-secondary mb-4 leading-tight">
                  {quickViewProduct.name}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed mb-6 pb-6 border-b border-gray-200">
                  {quickViewProduct.desc}
                </p>
                
                <h4 className="text-sm font-bold text-secondary uppercase tracking-wider mb-4">Key Characteristics</h4>
                <ul className="space-y-3 mb-10">
                  {quickViewProduct.features.map((feat, i) => (
                    <li key={i} className="flex items-center text-gray-700 bg-white px-4 py-2.5 rounded-lg border border-gray-100 shadow-sm">
                      <Check className="w-5 h-5 text-green-500 mr-3" />
                      <span className="font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link 
                  href={`/quote?product=${encodeURIComponent(quickViewProduct.name)}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="w-full bg-secondary hover:bg-primary text-white text-center rounded-xl py-4 font-bold text-lg shadow-xl shadow-secondary/20 transition-all flex justify-center items-center gap-2"
                >
                  Request Fast Quote <ArrowRight className="w-5 h-5" />
                </Link>
                <p className="text-xs text-center text-gray-400 mt-4 leading-relaxed">
                  Have dimensions ready? Our experts can verify coverage sizes down to the exact millimeter within 6 working hours.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
