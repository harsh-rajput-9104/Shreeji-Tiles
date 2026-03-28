import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary text-accent py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">SHREEJI TILES</h3>
          <p className="text-sm opacity-80 mb-6 max-w-sm leading-relaxed">
            Authorized EROS distributor. Your trusted local dealer in Vadodara for premium floor tiles, wall tiles, designer tiles, and bathware.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/products" className="hover:text-primary transition-colors">Products</Link></li>
            <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
            <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Contact Info</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start">
              <MapPin className="mr-3 text-primary mt-0.5 flex-shrink-0" size={18} />
              <span className="leading-relaxed">
                B/H Samruddhi Complex, Shed No. 10 Anand Estate,<br />
                Dabhoi, Pratap Nagar Rd, Opp. Yamuna Mill Road,<br />
                Vadodara, Gujarat 390004
              </span>
            </li>
            <li className="flex items-center">
              <Phone className="mr-3 text-primary" size={18} />
              <a href="tel:+919898713167" className="hover:text-primary transition-colors">
                098987 13167
              </a>
            </li>
            <li className="flex items-center">
              <Mail className="mr-3 text-primary" size={18} />
              <a href="mailto:info@shreejitiles.com" className="hover:text-primary transition-colors">
                info@shreejitiles.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-gray-700 text-center text-sm opacity-60">
        &copy; {new Date().getFullYear()} Shreeji Tiles. All rights reserved.
      </div>
    </footer>
  );
}
