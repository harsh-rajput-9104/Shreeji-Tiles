"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Eye, MapPin, Phone, Trophy, Target, Users, Sparkles, ArrowRight } from 'lucide-react';

// ─── DATA ──────────────────────────────────────────────────────────────────────

type GalleryItem = {
  id: number;
  src: string;
  title: string;
  category: string;
  desc: string;
};

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: "/images/tile1.jpg",
    title: "Modern Living Room Flooring",
    category: "Floor Tiles",
    desc: "Polished marble-finish vitrified tiles creating a seamless luxury look."
  },
  {
    id: 2,
    src: "/images/tile2.jpg",
    title: "Calacatta Marble Feature Wall",
    category: "Wall Tiles",
    desc: "Italian-inspired large-format wall cladding for a dramatic focal point."
  },
  {
    id: 3,
    src: "/images/bathroom1.jpg",
    title: "Designer Bathroom Suite",
    category: "Bathroom Designs",
    desc: "Full-scale bathroom installation featuring imported Portuguese tiles."
  },
  {
    id: 4,
    src: "/images/tile1.jpg",
    title: "Geometric Backsplash Kitchen",
    category: "Kitchen",
    desc: "Hexagon mosaic pattern kitchen backsplash with matte black grout lines."
  },
  {
    id: 5,
    src: "/images/showroom1.jpg",
    title: "Shreeji Tiles Display Showroom",
    category: "Showroom",
    desc: "Our vast Vadodara showroom with hundreds of live display samples."
  },
  {
    id: 6,
    src: "/images/bathroom1.jpg",
    title: "Luxury Master Bathroom",
    category: "Bathroom Designs",
    desc: "Premium sanitary ware paired with full-height wall tile cladding."
  },
  {
    id: 7,
    src: "/images/tile2.jpg",
    title: "Corporate Office Lobby",
    category: "Commercial Projects",
    desc: "High-traffic porcelain tiles installed across 8,000 sq. ft. corporate lobby."
  },
  {
    id: 8,
    src: "/images/tile1.jpg",
    title: "Contemporary Bedroom Floor",
    category: "Floor Tiles",
    desc: "Warm wood-look planks creating an inviting bedroom ambiance."
  },
  {
    id: 9,
    src: "/images/tile2.jpg",
    title: "Open Kitchen Island Design",
    category: "Kitchen",
    desc: "Waterfall quartz countertop paired with matching subway wall tiles."
  },
  {
    id: 10,
    src: "/images/tile1.jpg",
    title: "Hotel Corridor Flooring",
    category: "Commercial Projects",
    desc: "Slip-resistant polished tiles installed in a star-rated hotel corridor."
  },
  {
    id: 11,
    src: "/images/showroom1.jpg",
    title: "Wall Tile Showroom Display",
    category: "Showroom",
    desc: "Full-height display panels showcasing our imported collection range."
  },
  {
    id: 12,
    src: "/images/bathroom1.jpg",
    title: "Spa-Style Wet Room",
    category: "Bathroom Designs",
    desc: "Anti-slip large format stone tiles creating a sophisticated wet room."
  },
];

const filterCategories = ["All", "Showroom", "Floor Tiles", "Wall Tiles", "Bathroom Designs", "Kitchen", "Commercial Projects"];

// ─── SUB COMPONENTS ────────────────────────────────────────────────────────────

function GalleryFilter({ active, onSelect }: { active: string; onSelect: (c: string) => void }) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {filterCategories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
            active === cat
              ? "bg-secondary text-white shadow-md shadow-secondary/20"
              : "bg-white text-gray-500 border border-gray-200 hover:border-gray-400 hover:text-secondary"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

function GalleryItemCard({ item, onClick }: { item: GalleryItem; onClick: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35 }}
      className="break-inside-avoid mb-5 relative rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl group"
      onClick={onClick}
    >
      <Image
        src={item.src}
        alt={item.title}
        width={600}
        height={400}
        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
       onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-5">
        <div className="translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-1.5 bg-white/10 px-2.5 py-1 rounded-full backdrop-blur-sm">
            {item.category}
          </span>
          <h3 className="text-white font-bold text-lg leading-snug mb-2">{item.title}</h3>
          <div className="flex items-center gap-2 text-white/80 text-sm font-medium">
            <Eye className="w-4 h-4" /> View Full Image
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function LightboxModal({
  items,
  current,
  onClose,
  onNext,
  onPrev,
}: {
  items: GalleryItem[];
  current: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  const item = items[current];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onNext, onPrev]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Close */}
      <button
        className="absolute top-5 right-5 w-11 h-11 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors z-10"
        onClick={(e) => { e.stopPropagation(); onClose(); }}
      >
        <X className="w-5 h-5" />
      </button>

      {/* Prev */}
      <button
        className="absolute left-3 md:left-6 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors z-10"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next */}
      <button
        className="absolute right-3 md:right-6 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors z-10"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Image + Info */}
      <motion.div
        key={item.id}
        initial={{ opacity: 0, scale: 0.93, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 15 }}
        transition={{ duration: 0.3 }}
        className="relative flex flex-col md:flex-row max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image Panel */}
        <div className="relative w-full md:w-2/3 h-64 md:h-[520px] bg-gray-100 shrink-0">
          <Image src={item.src || "/images/fallback.jpg"} alt={item.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
          <div className="absolute top-4 left-4">
            <span className="bg-primary text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow">
              {item.category}
            </span>
          </div>
          {/* Counter */}
          <div className="absolute bottom-4 right-4 bg-black/40 text-white/80 text-xs font-medium px-3 py-1 rounded-full backdrop-blur-sm">
            {current + 1} / {items.length}
          </div>
        </div>

        {/* Info Panel */}
        <div className="flex-1 flex flex-col justify-center p-8 md:p-10 bg-white">
          <h3 className="text-2xl md:text-3xl font-extrabold text-secondary mb-4 leading-snug">{item.title}</h3>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">{item.desc}</p>
          <div className="space-y-3 text-sm text-gray-400 mb-8">
            <p><span className="font-semibold text-secondary">Category:</span> {item.category}</p>
            <p><span className="font-semibold text-secondary">Use keyboard</span> ← → to navigate, Esc to close</p>
          </div>
          <Link
            href={`/quote?product=${encodeURIComponent(item.title)}`}
            onClick={onClose}
            className="w-full bg-secondary hover:bg-primary text-white text-center rounded-xl py-4 font-bold text-lg transition-colors flex items-center justify-center gap-2 shadow-lg"
          >
            Get Quote for This Style <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── MAIN PAGE ─────────────────────────────────────────────────────────────────

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter(g => g.category === activeCategory);

  const handleNext = useCallback(() => {
    setLightboxIndex(prev => prev !== null ? (prev + 1) % filtered.length : 0);
  }, [filtered.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex(prev => prev !== null ? (prev - 1 + filtered.length) % filtered.length : 0);
  }, [filtered.length]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <div className="flex flex-col w-full overflow-hidden bg-gray-50">

      {/* 1. INTRO SECTION */}
      <section className="bg-white py-20 md:py-28 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              <Sparkles className="w-4 h-4" /> Real Projects. Real Spaces.
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-secondary mb-6 leading-tight">
              Our <span className="text-primary">Gallery</span> of Work
            </h1>
            <p className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
              Browse through real showroom displays and client installation projects. Each image is a testament to our craftsmanship, design expertise, and premium product quality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. FILTERS + GRID */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Filter Bar */}
          <div className="mb-12">
            <GalleryFilter active={activeCategory} onSelect={handleCategoryChange} />
          </div>

          {/* Masonry Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5"
            >
              {filtered.map((item, idx) => (
                <GalleryItemCard
                  key={item.id}
                  item={item}
                  onClick={() => setLightboxIndex(idx)}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <p className="text-xl">No images in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* 6. GET IDEAS SECTION */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Sparkles className="w-12 h-12 text-primary mx-auto mb-5" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-secondary mb-5">
            Find Inspiration for Your Space
          </h2>
          <p className="text-lg text-gray-500 mb-8 leading-relaxed">
            Seen something you love? Our design consultants can help you replicate any look exactly—or create something entirely new and bespoke just for your vision.
          </p>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 bg-primary hover:bg-highlight text-white px-10 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-primary/20"
          >
            Get a Custom Quote <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* 8. TRUST STRIP */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 divide-x-0 sm:divide-x divide-gray-200 text-center">
            {[
              { icon: Trophy, num: "20+", label: "Years Experience" },
              { icon: Target, num: "11,000+", label: "Projects Delivered" },
              { icon: Users, num: "15,000+", label: "Trusted Clients" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center p-4">
                <stat.icon className="w-8 h-8 text-primary mb-3" />
                <h4 className="text-3xl font-extrabold text-secondary mb-1">{stat.num}</h4>
                <p className="text-gray-500 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SHOWROOM PROMOTION SECTION */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/showroom1.jpg"
            alt="Showroom background"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover opacity-10"
           onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
            See It in Real Life
          </h2>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed font-light max-w-2xl mx-auto">
            Photographs don't tell the full story. Visit our Vadodara showroom to walk through full-scale tile room sets, touch real surfaces, and speak with our specialists in person.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="bg-primary text-white hover:bg-highlight px-10 py-4 rounded-xl font-bold text-lg transition-colors shadow-xl flex items-center justify-center gap-2"
            >
              <MapPin className="w-5 h-5" /> Visit Showroom
            </Link>
            <a
              href="tel:+919898713167"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-secondary px-10 py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" /> Call Now
            </a>
          </div>
        </div>
      </section>

      {/* 5. LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <LightboxModal
            items={filtered}
            current={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
