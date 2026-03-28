"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  PenTool, ShoppingBag, Truck, ShieldCheck, Boxes,
  Home, Building2, HardHat, Trophy, Target, Users,
  Star, BadgeIndianRupee, Headset, MapPin, Phone,
  ArrowRight, Check, MessageCircleHeart,
  ClipboardList, PackageCheck, Sparkles
} from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } }
};
const stagger = { visible: { transition: { staggerChildren: 0.14 } } };

// ─── DATA ──────────────────────────────────────────────────────────────────────

const services = [
  {
    icon: PenTool,
    title: "Tile Consultation",
    desc: "Expert guidance from our in-house interior advisors to help select the exact blend of styles and textures for your space.",
    tag: "All Customers",
    benefits: ["Free 1-on-1 expert session", "Color & pattern matching", "Budget-fit recommendations"]
  },
  {
    icon: ShoppingBag,
    title: "Product Selection Guidance",
    desc: "Walk through our massive physical showroom with hands-on assistance. We explain material properties and maintenance for every product.",
    tag: "Homeowners",
    benefits: ["Hands-on touch & feel experience", "Technical specification walkthrough", "Side-by-side comparisons"]
  },
  {
    icon: ShieldCheck,
    title: "Bathware Solutions",
    desc: "Complete your bathroom with designer faucets, showers, sanitary ware, and bath tubs from authorized EROS collections.",
    tag: "Designers",
    benefits: ["Official EROS catalog access", "Coordinated fixture sets", "Warranty-backed products"]
  },
  {
    icon: Truck,
    title: "Same-Day Local Delivery",
    desc: "For Vadodara customers, we promise swift same-day delivery so your construction timeline never slips.",
    tag: "All Customers",
    benefits: ["Free local area delivery", "Scheduled time-slot options", "Safe & secure packaging"]
  },
  {
    icon: Boxes,
    title: "Bulk Supply for Contractors",
    desc: "Builders and contractors benefit from wholesale pricing, dedicated account management, and high-volume inventory.",
    tag: "Builders",
    benefits: ["Wholesale pricing tiers", "Project-based credit terms", "Dedicated procurement desk"]
  }
];

const processSteps = [
  {
    step: "01",
    icon: MessageCircleHeart,
    title: "Consultation",
    desc: "Begin with a free conversation. Our experts understand your vision, space dimensions, and budget requirements."
  },
  {
    step: "02",
    icon: ShoppingBag,
    title: "Product Selection",
    desc: "Walk through our expansive showroom. We hand-pick options that perfectly align with your brief."
  },
  {
    step: "03",
    icon: ClipboardList,
    title: "Finalization",
    desc: "Confirm quantities, finishes, and delivery dates. We provide a transparent and itemized cost estimate."
  },
  {
    step: "04",
    icon: PackageCheck,
    title: "Delivery & Support",
    desc: "Receive your order on time with safe packaging. We are available post-delivery for any support needed."
  }
];

const standoutReasons = [
  { icon: Trophy, title: "20+ Years Experience", desc: "Two decades of industry expertise guiding thousands of successful projects." },
  { icon: Headset, title: "Expert Staff", desc: "Trained advisors combining technical tiling knowledge with interior aesthetics." },
  { icon: ShieldCheck, title: "Authorized EROS Dealer", desc: "Genuine product guarantees and authorized manufacturer support." },
  { icon: BadgeIndianRupee, title: "Competitive Pricing", desc: "Our mega-distributor status means you always get the best rates." },
  { icon: Star, title: "4.8★ Local Rating", desc: "Consistently top-rated by homeowners, contractors, and designers in Vadodara." }
];

const audiences = [
  {
    icon: Home,
    title: "Homeowners",
    desc: "Transforming new builds or renovations is stressful. We simplify the process with expert advice and a one-stop product range so you love the result.",
    color: "bg-orange-50 border-orange-100"
  },
  {
    icon: Building2,
    title: "Interior Designers",
    desc: "We are the go-to sourcing partner for professionals. Access our exclusive imported collections and designer consultations for bespoke client projects.",
    color: "bg-blue-50 border-blue-100"
  },
  {
    icon: HardHat,
    title: "Contractors & Builders",
    desc: "Large-scale supply timelines require precision logistics. Our bulk inventory and dedicated project desk keep your builds on schedule and on budget.",
    color: "bg-green-50 border-green-100"
  }
];

// ─── COMPONENTS ────────────────────────────────────────────────────────────────

function ServiceCard({ svc, idx }: { svc: typeof services[0], idx: number }) {
  const Icon = svc.icon;
  return (
    <motion.div
      variants={fadeIn}
      className="bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 p-8 flex flex-col group hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary transition-colors duration-300 shrink-0">
          <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
        </div>
        <span className="text-xs font-bold uppercase tracking-wide text-primary bg-primary/10 px-3 py-1.5 rounded-full">
          {svc.tag}
        </span>
      </div>
      <h3 className="text-2xl font-bold text-secondary mb-3">{svc.title}</h3>
      <p className="text-gray-500 leading-relaxed mb-6 flex-1">{svc.desc}</p>
      <ul className="space-y-2.5 pt-5 border-t border-gray-50">
        {svc.benefits.map((b, i) => (
          <li key={i} className="flex items-center text-sm text-gray-600">
            <Check className="w-4 h-4 text-green-500 mr-2.5 shrink-0" />
            {b}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

// ─── PAGE ───────────────────────────────────────────────────────────────────────

export default function ServicesClient() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-gray-50">

      {/* 1. INTRO SECTION */}
      <section className="bg-white py-20 md:py-28 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              <Sparkles className="w-4 h-4" /> End-to-End Project Support
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-secondary mb-6 leading-tight">
              Services Built Around <span className="text-primary">Your Vision</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
              From the very first consultation to on-site delivery, Shreeji Tiles handles every step of your tiling and bathware journey—so you never have to chase multiple vendors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. SERVICES GRID */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">What We <span className="text-primary">Offer</span></h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Tailored services for homeowners, designers, and builders alike.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc, idx) => (
              <ServiceCard key={idx} svc={svc} idx={idx} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. HOW WE WORK */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">How We <span className="text-primary">Work</span></h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">A simple, transparent process designed to keep you in control at every stage.</p>
          </motion.div>

          <div className="relative">
            {/* Connecting line (desktop only) */}
            <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gray-100 z-0"></div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {processSteps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div key={idx} variants={fadeIn} className="flex flex-col items-center text-center">
                    <div className="relative mb-6">
                      <div className="w-20 h-20 bg-white border-2 border-primary/20 rounded-full flex items-center justify-center shadow-lg shadow-primary/5 mb-0">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-extrabold w-7 h-7 rounded-full flex items-center justify-center shadow">
                        {step.step}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-secondary mb-3">{step.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          <div className="mt-16 text-center">
            <Link href="/quote" className="inline-flex items-center gap-2 bg-primary hover:bg-highlight text-white px-10 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-primary/20">
              Start Your Consultation <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY OUR SERVICES STAND OUT */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">Why Our Services <span className="text-primary">Stand Out</span></h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Built on two decades of proven excellence and thousands of satisfied projects.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {standoutReasons.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div key={idx} variants={fadeIn} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="text-lg font-bold text-secondary mb-2">{item.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 5. TRUST STATS */}
      <section className="py-16 bg-secondary">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center divide-x-0 sm:divide-x divide-white/10">
            {[
              { icon: Trophy, num: "20+", label: "Years Experience" },
              { icon: Target, num: "11,000+", label: "Projects Delivered" },
              { icon: Users, num: "15,000+", label: "Trusted Clients" }
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div key={i} variants={fadeIn} className="flex flex-col items-center p-6">
                  <Icon className="w-9 h-9 text-primary mb-4" />
                  <h3 className="text-5xl font-extrabold text-white mb-2 tracking-tight">{stat.num}</h3>
                  <p className="text-gray-400 font-medium text-lg">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 7. WHO WE SERVE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">Who We <span className="text-primary">Serve</span></h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Our services are tailored to fit the specific unique needs of every type of client.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {audiences.map((aud, idx) => {
              const Icon = aud.icon;
              return (
                <motion.div key={idx} variants={fadeIn} className={`p-10 rounded-3xl border ${aud.color} flex flex-col`}>
                  <div className="w-16 h-16 bg-white shadow-sm rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary mb-4">{aud.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{aud.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 6. SHOWROOM EXPERIENCE */}
      <section className="py-28 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/showroom1.jpg"
            alt="Showroom Display"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover opacity-15"
           onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
              Experience Our Services In Person
            </h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed font-light max-w-2xl mx-auto">
              Visit our large display showroom in Vadodara. See real installation mockups, touch materials, and speak directly with our design experts. It makes all the difference.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/contact" className="bg-primary text-white hover:bg-highlight px-10 py-4 rounded-xl font-bold text-lg transition-colors shadow-xl flex items-center justify-center gap-2">
                <MapPin className="w-5 h-5" /> Visit Showroom
              </Link>
              <a href="tel:+919898713167" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-secondary px-10 py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 8. CUSTOMER ASSURANCE */}
      <section className="py-20 bg-white border-t border-gray-100 text-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <MessageCircleHeart className="w-12 h-12 text-primary mx-auto mb-6" />
          <p className="text-2xl md:text-4xl font-light text-secondary max-w-4xl mx-auto leading-relaxed italic text-balance">
            "We don't just sell products—we partner with you to build your dream space, one tile at a time."
          </p>
          <p className="text-gray-400 mt-6 font-medium">— The Shreeji Tiles Family</p>
        </motion.div>
      </section>

      {/* 9. STRONG CTA */}
      <section className="py-24 bg-gradient-to-r from-secondary to-[#2d3f52] text-center px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 opacity-5 border-[48px] border-primary rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Need Expert Help For Your Project?</h2>
          <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto">
            Whether you're a first-time homeowner or an experienced contractor, our team is ready to guide you from concept to completion.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/quote" className="bg-white text-secondary hover:bg-gray-100 px-10 py-5 rounded-xl font-extrabold text-xl shadow-2xl transition-all">
              Get a Free Quote
            </Link>
            <Link href="/contact" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-secondary px-10 py-5 rounded-xl font-extrabold text-xl transition-all flex items-center justify-center gap-2">
              Contact Us <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
