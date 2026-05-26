'use client'
import { useState } from 'react'
import { Upload, Plus, X, Save, ArrowLeft, Leaf } from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function AddProductPage() {
  const [images, setImages] = useState<string[]>([])
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name: '', slug: '', description: '', price: '', compare_price: '',
    category: '', weight: '', stock: '', growing_location: '',
    nutritional_info: '', care_instructions: '',
    in_stock: true, is_organic: true, is_featured: false, is_seasonal: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm(f => ({
      ...f,
      [name]: value,
      ...(name === 'name' && !form.slug
        ? { slug: value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') }
        : {}),
    }))
  }

  const toggleField = (key: string) => {
    setForm(f => ({ ...f, [key]: !f[key as keyof typeof f] }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return
    Array.from(files).forEach(file => {
      const reader = new FileReader()
      reader.onload = () => setImages(prev => [...prev, reader.result as string])
      reader.readAsDataURL(file)
    })
  }

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags(t => [...t, tagInput.trim()])
      setTagInput('')
    }
  }

  const handleSave = async () => {
    if (!form.name || !form.price || !form.category) {
      toast.error('Please fill in name, price, and category')
      return
    }
    setSaving(true)
    await new Promise(r => setTimeout(r, 1200))
    setSaving(false)
    toast.success('Product saved successfully! 🌿')
  }

  return (
    <div className="min-h-screen bg-sage-50 dark:bg-forest-950">
      <header className="bg-white dark:bg-forest-900 border-b border-sage-100 dark:border-forest-800 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin" className="p-2 rounded-xl hover:bg-sage-100 dark:hover:bg-forest-800 transition-colors">
            <ArrowLeft className="w-5 h-5 text-sage-500" />
          </Link>
          <div>
            <h1 className="font-display text-xl font-semibold text-forest-800 dark:text-forest-100">Add New Product</h1>
            <p className="text-sm text-sage-500">Fill in the details below to add a product to your shop</p>
          </div>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-primary disabled:opacity-60">
          {saving
            ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</>
            : <><Save className="w-4 h-4" />Save Product</>
          }
        </button>
      </header>

      <div className="max-w-4xl mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left col */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-forest-900 rounded-2xl p-6 border border-sage-100 dark:border-forest-800">
              <h2 className="font-semibold text-forest-800 dark:text-forest-100 mb-5">Basic Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Product Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Fuyu Persimmon" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">URL Slug <span className="text-xs text-sage-400">(auto-filled)</span></label>
                  <input name="slug" value={form.slug} onChange={handleChange} placeholder="fuyu-persimmon" className="input-field font-mono text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Description</label>
                  <textarea name="description" value={form.description} onChange={handleChange} rows={4} placeholder="Describe your product, its taste, benefits, how it's grown..." className="input-field resize-none" />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-forest-900 rounded-2xl p-6 border border-sage-100 dark:border-forest-800">
              <h2 className="font-semibold text-forest-800 dark:text-forest-100 mb-5">Pricing & Stock</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Selling Price (₹) *</label>
                  <input name="price" value={form.price} onChange={handleChange} type="number" placeholder="299" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Compare Price (₹) <span className="text-xs text-sage-400">for discount</span></label>
                  <input name="compare_price" value={form.compare_price} onChange={handleChange} type="number" placeholder="399" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Stock Quantity</label>
                  <input name="stock" value={form.stock} onChange={handleChange} type="number" placeholder="50" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Weight / Unit</label>
                  <input name="weight" value={form.weight} onChange={handleChange} placeholder="1 kg / 1 sapling / 500g" className="input-field" />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-forest-900 rounded-2xl p-6 border border-sage-100 dark:border-forest-800">
              <h2 className="font-semibold text-forest-800 dark:text-forest-100 mb-5">Product Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Growing Location</label>
                  <input name="growing_location" value={form.growing_location} onChange={handleChange} placeholder="e.g. Himachal Pradesh, Kerala, Maharashtra" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Nutritional Info</label>
                  <textarea name="nutritional_info" value={form.nutritional_info} onChange={handleChange} rows={2} placeholder="Rich in Vitamin A, C, fiber..." className="input-field resize-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Care Instructions (for saplings)</label>
                  <textarea name="care_instructions" value={form.care_instructions} onChange={handleChange} rows={2} placeholder="Full sun, well-drained soil, water 2x week..." className="input-field resize-none" />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-forest-900 rounded-2xl p-6 border border-sage-100 dark:border-forest-800">
              <h2 className="font-semibold text-forest-800 dark:text-forest-100 mb-5">Tags</h2>
              <div className="flex gap-2 mb-3">
                <input value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTag()} placeholder="Add a tag and press Enter" className="input-field flex-1" />
                <button onClick={addTag} className="btn-primary py-2 px-4"><Plus className="w-4 h-4" /></button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1.5 bg-forest-100 dark:bg-forest-800 text-forest-700 dark:text-forest-200 text-sm px-3 py-1.5 rounded-full">
                    {tag}
                    <button onClick={() => setTags(t => t.filter(x => x !== tag))}><X className="w-3 h-3 hover:text-red-500 transition-colors" /></button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right col */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-forest-900 rounded-2xl p-6 border border-sage-100 dark:border-forest-800">
              <h2 className="font-semibold text-forest-800 dark:text-forest-100 mb-5">Category & Status</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Category *</label>
                  <select name="category" value={form.category} onChange={handleChange} className="input-field">
                    <option value="">Select category...</option>
                    <option value="persimmon">Persimmon</option>
                    <option value="exotic">Exotic Fruits</option>
                    <option value="seasonal">Seasonal Fruits</option>
                    <option value="saplings">Saplings</option>
                    <option value="produce">Natural Produce</option>
                    <option value="gifts">Gift Sets</option>
                  </select>
                </div>
                {[
                  { key: 'in_stock', label: 'In Stock', desc: 'Product available to buy' },
                  { key: 'is_organic', label: 'Organic Certified', desc: 'Show organic badge' },
                  { key: 'is_featured', label: 'Featured Product', desc: 'Show on homepage' },
                  { key: 'is_seasonal', label: 'Seasonal Item', desc: 'Show seasonal badge' },
                ].map(toggle => (
                  <div key={toggle.key} className="flex items-center justify-between py-2 border-t border-sage-50 dark:border-forest-800">
                    <div>
                      <p className="text-sm font-medium text-forest-700 dark:text-forest-200">{toggle.label}</p>
                      <p className="text-xs text-sage-400">{toggle.desc}</p>
                    </div>
                    <div onClick={() => toggleField(toggle.key)} className={`w-10 h-6 rounded-full cursor-pointer transition-colors relative ${form[toggle.key as keyof typeof form] ? 'bg-forest-600' : 'bg-sage-200 dark:bg-forest-700'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${form[toggle.key as keyof typeof form] ? 'translate-x-5' : 'translate-x-1'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-forest-900 rounded-2xl p-6 border border-sage-100 dark:border-forest-800">
              <h2 className="font-semibold text-forest-800 dark:text-forest-100 mb-5">Product Images</h2>
              <label className="flex flex-col items-center gap-3 p-6 border-2 border-dashed border-sage-200 dark:border-forest-700 rounded-xl cursor-pointer hover:border-forest-400 hover:bg-forest-50 dark:hover:bg-forest-800 transition-all">
                <Upload className="w-8 h-8 text-sage-400" />
                <div className="text-center">
                  <p className="text-sm font-medium text-forest-700 dark:text-forest-200">Click to upload photos</p>
                  <p className="text-xs text-sage-400 mt-1">PNG, JPG up to 10MB each</p>
                </div>
                <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
              {images.length > 0 && (
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {images.map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                      <img src={img} alt={`Product ${i + 1}`} className="w-full h-full object-cover" />
                      <button onClick={() => setImages(p => p.filter((_, idx) => idx !== i))} className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center">
                        <X className="w-3 h-3" />
                      </button>
                      {i === 0 && <span className="absolute bottom-1 left-1 text-xs bg-forest-600 text-white px-1.5 py-0.5 rounded">Main</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button onClick={handleSave} disabled={saving} className="btn-primary w-full justify-center disabled:opacity-60">
              {saving
                ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</>
                : <><Leaf className="w-4 h-4" />Save Product</>
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
