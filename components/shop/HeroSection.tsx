'use client'
import Link from 'next/link'
import { ArrowRight, Leaf, Shield, Star } from 'lucide-react'
import { useEffect, useState } from 'react'

const HERO_SLIDES = [
  {
    tag: '🍊 Fresh Persimmon Season',
    title: 'From Our Orchard',
    highlight: 'To Your Table',
    subtitle: 'Premium organically grown fruits and rare exotic plants. Chemical-free. Naturally nurtured. Freshly harvested.',
    cta: 'Shop Persimmon',
    href: '/shop?category=persimmon',
    bg: 'from-forest-950 via-forest-900 to-forest-800',
    accent: '#8dc982',
  },
  {
    tag: '🌱 Rare Exotic Saplings',
    title: 'Grow Your Own',
    highlight: 'Organic Garden',
    subtitle: 'Handpicked saplings of avocado, dragon fruit, rambutan, and 50+ exotic varieties for home gardens.',
    cta: 'Explore Saplings',
    href: '/shop?category=saplings',
    bg: 'from-earth-950 via-forest-950 to-forest-900',
    accent: '#f4d5a8',
  },
  {
    tag: '✨ 100% Chemical Free',
    title: 'Nature\'s Pure',
    highlight: 'Goodness',
    subtitle: 'Certified organic farming methods passed down through generations. Every fruit tells a story of the soil.',
    cta: 'Our Story',
    href: '/about',
    bg: 'from-forest-900 via-forest-950 to-earth-950',
    accent: '#5DCAA5',
  },
]

export default function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [transitioning, setTransitioning] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setTransitioning(true)
      setTimeout(() => {
        setCurrent(c => (c + 1) % HERO_SLIDES.length)
        setTransitioning(false)
      }, 400)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const slide = HERO_SLIDES[current]

  return (
    <section className={`relative min-h-screen flex items-center bg-gradient-to-br ${slide.bg} overflow-hidden transition-all duration-1000`}>
      {/* Decorative elements */}
      <div className="absolute inset-0">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Large blurred circle */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10"
          style={{ background: slide.accent, filter: 'blur(80px)' }}
        />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-10"
          style={{ background: slide.accent, filter: 'blur(80px)' }}
        />
        {/* Leaf decorations */}
        <div className="absolute top-20 right-20 text-white/5 text-[200px] font-display select-none hidden xl:block">
          🌿
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 pt-40">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className={`transition-all duration-500 ${transitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            {/* Tag */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20">
              <span>{slide.tag}</span>
            </div>

            {/* Title */}
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-2 text-white">
              {slide.title}
            </h1>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
              style={{ color: slide.accent }}
            >
              {slide.highlight}
            </h1>

            {/* Subtitle */}
            <p className="text-forest-200 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
              {slide.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Link
                href={slide.href}
                className="flex items-center gap-2 text-forest-900 font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95 shadow-xl"
                style={{ background: slide.accent }}
              >
                {slide.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/shop"
                className="flex items-center gap-2 text-white font-semibold px-8 py-4 rounded-full border-2 border-white/30 hover:bg-white/10 transition-all"
              >
                Browse All
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6">
              {[
                { icon: Leaf, text: '100% Organic' },
                { icon: Shield, text: 'Certified Farm' },
                { icon: Star, text: '4.9★ Rating' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-forest-300 text-sm">
                  <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5 text-forest-300" />
                  </div>
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Visual side */}
          <div className={`hidden lg:flex items-center justify-center transition-all duration-500 ${transitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
            <div className="relative">
              {/* Main image container */}
              <div className="w-80 h-80 xl:w-96 xl:h-96 rounded-full border-4 border-white/10 overflow-hidden relative">
                <div
                  className="absolute inset-0 flex items-center justify-center text-9xl"
                  style={{ background: `radial-gradient(circle, ${slide.accent}22, transparent)` }}
                >
                  {current === 0 ? '🍊' : current === 1 ? '🌱' : '🍃'}
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -top-4 -left-8 bg-white/15 backdrop-blur-md rounded-2xl p-3 border border-white/20 animate-float">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🌿</span>
                  <div>
                    <p className="text-white text-xs font-medium">Chemical Free</p>
                    <p className="text-forest-300 text-xs">Since 2010</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-8 bg-white/15 backdrop-blur-md rounded-2xl p-3 border border-white/20" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📦</span>
                  <div>
                    <p className="text-white text-xs font-medium">Pan India Delivery</p>
                    <p className="text-forest-300 text-xs">2-5 days</p>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 -right-16 bg-white/15 backdrop-blur-md rounded-2xl p-3 border border-white/20">
                <div className="text-center">
                  <p className="text-white font-bold text-lg">500+</p>
                  <p className="text-forest-300 text-xs">Happy Customers</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="flex items-center gap-3 mt-16">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-white' : 'w-3 bg-white/30'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80L60 74.7C120 69.3 240 58.7 360 53.3C480 48 600 48 720 53.3C840 58.7 960 69.3 1080 69.3C1200 69.3 1320 58.7 1380 53.3L1440 48V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0V80Z"
            fill="rgb(253 249 236)"
          />
        </svg>
      </div>
    </section>
  )
}
