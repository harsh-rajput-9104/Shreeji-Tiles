"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useAnimation, useSpring, useTransform } from 'framer-motion';
import { 
  CheckCircle, ShieldCheck, MapPin, Phone, Mail, 
  ChevronDown, Briefcase, Users, LayoutDashboard, Gem,
  BadgeIndianRupee, Store, Headset, CheckSquare,
  Building2, PenTool, LayoutTemplate, Bath, Droplet, ArrowRight,
  Target, Layers, Star
} from 'lucide-react';
import { IMAGES } from '@/lib/images';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } }
};

// --- ANIMATED COUNTER COMPONENT ---
function AnimatedCounter({ to, suffix = "", duration = 2 }: { to: number, suffix?: string, duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = to;
      const incrementTime = (duration * 1000) / end;
      // Optimize loop for high numbers by increasing step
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

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

// --- FAQ COMPONENT ---
function FAQAccordion({ question, answer, isOpen, onClick }: any) {
  return (
    <div className="border border-gray-100 rounded-xl mb-4 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <button 
        className="w-full text-left px-6 py-5 font-semibold text-secondary flex justify-between items-center focus:outline-none"
        onClick={onClick}
      >
        <span className="text-lg">{question}</span>
        <ChevronDown className={`w-5 h-5 text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="flex flex-col w-full overflow-hidden bg-gray-50">
      
      {/* 1. HERO SECTION (Enhanced) */}
      <section className="relative h-[85vh] min-h-[650px] w-full flex items-center justify-center bg-secondary">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.hero}
            alt="Luxury Tiles Showroom"
            fill
            sizes="100vw"
            className="object-cover opacity-40 mix-blend-overlay"
            priority
           onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/40 to-secondary/90"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="space-y-6 max-w-4xl mx-auto">
            <div className="inline-block bg-primary/20 border border-primary/30 backdrop-blur-sm text-primary-foreground px-4 py-1.5 rounded-full text-sm font-semibold tracking-wider uppercase mb-4 text-white">
              Vadodara&apos;s Premium Showroom
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
              Crafting Elegance With <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-highlight">Premium Tiles</span> & Bathware
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light">
              Your one-stop solution for luxurious, durable, and budget-friendly surfaces. Trusted by 15,000+ happy clients.
            </p>
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/quote" className="group bg-primary hover:bg-highlight text-white px-8 py-4 rounded-md font-bold text-lg transition-all shadow-[0_0_20px_rgba(196,122,44,0.4)] hover:shadow-[0_0_30px_rgba(196,122,44,0.6)] w-full sm:w-auto flex items-center justify-center gap-2">
                Get a Free Quote <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/products" className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 px-8 py-4 rounded-md font-bold text-lg transition-all w-full sm:w-auto">
                Explore Collection
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST STATS SECTION (NEW) */}
      <section className="py-16 bg-white relative -mt-10 z-20 max-w-6xl mx-auto rounded-2xl shadow-xl w-[95%]">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center divide-x-0 md:divide-x divide-gray-100">
            {[
              { icon: Briefcase, num: 20, suffix: "+", label: "Years Experience" },
              { icon: Target, num: 11000, suffix: "+", label: "Projects Completed" },
              { icon: Users, num: 15750, suffix: "+", label: "Happy Clients" },
              { icon: LayoutDashboard, num: 95000, suffix: "+", label: "Designs Available" }
            ].map((stat, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} viewport={{ once: true }} className="flex flex-col items-center p-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-3xl md:text-4xl font-extrabold text-secondary mb-1">
                  <AnimatedCounter to={stat.num} suffix={stat.suffix} />
                </h3>
                <p className="text-gray-500 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT ECOSYSTEM SECTION (NEW) */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">Our Complete <span className="text-primary">Ecosystem</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">A one-stop destination for all your home styling needs. From imported tiles to luxury bathware.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: LayoutTemplate, title: "Premium Tiles", desc: "Wall, Floor, Designer & Imported collections.", img: IMAGES.categories.floor },
              { icon: Droplet, title: "Faucets & Fittings", desc: "Elegant and durable bathroom faucets.", img: "/images/bathroom1.jpg" },
              { icon: Bath, title: "Sanitary Ware", desc: "Modern sanitary ware for contemporary homes.", img: "/images/bathroom1.jpg" },
              { icon: Gem, title: "Bath Tubs & Jacuzzi", desc: "Luxurious bathtubs for ultimate relaxation.", img: "/images/bathroom1.jpg" },
              { icon: CheckSquare, title: "Kitchen Sinks", desc: "High-grade stainless steel and quartz sinks.", img: "/images/tile2.jpg" },
              { icon: Briefcase, title: "Wooden & Vinyl Flooring", desc: "Warm, aesthetic, and moisture-resistant floors.", img: "/images/tile1.jpg" }
            ].map((cat, idx) => (
              <motion.div key={idx} variants={fadeIn} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-[380px]">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image src={cat.img || "/images/fallback.jpg"} alt={cat.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover group-hover:scale-110 transition-transform duration-700"  onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <cat.icon className="text-primary w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-secondary">{cat.title}</h3>
                  </div>
                  <p className="text-gray-500 mb-4 flex-1">{cat.desc}</p>
                  <Link href="/products" className="text-primary font-semibold flex items-center tracking-wide hover:text-highlight transition-colors">
                    Explore Range <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (UPGRADED) */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-6">Why <span className="text-primary">Shreeji Tiles?</span></h2>
              <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                We bridge the gap between imagination and execution. Offering both budget-friendly durability and imported premium luxury under one massive roof.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: ShieldCheck, title: "20+ Years Expertise", desc: "Two decades of delivering unmatched quality and trust in Vadodara." },
                  { icon: BadgeIndianRupee, title: "Lowest Prices for Brands", desc: "Wholesale advantages passed on directly to retail customers." },
                  { icon: Store, title: "Huge Showroom Display", desc: "Experience full-size mockups before making a decision." },
                  { icon: Headset, title: "Expert Consultation", desc: "Dedicated staff to guide you seamlessly through selection." },
                  { icon: Layers, title: "One-Stop Solution", desc: "Tiles, bathware, flooring, sinks — everything you need." }
                ].map((item, id) => (
                  <div key={id} className="flex gap-4 items-start group">
                    <div className="w-12 h-12 bg-gray-50 group-hover:bg-primary/10 rounded-xl flex items-center justify-center shrink-0 transition-colors">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-secondary mb-1">{item.title}</h4>
                      <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative h-[650px] rounded-3xl overflow-hidden shadow-2xl">
               <Image 
                 src="/images/showroom1.jpg" 
                 alt="Showroom view" 
                 fill 
                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                 className="object-cover"
                onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
               <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent"></div>
               <div className="absolute bottom-10 left-10 right-10">
                 <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-white">
                   <div className="flex items-center gap-4 mb-2">
                     <Star className="w-6 h-6 text-highlight fill-highlight" />
                     <Star className="w-6 h-6 text-highlight fill-highlight" />
                     <Star className="w-6 h-6 text-highlight fill-highlight" />
                     <Star className="w-6 h-6 text-highlight fill-highlight" />
                     <Star className="w-6 h-6 text-highlight fill-highlight" />
                   </div>
                   <p className="font-semibold text-xl">Rated 4.8/5 by Local Residents</p>
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. ARCHITECT / DESIGNER SECTION (NEW) */}
      <section className="py-24 bg-accent/20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
             <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                <Image src="/images/showroom1.jpg" alt="Architects meeting" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover"  onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
             </motion.div>
             <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
               <div className="flex items-center gap-3 mb-4">
                 <Building2 className="w-8 h-8 text-primary" />
                 <h2 className="text-3xl md:text-4xl font-bold text-secondary">Trusted by Professionals</h2>
               </div>
               <p className="text-xl text-gray-600 leading-relaxed mb-6 font-light">
                 We are the preferred sourcing ground for <strong className="font-semibold text-secondary">Architects</strong> and <strong className="font-semibold text-secondary">Interior Designers</strong>.
               </p>
               <p className="text-gray-500 leading-relaxed mb-8">
                 Professionals love our diverse range of imported collections, exact-match capabilities, and robust bulk-supply logistics. We help turn architectural blueprints into stunning realities.
               </p>
               <button className="text-primary font-bold border-b-2 border-primary hover:text-highlight hover:border-highlight transition-all pb-1 flex items-center gap-2">
                 Partner With Us <ArrowRight className="w-4 h-4" />
               </button>
             </motion.div>
          </div>
        </div>
      </section>

      {/* 6. SHOWROOM EXPERIENCE SECTION (NEW) */}
      <section className="relative py-32 bg-secondary">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/showroom1.jpg"
            alt="Vast Showroom Display"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover opacity-20"
           onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <MapPin className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Experience It In Person</h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-3xl mx-auto">
              Visit our large display showroom in Vadodara featuring full-size tiles, exclusive designer collections, and live bathware installations. Touching the textures makes all the difference.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/contact" className="bg-primary text-white hover:bg-highlight px-8 py-4 rounded-md font-bold text-lg transition-all shadow-lg mx-auto sm:mx-0 inline-flex items-center">
                Get Directions
              </Link>
              <Link href="/gallery" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-secondary px-8 py-4 rounded-md font-bold text-lg transition-all mx-auto sm:mx-0 inline-flex items-center">
                View Gallery First
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. FAQ SECTION (NEW) */}
      <section className="py-24 bg-white">
         <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">Frequently Asked <span className="text-primary">Questions</span></h2>
              <p className="text-gray-500 text-lg">Everything you need to know about our products and services.</p>
            </div>
            
            <div className="space-y-2">
              {[
                { 
                  q: "Do you provide budget-friendly products?", 
                  a: "Absolutely! We position ourselves as a dual-solution provider. While we host elite designer configurations, we also have a massive range of highly durable, strictly budget-friendly tiles and sanitary wear for economical projects without compromising on quality." 
                },
                { 
                  q: "Why choose Shreeji Tiles over others?", 
                  a: "With 20+ years of trust, we are an authorized EROS distributor offering lowest brand prices, transparent dealing, same-day delivery logistics, and a vast physical showroom that allows you to see live mockups." 
                },
                { 
                  q: "How do you help customers select products?", 
                  a: "Our expert consultation team is specifically trained in interior aesthetics and technical material properties. We will guide you on water absorption rates, slip resistance, and color theory to perfectly match your blueprint." 
                }
              ].map((faq, idx) => (
                <FAQAccordion 
                  key={idx} 
                  question={faq.q} 
                  answer={faq.a} 
                  isOpen={openFaq === idx} 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)} 
                />
              ))}
            </div>
         </div>
      </section>

      {/* 8. STRONG CTA SECTION (NEW) */}
      <section className="py-20 bg-gradient-to-r from-secondary to-[#2a374a] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-32 opacity-5 border-[40px] border-primary rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Looking for the perfect tiles?</h2>
          <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto">
            Stop searching. We have exactly what your home deserves. Let our experts provide you with a tailored estimate today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/quote" className="bg-white text-secondary hover:bg-gray-100 px-10 py-4 rounded-lg font-extrabold text-xl shadow-2xl transition-all tracking-wide border-2 border-transparent">
              Get Quote
            </Link>
            <a href="tel:+919898713167" className="bg-primary hover:bg-highlight text-white px-10 py-4 rounded-lg font-extrabold text-xl shadow-lg transition-all tracking-wide flex items-center justify-center gap-2">
              <Phone className="w-6 h-6" /> Call Now
            </a>
          </div>
        </div>
      </section>

      {/* 9. CONTACT STRIP (NEW) */}
      <section className="bg-white border-b border-gray-100 py-10 shadow-sm z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Call Us Directly</p>
                  <a href="tel:+919898713167" className="text-lg font-bold text-secondary hover:text-primary transition-colors">098987 13167</a>
                </div>
              </div>

              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Email Support</p>
                  <a href="mailto:info@shreejitiles.com" className="text-lg font-bold text-secondary hover:text-primary transition-colors">info@shreejitiles.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Showroom Location</p>
                  <p className="text-lg font-bold text-secondary">Anand Estate, Vadodara</p>
                </div>
              </div>

           </div>
        </div>
      </section>

    </div>
  );
}
