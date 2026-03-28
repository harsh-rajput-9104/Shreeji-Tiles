<div align="center">

# 🏛️ Shreeji Tiles

### Premium Tiles & Bathware Showroom — Vadodara, Gujarat

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-ea4c89?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

> **A modern, SEO-optimized business website** for Shreeji Tiles — Vadodara's trusted premium tiles and bathware showroom with 20+ years of expertise and 15,000+ happy clients.

</div>

---

## ✨ Live Demo

> 🌐 **[shreejitiles.com](https://shreejitiles.com)** *(Deploy on Vercel — see instructions below)*

---

## 📸 Project Overview

Shreeji Tiles is a full-featured **Next.js 14 (App Router)** business website designed to:

- 🎯 Generate leads via a **"Get a Free Quote"** form
- 🏬 Showcase the massive product showroom and catalog
- 📍 Drive **local foot traffic** and phone calls
- 🔍 Rank for **local SEO** keywords in Vadodara

---

## 🗂️ Project Structure

```
SHREEJITILE/
├── app/                        # Next.js App Router
│   ├── about/                  # About Us page
│   │   ├── AboutClient.tsx     # Client-side animated About component
│   │   └── page.tsx
│   ├── api/
│   │   └── quote/              # API route for quote form submissions
│   ├── contact/                # Contact Us page
│   │   └── page.tsx
│   ├── gallery/                # Gallery page (masonry grid)
│   │   └── page.tsx
│   ├── products/               # Products catalog page
│   │   ├── data.ts             # Product data definitions
│   │   └── page.tsx
│   ├── quote/                  # Get a Free Quote page
│   │   └── page.tsx (via api/)
│   ├── services/               # Services overview page
│   ├── error.tsx               # Global error boundary
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout (Navbar + Footer)
│   └── page.tsx                # Home page (main landing)
│
├── components/
│   ├── Navbar.tsx              # Responsive sticky navigation
│   └── Footer.tsx              # Site-wide footer
│
├── lib/
│   └── images.ts               # Centralized image path constants
│
├── public/
│   └── images/                 # Local image assets
│       ├── tile1.jpg
│       ├── tile2.jpg
│       ├── bathroom1.jpg
│       ├── showroom1.jpg
│       └── fallback.jpg        # Fallback for broken images
│
├── .gitignore
├── next.config.mjs             # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS theme (brand colors)
├── tsconfig.json
├── package.json
└── PRD.md                      # Product Requirement Document
```

---

## 🚀 Tech Stack

| Technology | Purpose | Version |
|---|---|---|
| **Next.js** | Full-stack React framework (App Router) | 14.2.x |
| **TypeScript** | Type-safe development | ^5.x |
| **Tailwind CSS** | Utility-first styling | ^3.4.x |
| **Framer Motion** | Smooth animations & micro-interactions | ^11.x |
| **Lucide React** | Beautiful icon library | ^0.446.x |
| **clsx + tailwind-merge** | Conditional class merging | Latest |
| **PostCSS** | CSS processing pipeline | ^8.x |

---

## 🎨 Design System

### Brand Color Palette

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#C47A2C` | Earthy gold — CTAs, icons, accents |
| `secondary` | `#1F2937` | Deep navy-gray — Text, headers |
| `accent` | `#E5E7EB` | Light gray — Backgrounds, cards |
| `highlight` | `#F59E0B` | Amber — Hover states, badges |

### Animation Strategy
- **Framer Motion** `whileInView` for scroll-triggered reveals
- `AnimatePresence` for FAQ accordion transitions
- Custom `AnimatedCounter` for live statistics on scroll
- CSS `transition` utilities for hover micro-interactions

---

## 📄 Pages & Features

| Page | Route | Key Features |
|---|---|---|
| 🏠 **Home** | `/` | Hero, Stats counter, Product ecosystem, Why Us, Showroom CTA, FAQ, Quote CTA |
| 📖 **About** | `/about` | Business story, mission, team, trust signals |
| 📦 **Products** | `/products` | Filtered grid of tiles & bathware categories |
| 🖼️ **Gallery** | `/gallery` | Masonry/grid layout with lightbox preview |
| 🛎️ **Services** | `/services` | Consultation, delivery, bulk supply info |
| 📬 **Get Quote** | `/quote` | Lead generation form with email submission |
| 📞 **Contact** | `/contact` | Map embed, click-to-call, WhatsApp CTA |

---

## ⚙️ Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/shreeji-tiles.git
cd shreeji-tiles
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Email service for the Get Quote form (e.g., Nodemailer / Resend)
EMAIL_SERVICE_API_KEY=your_api_key_here
EMAIL_TO=info@shreejitiles.com
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## 📜 Available Scripts

```bash
npm run dev        # Start development server (hot-reload)
npm run build      # Build production bundle
npm run start      # Start production server
npm run lint       # Run ESLint checks
```

---

## 🌐 Deployment

This project is optimized for **[Vercel](https://vercel.com/)** — zero-config deployment for Next.js.

### Deploy in One Click

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/)

### Manual Deployment Steps

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Add your **Environment Variables** in the Vercel dashboard
5. Click **Deploy**

> 💡 Vercel auto-detects Next.js and sets the correct build settings.

---

## 🔍 SEO Configuration

- **Meta titles & descriptions** configured per page via `layout.tsx` and page-level metadata exports
- **Target keywords**: `tiles showroom Vadodara`, `bathroom tiles Vadodara`, `tile dealers near me`, `bathware showroom Vadodara`
- **Semantic HTML5** structure (h1 → h2 → h3 hierarchy)
- **Image alt tags** on all `next/image` components
- **Optimized images** with lazy loading via `next/image`

---

## 📦 Key Features

- ✅ **Animated Statistics Counter** — counts up on scroll into view
- ✅ **FAQ Accordion** — smooth expand/collapse with Framer Motion
- ✅ **Product Ecosystem Grid** — 6-category showcase with hover effects
- ✅ **Responsive Navbar** — sticky with mobile hamburger menu
- ✅ **Image Fallback System** — prevents broken images with `/images/fallback.jpg`
- ✅ **Quote API Route** — server-side form handling for lead capture
- ✅ **Scroll-triggered Animations** — via `useInView` + Framer Motion
- ✅ **Mobile-first Design** — fully responsive across all breakpoints

---

## 📞 Business Information

| Detail | Info |
|---|---|
| **Business** | Shreeji Tiles |
| **Type** | Tiles Showroom & Bathware Dealer |
| **Authorization** | EROS Authorized Distributor |
| **Phone** | [098987 13167](tel:+919898713167) |
| **Email** | info@shreejitiles.com |
| **Location** | B/H Samruddhi Complex, Shed No. 10 Anand Estate, Dabhoi Rd, Vadodara, Gujarat 390004 |
| **Hours** | Open until 8:00 PM |
| **Rating** | ⭐ 4.8/5 by local residents |

---

## 🔮 Future Roadmap

- [ ] WhatsApp Click-to-Chat integration
- [ ] Admin panel for product management (CMS)
- [ ] Product detail pages with specifications
- [ ] Blog section for local SEO growth
- [ ] Customer reviews & testimonials system
- [ ] Google Maps embed on Contact page

---

## 🤝 Contributing

This is a private business website. For bugs or feature requests, please contact the developer.

---

## 📜 License

This project is **proprietary** and built exclusively for **Shreeji Tiles, Vadodara**. All rights reserved.

---

<div align="center">

Built with ❤️ in **Vadodara, Gujarat, India** 🇮🇳

</div>
