"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, Target, Trophy, Users, Heart, Briefcase, 
  MapPin, Store, BadgeIndianRupee, Headset, CheckCircle, 
  Building2, Bath, CheckSquare, Sparkles, LayoutTemplate,
  Gem, Handshake, ArrowRight, Archive, Star, Droplet
} from 'lucide-react';
import { IMAGES } from '@/lib/images';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } }
};

function AnimatedCounter({ to, suffix = "", duration = 2 }: { to: number, suffix?: string, duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = to;
      const incrementTime = (duration * 1000) / end;
      const step = end > 1000 ? Math.ceil(end / 100) : 1;
      
      const timer = setInterval(() => {
        start += step;
        if (start > end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, incrementTime * step);

      return () => clearInterval(timer);
    }
  }, [to, inView, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function AboutClient() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-gray-50">
      
      {/* 1. HERO / INTRO SECTION */}
      <section className="relative py-24 bg-white overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gray-50 z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <motion.div initial="hidden" animate="visible" variants={fadeIn}>
              <h1 className="text-4xl md:text-6xl font-extrabold text-secondary mb-6">
                About <span className="text-primary">Shreeji Tiles</span>
              </h1>
              <div className="w-24 h-1.5 bg-primary mx-auto mb-6 rounded-full"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Vadodara’s undisputed market leader in premium surfaces and bathware. A trusted name for local homeowners, contractors, and architects seeking endless design possibilities.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="relative h-[550px] w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image src={IMAGES.aboutHero} alt="Shreeji Tiles Showroom Vadodara" fill sizes="100vw" className="object-cover" priority  onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
                  <p className="text-white font-bold text-2xl">Authorized EROS Distributor</p>
                  <p className="text-white/80">Delivering excellence since day one.</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary">A One-Stop Solution Setup</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Shreeji Tiles isn’t just a store; it’s an experience center. We are deeply specialized in curating the finest flooring, wall claddings, and comprehensive bathroom fittings right in the heart of Vadodara.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                By bridging the gap between premium luxury imports and durable budget-friendly options, we’ve effectively eliminated the need for our clients to bounce between multiple vendors. We stock everything required to bring your blueprint to reality under one incredibly large roof.
              </p>
              <div className="flex gap-4">
                <Link href="/contact" className="bg-secondary text-white hover:bg-primary px-8 py-4 rounded-lg font-bold transition-colors">
                  Visit Us Today
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY / JOURNEY */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,100 C20,0 50,0 100,100" fill="none" stroke="#fff" strokeWidth="2"/>
           </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="max-w-4xl mx-auto space-y-8">
            <Heart className="w-16 h-16 mx-auto text-highlight fill-highlight/20" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Journey</h2>
            <p className="text-xl md:text-2xl font-light leading-relaxed">
              Founded over two decades ago with a singular vision: to democratize quality without locking out affordability. What started as a modest local dealership quickly evolved into Vadodara’s most trusted mega-showroom.
            </p>
            <p className="text-lg text-white/80 leading-relaxed max-w-3xl mx-auto">
              Through sleepless nights, thousands of site deliveries, and an unwavering commitment to our customers, we mapped our growth parallel to the homes we helped build. Today, having served tens of thousands of clients, the Shreeji legacy is etched directly into the foundations of our city.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white p-12 rounded-3xl shadow-lg border border-gray-100 group hover:border-primary/50 transition-colors">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                <Target className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-3xl font-extrabold text-secondary mb-4">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To deliver uncompromising quality, stunning aesthetics, and structural durability that fits safely within our customer's budgets. We aim to take the stress out of home renovation.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white p-12 rounded-3xl shadow-lg border border-gray-100 group hover:border-secondary/50 transition-colors">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-secondary transition-colors">
                <Trophy className="w-8 h-8 text-secondary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-3xl font-extrabold text-secondary mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To be universally recognized as the absolute most trusted and reliable tile and bathware destination across the entirely of Gujarat, setting new benchmarks in retail service.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE OFFER (DETAILED) */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">Our <span className="text-primary">Expansive Catalog</span></h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">We take pride in our massive inventory. Whatever the architectural demand, we supply.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: LayoutTemplate, title: "Floor Tiles", desc: "Heavy-duty ceramics, porcelain, and vitrified tiles designed to handle massive footfall." },
              { icon: CheckSquare, title: "Wall Tiles", desc: "Moisture-resistant, easy-to-clean profiles perfect for kitchens and general aesthetics." },
              { icon: Sparkles, title: "Designer Tiles", desc: "Unique geometries and artistic motifs that serve as the focal point of any room." },
              { icon: Gem, title: "Imported Tiles", desc: "Ultra-luxury marble mimicking and glossy imports spanning distinct global cultures." },
              { icon: Bath, title: "Bathware & Sanitary", desc: "Toilets, washbasins, and comprehensive elegant ceramics for absolute hygiene." },
              { icon: Droplet, title: "Faucets & Accessories", desc: "Metallic accents, shower heads, and rust-proof modern bathroom plumbing fittings." },
              { icon: Archive, title: "Kitchen Sinks", desc: "Quartz and stainless steel deep kitchen basins ensuring long-lasting workflow." },
              { icon: Briefcase, title: "Wooden & Vinyl", desc: "Aesthetic wooden interlocking planks delivering warmth and water resistance." }
            ].map((offer, idx) => {
              const Icon = offer.icon;
              return (
                <motion.div key={idx} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="p-8 border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all bg-gray-50/50">
                  <Icon className="w-10 h-10 text-primary mb-6" />
                  <h4 className="text-xl font-bold text-secondary mb-3">{offer.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{offer.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. TRUST STATS SECTION */}
      <section className="py-20 bg-secondary relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center divide-x-0 md:divide-x divide-white/10">
            {[
              { icon: Briefcase, num: 20, suffix: "+", label: "Years Experience" },
              { icon: Target, num: 11000, suffix: "+", label: "Projects Supplied" },
              { icon: Users, num: 15000, suffix: "+", label: "Happy Clients" },
              { icon: Gem, num: 95000, suffix: "+", label: "Distinct Designs" }
            ].map((stat, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} viewport={{ once: true }} className="flex flex-col items-center p-4">
                <stat.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">
                  <AnimatedCounter to={stat.num} suffix={stat.suffix} />
                </h3>
                <p className="text-gray-400 font-medium text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CUSTOMERS TRUST US */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">The <span className="text-primary">Shreeji Benchmark</span></h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Why we remain the top-voted local market leader year after year.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Store, title: "Huge Showroom", desc: "A physically immersive experience. Touch the material before you buy." },
              { icon: Headset, title: "Expert Consultation", desc: "Our staff understands structural loads, moisture logic, and aesthetic theory." },
              { icon: BadgeIndianRupee, title: "Competitive Pricing", desc: "Because of our mega-distributor status, we command the absolute lowest retail rates." },
              { icon: ShieldCheck, title: "After-Sales Support", desc: "Hassle-free replacements on damaged deliveries. We stand by our catalog." }
            ].map((item, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:border-primary transition-colors">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-bold text-secondary mb-3">{item.title}</h4>
                <p className="text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SHOWROOM EXPERIENCE */}
      <section className="relative py-32 bg-secondary">
        <div className="absolute inset-0 z-0">
          <Image src="/images/showroom1.jpg" alt="Real life display" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover opacity-20"  onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Step Into Our World</h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Don't just browse catalogs. Our massive Anand Estate layout features real-life display setups, comprehensive bathroom modules, and thousands of full-size tile slabs physically racked for your inspection.
            </p>
            <Link href="/contact" className="bg-white text-secondary hover:bg-gray-100 px-10 py-5 rounded-md font-extrabold text-xl transition-all shadow-2xl inline-flex items-center gap-2">
              <MapPin className="w-6 h-6 text-primary" /> Visit Our Showroom
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 8. FOR ARCHITECTS & DESIGNERS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent/30 rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 border border-gray-100">
             <div className="flex-1 space-y-6">
               <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-white rounded-full text-sm font-semibold mb-2">
                  <Building2 className="w-4 h-4" /> B2B Partner Program
               </div>
               <h2 className="text-3xl md:text-5xl font-bold text-secondary">Are you a Professional?</h2>
               <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
                 We are the definitive trusted partner for architects, contractors, and interior designers across Vadodara. Leverage our specialized bulk-supply logistics, dedicated design consultation desks, and exclusive wholesale catalogs to bring your blueprints to life securely and on budget.
               </p>
               <ul className="space-y-3 mt-6">
                 {['Specialized Bulk Supply Pricing', 'Priority Showroom Desk & Design Consultation', 'Seamless Site-Delivery Network'].map((li, i) => (
                    <li key={i} className="flex items-center gap-3 text-secondary font-medium">
                      <CheckCircle className="w-5 h-5 text-primary" /> {li}
                    </li>
                 ))}
               </ul>
             </div>
             <div className="w-full md:w-1/3 flex justify-center">
                <div className="w-64 h-64 bg-primary/10 rounded-full flex items-center justify-center p-8 border-8 border-white shadow-xl">
                  <Handshake className="w-32 h-32 text-primary" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 9. CUSTOMER TRUST STATEMENT */}
      <section className="py-20 bg-gray-50 border-t border-gray-100 text-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Star className="w-12 h-12 text-highlight fill-highlight mx-auto mb-6" />
          <h2 className="text-2xl md:text-4xl font-light text-secondary max-w-4xl mx-auto leading-relaxed italic">
            "Thousands of happy customers in Vadodara deeply trust Shreeji Tiles to perfectly actualize their dream spaces."
          </h2>
        </motion.div>
      </section>

      {/* 10. STRONG CTA SECTION */}
      <section className="py-24 bg-gradient-to-r from-primary to-[#a86522] text-center px-4">
        <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8">Build Your Dream Space With Us</h2>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Link href="/quote" className="bg-white text-secondary hover:bg-gray-100 px-10 py-5 rounded-lg font-extrabold text-xl shadow-2xl transition-all">
            Get a Custom Quote
          </Link>
          <Link href="/contact" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-secondary px-10 py-5 rounded-lg font-extrabold text-xl transition-all flex items-center justify-center gap-2">
            Contact Us Today <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

    </div>
  );
}
