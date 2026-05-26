'use client'
import Link from 'next/link'
import { Leaf, Instagram, Facebook, Youtube, Twitter, Mail, Phone, MapPin, Heart } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      toast.success('🌿 Welcome to our garden community!')
      setEmail('')
    }
  }

  return (
    <footer className="bg-forest-950 text-forest-100">
      {/* Newsletter bar */}
      <div className="bg-forest-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white mb-1">
                Join Our Garden Community
              </h3>
              <p className="text-forest-300 text-sm">Get seasonal updates, farming tips, and exclusive offers</p>
            </div>
            <form onSubmit={handleNewsletter} className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 md:w-72 px-4 py-3 rounded-full bg-forest-700 border border-forest-600 text-white placeholder:text-forest-400 focus:outline-none focus:border-forest-400 text-sm"
              />
              <button type="submit" className="bg-earth-500 text-white px-6 py-3 rounded-full font-medium hover:bg-earth-400 transition-colors whitespace-nowrap text-sm">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-forest-600 rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-display font-bold text-xl text-white">GreenRoots</span>
                <span className="block text-xs text-forest-400 leading-none">Organic Nursery</span>
              </div>
            </Link>
            <p className="text-forest-400 text-sm leading-relaxed mb-6">
              Growing nature's finest fruits and plants with love, care, and zero chemicals since 2010.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Youtube, href: '#', label: 'YouTube' },
                { icon: Twitter, href: '#', label: 'Twitter' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 bg-forest-800 rounded-full flex items-center justify-center hover:bg-forest-600 transition-colors"
                >
                  <Icon className="w-4 h-4 text-forest-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Shop</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'All Products', href: '/shop' },
                { label: 'Persimmon', href: '/shop?category=persimmon' },
                { label: 'Exotic Fruits', href: '/shop?category=exotic' },
                { label: 'Seasonal Fruits', href: '/shop?category=seasonal' },
                { label: 'Saplings & Plants', href: '/shop?category=saplings' },
                { label: 'Natural Produce', href: '/shop?category=produce' },
                { label: 'Fruit Calendar', href: '/calendar' },
              ].map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-forest-400 hover:text-forest-200 text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Our Story', href: '/about' },
                { label: 'Organic Farming', href: '/about#farming' },
                { label: 'Blog & Tips', href: '/blog' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Contact Us', href: '/contact' },
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms & Conditions', href: '/terms' },
                { label: 'Refund Policy', href: '/refund' },
              ].map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-forest-400 hover:text-forest-200 text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-forest-500 mt-0.5 flex-shrink-0" />
                <span className="text-forest-400 text-sm">
                  GreenRoots Farm, Village Road,<br />
                  District, State – 123456
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-forest-500 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-forest-400 hover:text-forest-200 text-sm transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-forest-500 flex-shrink-0" />
                <a href="mailto:hello@greenrootsnursery.in" className="text-forest-400 hover:text-forest-200 text-sm transition-colors">
                  hello@greenrootsnursery.in
                </a>
              </li>
            </ul>

            <div className="mt-6 p-4 bg-forest-900 rounded-xl">
              <p className="text-xs text-forest-400 mb-1">Business Hours</p>
              <p className="text-sm text-forest-200">Mon–Sat: 9am – 6pm</p>
              <p className="text-sm text-forest-200">Sunday: 10am – 2pm</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-forest-900 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-forest-500 text-sm">
            © {new Date().getFullYear()} GreenRoots Nursery. All rights reserved.
          </p>
          <p className="text-forest-500 text-sm flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> for organic farming
          </p>
          <div className="flex items-center gap-4">
            <img src="/images/razorpay-badge.png" alt="Razorpay" className="h-6 opacity-50" />
            <img src="/images/ssl-badge.png" alt="Secure" className="h-6 opacity-50" />
          </div>
        </div>
      </div>
    </footer>
  )
}
