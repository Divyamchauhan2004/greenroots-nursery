'use client'
import { useState, useEffect } from 'react'
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import ProductCard from '@/components/shop/ProductCard'
import type { Product } from '@/lib/supabase'

// Mock products data
const ALL_PRODUCTS: Product[] = [
  { id: '1', name: 'Fuyu Persimmon', slug: 'fuyu-persimmon', description: 'Sweet non-astringent persimmon', price: 299, compare_price: 399, images: ['https://images.unsplash.com/photo-1601051107685-96d8f5db5a51?w=400&h=400&fit=crop'], category: 'persimmon', stock: 50, in_stock: true, is_organic: true, is_featured: true, is_seasonal: true, weight: '1 kg', growing_location: 'Himachal Pradesh', nutritional_info: '', care_instructions: '', tags: [], created_at: '', updated_at: '' },
  { id: '2', name: 'Dragon Fruit Sapling', slug: 'dragon-fruit-sapling', description: 'Exotic dragon fruit sapling', price: 449, images: ['https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=400&fit=crop'], category: 'saplings', stock: 30, in_stock: true, is_organic: true, is_featured: true, is_seasonal: false, weight: '1 sapling', growing_location: 'Maharashtra', nutritional_info: '', care_instructions: '', tags: [], created_at: '', updated_at: '' },
  { id: '3', name: 'Hachiya Persimmon', slug: 'hachiya-persimmon', description: 'Classic astringent persimmon', price: 249, compare_price: 320, images: ['https://images.unsplash.com/photo-1506484381205-f7945653044d?w=400&h=400&fit=crop'], category: 'persimmon', stock: 0, in_stock: false, is_organic: true, is_featured: true, is_seasonal: true, weight: '1 kg', growing_location: 'Uttarakhand', nutritional_info: '', care_instructions: '', tags: [], created_at: '', updated_at: '' },
  { id: '4', name: 'Avocado Sapling', slug: 'avocado-sapling', description: 'Hass avocado sapling', price: 699, images: ['https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop'], category: 'saplings', stock: 15, in_stock: true, is_organic: true, is_featured: true, is_seasonal: false, weight: '1 sapling', growing_location: 'Tamil Nadu', nutritional_info: '', care_instructions: '', tags: [], created_at: '', updated_at: '' },
  { id: '5', name: 'Organic Wild Honey', slug: 'organic-wild-honey', description: 'Raw forest honey', price: 599, compare_price: 750, images: ['https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop'], category: 'produce', stock: 100, in_stock: true, is_organic: true, is_featured: true, is_seasonal: false, weight: '500g', growing_location: 'Western Ghats', nutritional_info: '', care_instructions: '', tags: [], created_at: '', updated_at: '' },
  { id: '6', name: 'Fresh Rambutan', slug: 'rambutan-fresh', description: 'Exotic sweet rambutan', price: 399, images: ['https://images.unsplash.com/photo-1559181567-c3190bfbf738?w=400&h=400&fit=crop'], category: 'exotic', stock: 20, in_stock: true, is_organic: true, is_featured: true, is_seasonal: true, weight: '500g', growing_location: 'Kerala', nutritional_info: '', care_instructions: '', tags: [], created_at: '', updated_at: '' },
  { id: '7', name: 'Star Fruit', slug: 'star-fruit', description: 'Golden carambola', price: 199, images: ['https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&h=400&fit=crop'], category: 'exotic', stock: 60, in_stock: true, is_organic: true, is_featured: true, is_seasonal: false, weight: '500g', growing_location: 'Andhra Pradesh', nutritional_info: '', care_instructions: '', tags: [], created_at: '', updated_at: '' },
  { id: '8', name: 'Jackfruit', slug: 'jackfruit-whole', description: 'Organic whole jackfruit', price: 349, compare_price: 450, images: ['https://images.unsplash.com/photo-1605027990121-cbae9e0642df?w=400&h=400&fit=crop'], category: 'seasonal', stock: 25, in_stock: true, is_organic: true, is_featured: true, is_seasonal: true, weight: '3–5 kg', growing_location: 'Karnataka', nutritional_info: '', care_instructions: '', tags: [], created_at: '', updated_at: '' },
]

const CATEGORIES = ['All', 'persimmon', 'exotic', 'seasonal', 'saplings', 'produce']
const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Newest', value: 'newest' },
]

export default function ShopPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const [inStock, setInStock] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const filtered = ALL_PRODUCTS
    .filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      const matchCat = category === 'All' || p.category === category
      const matchStock = !inStock || p.in_stock
      return matchSearch && matchCat && matchStock
    })
    .sort((a, b) => {
      if (sort === 'price_asc') return a.price - b.price
      if (sort === 'price_desc') return b.price - a.price
      return 0
    })

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-forest-950 pt-24">
      {/* Header */}
      <div className="bg-forest-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold text-white mb-2">Our Organic Shop</h1>
          <p className="text-forest-300">Chemical-free fruits, plants, and natural produce — straight from our farm</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search + Filter bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pl-10"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2">
                <X className="w-4 h-4 text-sage-400 hover:text-sage-600" />
              </button>
            )}
          </div>

          <div className="flex gap-3">
            <div className="relative">
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="input-field pr-10 appearance-none cursor-pointer"
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400 pointer-events-none" />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border font-medium text-sm transition-all ${
                showFilters
                  ? 'bg-forest-600 text-white border-forest-600'
                  : 'bg-white dark:bg-forest-900 border-sage-200 dark:border-forest-700 text-forest-700 dark:text-forest-200'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="card p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-forest-800 dark:text-forest-100 mb-3 text-sm">Category</h3>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        category === cat
                          ? 'bg-forest-600 text-white'
                          : 'bg-forest-50 dark:bg-forest-800 text-forest-700 dark:text-forest-200 hover:bg-forest-100 dark:hover:bg-forest-700'
                      }`}
                    >
                      {cat === 'All' ? 'All Products' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-medium text-forest-800 dark:text-forest-100 mb-3 text-sm">Availability</h3>
                <label className="flex items-center gap-3 cursor-pointer">
                  <div
                    onClick={() => setInStock(!inStock)}
                    className={`w-10 h-6 rounded-full transition-colors relative ${inStock ? 'bg-forest-600' : 'bg-sage-200 dark:bg-forest-700'}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${inStock ? 'translate-x-5' : 'translate-x-1'}`} />
                  </div>
                  <span className="text-sm text-forest-700 dark:text-forest-200">In Stock Only</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Category pills */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`flex-none px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                category === cat
                  ? 'bg-forest-600 text-white shadow-md'
                  : 'bg-white dark:bg-forest-900 text-forest-700 dark:text-forest-200 border border-sage-200 dark:border-forest-700 hover:border-forest-400'
              }`}
            >
              {cat === 'All' ? 'All Products' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Results */}
        <p className="text-sm text-sage-500 dark:text-sage-400 mb-6">{filtered.length} products found</p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🌿</div>
            <h3 className="font-display text-xl font-semibold text-forest-800 dark:text-forest-100 mb-2">No products found</h3>
            <p className="text-sage-500 dark:text-sage-400 mb-4">Try adjusting your search or filters</p>
            <button onClick={() => { setSearch(''); setCategory('All'); setInStock(false) }} className="btn-primary">
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
