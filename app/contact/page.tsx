import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const metadata = {
  title: 'Contact Us | Shreeji Tiles Vadodara',
  description: 'Get in touch with Shreeji Tiles for inquiries, showroom visits, and product catalogs.',
};

export default function Contact() {
  return (
    <div className="bg-gray-50/50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Contact <span className="text-primary">Us</span></h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready to visit our showroom or need immediate assistance? Reach out to us using the details below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-secondary mb-8">Showroom Information</h2>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-primary/10 p-4 rounded-xl mr-5 shrink-0">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-secondary mb-1">Visit Us</h3>
                  <p className="text-gray-600 leading-relaxed max-w-sm">
                    B/H Samruddhi Complex, Shed No. 10 Anand Estate,<br />
                    Dabhoi, Pratap Nagar Rd, Opp. Yamuna Mill Road,<br />
                    Vadodara, Gujarat 390004
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary/10 p-4 rounded-xl mr-5 shrink-0">
                  <Phone className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-secondary mb-1">Call Us</h3>
                  <a href="tel:+919898713167" className="text-gray-600 hover:text-primary transition-colors block mb-1">
                    098987 13167
                  </a>
                  <p className="text-sm text-gray-400">Lines open during business hours</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary/10 p-4 rounded-xl mr-5 shrink-0">
                  <Clock className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-secondary mb-1">Business Hours</h3>
                  <p className="text-gray-600">Mon - Sat: 9:00 AM - 8:00 PM</p>
                  <p className="text-gray-600">Sunday: Closed</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary/10 p-4 rounded-xl mr-5 shrink-0">
                  <Mail className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-secondary mb-1">Email Us</h3>
                  <a href="mailto:info@shreejitiles.com" className="text-gray-600 hover:text-primary transition-colors block">
                    info@shreejitiles.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="h-full min-h-[500px] w-full bg-gray-200 rounded-2xl overflow-hidden shadow-sm relative border border-gray-100">
            <iframe 
              src="https://www.google.com/maps?q=Vadodara%20Gujarat&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
