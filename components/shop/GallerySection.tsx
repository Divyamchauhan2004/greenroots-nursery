'use client'
import { Instagram } from 'lucide-react'

const GALLERY = [
  { src: 'https://images.unsplash.com/photo-1592502712628-55f42f1a3ffe?w=400&h=400&fit=crop', alt: 'Persimmon on tree' },
  { src: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=400&fit=crop', alt: 'Dragon fruit' },
  { src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', alt: 'Farm view' },
  { src: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop', alt: 'Avocados' },
  { src: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop', alt: 'Organic fruits basket' },
  { src: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop', alt: 'Honey harvest' },
  { src: 'https://images.unsplash.com/photo-1506484381205-f7945653044d?w=400&h=400&fit=crop', alt: 'Ripe fruits' },
  { src: 'https://images.unsplash.com/photo-1605027990121-cbae9e0642df?w=400&h=400&fit=crop', alt: 'Jackfruit' },
]

export default function GallerySection() {
  return (
    <section className="py-20 bg-cream-50 dark:bg-forest-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="badge-organic mb-4 inline-flex"><Instagram className="w-3 h-3" /> @GreenRootsNursery</span>
          <h2 className="section-title">Life on the Farm</h2>
          <p className="section-subtitle mx-auto mt-2">Follow our journey from seed to table on Instagram</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {GALLERY.map((img, i) => (
            <a
              key={i}
              href="https://instagram.com/greenrootsnursery"
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square overflow-hidden rounded-2xl group"
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-forest-900/0 group-hover:bg-forest-900/40 transition-all flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </a>
          ))}
        </div>
        <div className="text-center mt-8">
          <a
            href="https://instagram.com/greenrootsnursery"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
          >
            <Instagram className="w-4 h-4" /> Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
