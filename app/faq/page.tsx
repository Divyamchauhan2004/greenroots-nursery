'use client'
import { useState } from 'react'
import { ChevronDown, Leaf } from 'lucide-react'

const FAQ_DATA = [
  {
    category: 'About Our Products',
    questions: [
      { q: 'Are your products truly 100% organic?', a: 'Yes! Every product we sell is grown on our certified organic farm without any synthetic pesticides, herbicides, or fertilizers. We hold NPOP (National Programme for Organic Production) certification and are audited annually by a third-party certifying body.' },
      { q: 'What varieties of persimmon do you grow?', a: 'We grow Fuyu (non-astringent, can eat firm), Hachiya (astringent, best eaten soft or for baking), Jiro, and several other heirloom varieties. Each has a unique flavor profile and season.' },
      { q: 'Do you use artificial ripening agents?', a: 'Absolutely not. We never use calcium carbide, ethylene gas, or any other artificial ripening agent. All our fruits ripen naturally on the tree or vine under sunlight.' },
      { q: 'What is the shelf life of your fruits?', a: 'Fresh fruits typically last 3–7 days at room temperature and 1–2 weeks when refrigerated. Saplings should be potted within 2–3 days of delivery for best results. We pack everything to maximize freshness during transit.' },
    ],
  },
  {
    category: 'Ordering & Payment',
    questions: [
      { q: 'What payment methods do you accept?', a: 'We accept all major payment methods through Razorpay — UPI (Google Pay, PhonePe, Paytm), credit/debit cards, net banking, and popular wallets. We also offer Cash on Delivery (COD) for most pin codes.' },
      { q: 'Is there a minimum order value?', a: 'There is no minimum order value. However, orders above ₹999 get free shipping. For orders below ₹999, a shipping charge of ₹80 applies.' },
      { q: 'Can I cancel or modify my order?', a: 'Orders can be cancelled or modified within 2 hours of placing them. After that, we begin packing and shipping. Please call or WhatsApp us immediately at +91 98765 43210 if you need to change anything.' },
      { q: 'Do you offer bulk/wholesale orders?', a: 'Yes! We welcome bulk orders for restaurants, juice bars, retailers, and events. Please contact us at hello@greenrootsnursery.in with your requirements for special pricing.' },
    ],
  },
  {
    category: 'Shipping & Delivery',
    questions: [
      { q: 'Where do you deliver?', a: 'We deliver across India via reputed courier partners. Delivery typically takes 2–5 business days depending on your location. We use insulated packaging for fragile fruits to ensure they arrive fresh.' },
      { q: 'How do you pack fruits for shipping?', a: 'We use eco-friendly, food-grade packaging with newspaper/bubble wrap cushioning. Each fruit is individually wrapped to prevent bruising. We also include ice packs for temperature-sensitive items during summer.' },
      { q: 'What if my order arrives damaged?', a: 'If any item arrives damaged or spoiled, please photograph it immediately and WhatsApp us within 24 hours of delivery. We will replace or refund the affected items without any questions asked.' },
      { q: 'Can I track my order?', a: 'Yes! You will receive a tracking link via SMS/WhatsApp once your order is shipped. You can also track your order on our website under "My Account → Orders".' },
    ],
  },
  {
    category: 'Saplings & Plants',
    questions: [
      { q: 'What is the age/size of saplings you sell?', a: 'We sell saplings that are 6–12 months old, typically 30–60 cm tall depending on the variety. These are healthy, well-rooted plants ready for potting or ground planting.' },
      { q: 'Will the sapling bear fruit?', a: 'Yes, but patience is required! Most fruit saplings take 2–5 years to bear fruit, depending on the variety. Grafted saplings (which we prefer) tend to fruit faster than seed-grown ones.' },
      { q: 'Do you provide care instructions?', a: 'Absolutely. Every sapling comes with a printed care card, and we also email/WhatsApp detailed growing instructions for your specific variety and climate zone.' },
    ],
  },
]

export default function FAQPage() {
  const [openItem, setOpenItem] = useState<string | null>(null)

  const toggle = (id: string) => setOpenItem(prev => prev === id ? null : id)

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-forest-950 pt-24">
      <section className="bg-forest-800 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="font-display text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
          <p className="text-forest-300 text-lg">Everything you need to know about our farm and products</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {FAQ_DATA.map(section => (
          <div key={section.category} className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-4 h-4 text-forest-600" />
              <h2 className="font-display text-xl font-semibold text-forest-800 dark:text-forest-100">{section.category}</h2>
            </div>
            <div className="space-y-3">
              {section.questions.map((faq, i) => {
                const id = `${section.category}-${i}`
                const isOpen = openItem === id
                return (
                  <div key={id} className="card overflow-hidden">
                    <button
                      onClick={() => toggle(id)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-sage-50 dark:hover:bg-forest-800 transition-colors"
                    >
                      <span className="font-medium text-forest-800 dark:text-forest-100 pr-4">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-sage-400 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 border-t border-sage-50 dark:border-forest-800">
                        <p className="text-sage-600 dark:text-sage-400 leading-relaxed pt-4 text-sm">{faq.a}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        <div className="bg-forest-800 rounded-2xl p-8 text-center">
          <h3 className="font-display text-xl font-semibold text-white mb-2">Still have questions?</h3>
          <p className="text-forest-300 mb-6 text-sm">Our team is happy to help! Reach out via WhatsApp for the fastest response.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-6 py-3 rounded-full font-medium hover:bg-green-600 transition-colors inline-flex items-center justify-center gap-2">
              💬 Chat on WhatsApp
            </a>
            <a href="mailto:hello@greenrootsnursery.in" className="border-2 border-forest-600 text-forest-200 px-6 py-3 rounded-full font-medium hover:bg-forest-700 transition-colors inline-flex items-center justify-center gap-2">
              ✉️ Send Email
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
