import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Shreeji Tiles | Premium Tiles & Bathware Showroom in Vadodara',
  description: 'Authorized EROS distributor in Vadodara offering premium floor tiles, wall tiles, designer tiles, and bathware. Visit Shreeji Tiles for best quality products.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased flex flex-col min-h-screen pt-20">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
