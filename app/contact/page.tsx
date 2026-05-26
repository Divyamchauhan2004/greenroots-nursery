'use client'
import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1200))
    setSending(false)
    toast.success('Message sent! We\'ll reply within 24 hours 🌿')
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-forest-950 pt-24">
      <section className="bg-forest-800 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-display text-4xl font-bold text-white mb-2">Get in Touch</h1>
          <p className="text-forest-300 text-lg">We love hearing from our farming community. Reach out anytime!</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="font-semibold text-forest-800 dark:text-forest-100 mb-5">Contact Information</h2>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
                  { icon: MessageCircle, label: 'WhatsApp', value: '+91 98765 43210', href: 'https://wa.me/919876543210' },
                  { icon: Mail, label: 'Email', value: 'hello@greenrootsnursery.in', href: 'mailto:hello@greenrootsnursery.in' },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a key={label} href={href} className="flex items-start gap-3 hover:text-forest-600 dark:hover:text-forest-300 transition-colors group">
                    <div className="w-10 h-10 bg-forest-100 dark:bg-forest-800 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-forest-200 dark:group-hover:bg-forest-700 transition-colors">
                      <Icon className="w-4 h-4 text-forest-600 dark:text-forest-400" />
                    </div>
                    <div>
                      <p className="text-xs text-sage-400 mb-0.5">{label}</p>
                      <p className="text-sm font-medium text-forest-800 dark:text-forest-100">{value}</p>
                    </div>
                  </a>
                ))}
                <div className="flex items-start gap-3 pt-2 border-t border-sage-100 dark:border-forest-800">
                  <div className="w-10 h-10 bg-forest-100 dark:bg-forest-800 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-forest-600 dark:text-forest-400" />
                  </div>
                  <div>
                    <p className="text-xs text-sage-400 mb-0.5">Address</p>
                    <p className="text-sm font-medium text-forest-800 dark:text-forest-100">GreenRoots Farm, Village Road,<br />District, State – 123456</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h2 className="font-semibold text-forest-800 dark:text-forest-100 mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-forest-600" /> Business Hours
              </h2>
              <div className="space-y-2">
                {[
                  { day: 'Monday – Friday', time: '9:00 AM – 6:00 PM' },
                  { day: 'Saturday', time: '9:00 AM – 5:00 PM' },
                  { day: 'Sunday', time: '10:00 AM – 2:00 PM' },
                ].map(({ day, time }) => (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="text-sage-600 dark:text-sage-400">{day}</span>
                    <span className="font-medium text-forest-800 dark:text-forest-100">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="card p-8">
              <h2 className="font-display text-2xl font-semibold text-forest-800 dark:text-forest-100 mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Your Name *</label>
                    <input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="Full name" required className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Phone Number</label>
                    <input value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} placeholder="Mobile number" className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Email Address *</label>
                  <input type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} placeholder="your@email.com" required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Subject</label>
                  <select value={form.subject} onChange={e => setForm(f => ({...f, subject: e.target.value}))} className="input-field">
                    <option value="">What is this about?</option>
                    <option>Order Inquiry</option>
                    <option>Product Question</option>
                    <option>Bulk Order / Wholesale</option>
                    <option>Sapling Advice</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Message *</label>
                  <textarea value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} rows={5} placeholder="Tell us how we can help you..." required className="input-field resize-none" />
                </div>
                <button type="submit" disabled={sending} className="btn-primary w-full justify-center disabled:opacity-70">
                  {sending
                    ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</>
                    : <><Send className="w-4 h-4" />Send Message</>
                  }
                </button>
              </form>
            </div>

            {/* Map */}
            <div className="mt-6 card overflow-hidden">
              <div className="aspect-[16/7] bg-sage-100 dark:bg-forest-800 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-forest-400 mx-auto mb-2" />
                  <p className="text-sage-500 dark:text-sage-400 text-sm">
                    Google Maps — replace src with your embed URL from<br />
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-forest-600 underline">maps.google.com → Share → Embed</a>
                  </p>
                </div>
                {/* Uncomment and replace with your real embed URL:
                <iframe
                  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
                  width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy"
                />
                */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
