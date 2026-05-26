import ProductCard from './ProductCard'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Product } from '@/lib/supabase'

// Mock data - replace with Supabase fetch in production
const FEATURED_PRODUCTS: Product[] = [
  {
    id: '1', name: 'Fuyu Persimmon', slug: 'fuyu-persimmon',
    description: 'The sweetest non-astringent persimmon variety. Can be eaten while still firm.',
    price: 299, compare_price: 399,
    images: ['https://images.unsplash.com/photo-1601051107685-96d8f5db5a51?w=400&h=400&fit=crop'],
    category: 'Persimmon', stock: 50, in_stock: true, is_organic: true, is_featured: true,
    is_seasonal: true, weight: '1 kg', growing_location: 'Himachal Pradesh',
    nutritional_info: 'Rich in Vitamin A, C, and fiber', care_instructions: '',
    tags: ['sweet', 'non-astringent'], created_at: '', updated_at: '',
  },
  {
    id: '2', name: 'Dragon Fruit Sapling', slug: 'dragon-fruit-sapling',
    description: 'Ready-to-plant dragon fruit sapling, 6-months old, grafted variety.',
    price: 449, compare_price: undefined,
    images: ['https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=400&fit=crop'],
    category: 'Saplings', stock: 30, in_stock: true, is_organic: true, is_featured: true,
    is_seasonal: false, weight: '1 sapling', growing_location: 'Maharashtra',
    nutritional_info: '', care_instructions: 'Full sun, well-drained soil',
    tags: ['exotic', 'sapling'], created_at: '', updated_at: '',
  },
  {
    id: '3', name: 'Hachiya Persimmon', slug: 'hachiya-persimmon',
    description: 'Classic astringent persimmon, perfect for baking and making persimmon pulp.',
    price: 249, compare_price: 320,
    images: ['https://images.unsplash.com/photo-1506484381205-f7945653044d?w=400&h=400&fit=crop'],
    category: 'Persimmon', stock: 0, in_stock: false, is_organic: true, is_featured: true,
    is_seasonal: true, weight: '1 kg', growing_location: 'Uttarakhand',
    nutritional_info: 'High in antioxidants and tannins', care_instructions: '',
    tags: ['astringent', 'baking'], created_at: '', updated_at: '',
  },
  {
    id: '4', name: 'Avocado Sapling', slug: 'avocado-sapling',
    description: 'Hass variety avocado sapling, 8 months old. Ready to bear fruit in 2-3 years.',
    price: 699, compare_price: undefined,
    images: ['https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop'],
    category: 'Saplings', stock: 15, in_stock: true, is_organic: true, is_featured: true,
    is_seasonal: false, weight: '1 sapling', growing_location: 'Tamil Nadu',
    nutritional_info: 'Healthy fats, Vitamin K, folate', care_instructions: 'Moderate watering',
    tags: ['exotic', 'hass', 'sapling'], created_at: '', updated_at: '',
  },
  {
    id: '5', name: 'Organic Wild Honey', slug: 'organic-wild-honey',
    description: 'Raw, unprocessed wild forest honey collected from natural bee hives.',
    price: 599, compare_price: 750,
    images: ['https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop'],
    category: 'Natural Produce', stock: 100, in_stock: true, is_organic: true, is_featured: true,
    is_seasonal: false, weight: '500g', growing_location: 'Western Ghats',
    nutritional_info: 'Antibacterial, antioxidant-rich', care_instructions: '',
    tags: ['honey', 'raw', 'forest'], created_at: '', updated_at: '',
  },
  {
    id: '6', name: 'Rambutan Fresh', slug: 'rambutan-fresh',
    description: 'Freshly harvested rambutan from our southern orchards. Sweet, juicy, and exotic.',
    price: 399, compare_price: undefined,
    images: ['https://images.unsplash.com/photo-1559181567-c3190bfbf738?w=400&h=400&fit=crop'],
    category: 'Exotic Fruits', stock: 20, in_stock: true, is_organic: true, is_featured: true,
    is_seasonal: true, weight: '500g', growing_location: 'Kerala',
    nutritional_info: 'Vitamin C, copper, manganese', care_instructions: '',
    tags: ['exotic', 'tropical', 'fresh'], created_at: '', updated_at: '',
  },
  {
    id: '7', name: 'Star Fruit (Carambola)', slug: 'star-fruit',
    description: 'Golden-yellow star fruits, perfect balance of sweet and tart flavours.',
    price: 199, compare_price: undefined,
    images: ['https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&h=400&fit=crop'],
    category: 'Exotic Fruits', stock: 60, in_stock: true, is_organic: true, is_featured: true,
    is_seasonal: false, weight: '500g', growing_location: 'Andhra Pradesh',
    nutritional_info: 'Vitamin C, fiber, low calorie', care_instructions: '',
    tags: ['star fruit', 'carambola', 'exotic'], created_at: '', updated_at: '',
  },
  {
    id: '8', name: 'Jackfruit (Whole)', slug: 'jackfruit-whole',
    description: 'Organic whole jackfruit from our certified orchards. Perfect size for families.',
    price: 349, compare_price: 450,
    images: ['https://images.unsplash.com/photo-1605027990121-cbae9e0642df?w=400&h=400&fit=crop'],
    category: 'Seasonal', stock: 25, in_stock: true, is_organic: true, is_featured: true,
    is_seasonal: true, weight: '3–5 kg', growing_location: 'Karnataka',
    nutritional_info: 'High in fiber, potassium, magnesium', care_instructions: '',
    tags: ['jackfruit', 'tropical', 'seasonal'], created_at: '', updated_at: '',
  },
]

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-white dark:bg-forest-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="badge-organic mb-3 inline-flex">🌟 Handpicked for You</span>
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle mt-1">Our most loved organic fruits, saplings, and natural produce</p>
          </div>
          <Link href="/shop" className="hidden md:flex items-center gap-2 text-forest-600 dark:text-forest-400 font-medium hover:text-forest-700 transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {FEATURED_PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10 md:hidden">
          <Link href="/shop" className="btn-primary">
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
