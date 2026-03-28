"use client";

import { useState, FormEvent, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle } from 'lucide-react';

function QuoteForm() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get('product') || '';

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    requirement: productParam,
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error('Failed to submit quote request');
      }

      setSuccess(true);
      setFormData({ name: '', phone: '', email: '', requirement: '', message: '' });
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Get a <span className="text-primary">Quote</span></h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto">
            Fill out the form below and our team will get back to you with a custom estimate within 24 hours.
          </p>
        </div>

        {success ? (
          <div className="bg-green-50/50 border border-green-200 rounded-2xl p-12 text-center animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-green-600 w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold text-secondary mb-4">Request Sent Successfully!</h2>
            <p className="text-gray-600 text-lg mb-8">
              Thank you for reaching out to Shreeji Tiles. We will contact you shortly regarding your requirements.
            </p>
            <button 
              onClick={() => setSuccess(false)}
              className="bg-primary text-white px-8 py-3 rounded-md font-semibold hover:bg-highlight transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <div className="bg-gray-50 p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-md mb-8 text-sm font-medium border border-red-100">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-secondary mb-2">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-secondary mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-secondary mb-2">Email Address (Optional)</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="johndoe@example.com"
                />
              </div>

              <div>
                <label htmlFor="requirement" className="block text-sm font-semibold text-secondary mb-2">Product Requirement *</label>
                <input
                  type="text"
                  id="requirement"
                  name="requirement"
                  required
                  value={formData.requirement}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="e.g. 500 sq ft Floor Tiles, Bathware, etc."
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-secondary mb-2">Additional Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                  placeholder="Tell us more about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-primary text-white px-6 py-4 rounded-md font-bold text-lg transition-all shadow-md hover:shadow-xl ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-highlight'}`}
              >
                {loading ? 'Submitting...' : 'Request Quote'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Quote() {
  return (
    <Suspense fallback={<div className="py-20 flex items-center justify-center">Loading...</div>}>
      <QuoteForm />
    </Suspense>
  );
}

