'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ShoppingCart, Heart, Search, Menu, X, Leaf, Sun, Moon, User, ChevronDown } from 'lucide-react'
import { useStore } from '@/lib/store'

const NAV_LINKS = [
  { label: 'Shop', href: '/shop', children: [
    { label: 'All Products', href: '/shop' },
    { label: 'Persimmon', href: '/shop?category=persimmon' },
    { label: 'Exotic Fruits', href: '/shop?category=exotic' },
    { label: 'Seasonal Fruits', href: '/shop?category=seasonal' },
    { label: 'Saplings', href: '/shop?category=saplings' },
    { label: 'Natural Produce', href: '/shop?category=produce' },
  ]},
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const { cartCount, openCart, wishlist, theme, toggleTheme } = useStore()
  const count = cartCount()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-forest-950/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-forest-600 rounded-full flex items-center justify-center group-hover:bg-forest-700 transition-colors">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-display font-bold text-xl text-forest-900 dark:text-white">GreenRoots</span>
                <span className="block text-xs text-sage-500 dark:text-sage-400 leading-none -mt-0.5">Organic Nursery</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map(link => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 text-forest-800 dark:text-forest-100 hover:text-forest-600 dark:hover:text-forest-300 font-medium transition-colors text-sm"
                  >
                    {link.label}
                    {link.children && <ChevronDown className="w-3 h-3" />}
                  </Link>
                  {link.children && activeDropdown === link.label && (
                    <div className="absolute top-full left-0 pt-2 w-52">
                      <div className="bg-white dark:bg-forest-900 rounded-2xl shadow-xl border border-forest-100 dark:border-forest-800 overflow-hidden">
                        {link.children.map(child => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block px-4 py-2.5 text-sm text-forest-700 dark:text-forest-200 hover:bg-forest-50 dark:hover:bg-forest-800 transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-full hover:bg-forest-100 dark:hover:bg-forest-800 text-forest-700 dark:text-forest-200 transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-forest-100 dark:hover:bg-forest-800 text-forest-700 dark:text-forest-200 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="relative p-2 rounded-full hover:bg-forest-100 dark:hover:bg-forest-800 text-forest-700 dark:text-forest-200 transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-earth-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={openCart}
                className="relative p-2 rounded-full hover:bg-forest-100 dark:hover:bg-forest-800 text-forest-700 dark:text-forest-200 transition-colors"
                aria-label="Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {count > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-forest-600 text-white text-xs rounded-full flex items-center justify-center font-medium">
                    {count}
                  </span>
                )}
              </button>

              {/* Account */}
              <Link
                href="/account"
                className="hidden md:flex items-center gap-2 bg-forest-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-forest-700 transition-colors"
              >
                <User className="w-4 h-4" />
                Account
              </Link>

              {/* Mobile menu */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-full hover:bg-forest-100 dark:hover:bg-forest-800 text-forest-700 dark:text-forest-200 transition-colors"
                aria-label="Menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white dark:bg-forest-900 border-t border-forest-100 dark:border-forest-800">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map(link => (
                <div key={link.label}>
                  <Link
                    href={link.href}
                    className="block py-3 px-4 rounded-xl text-forest-800 dark:text-forest-100 font-medium hover:bg-forest-50 dark:hover:bg-forest-800 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="pl-4 mt-1 space-y-1">
                      {link.children.slice(1).map(child => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block py-2 px-4 rounded-lg text-sm text-sage-600 dark:text-sage-400 hover:bg-forest-50 dark:hover:bg-forest-800 transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/account"
                className="block py-3 px-4 rounded-xl text-forest-800 dark:text-forest-100 font-medium hover:bg-forest-50 dark:hover:bg-forest-800 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                My Account
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-center pt-24 px-4">
          <div className="bg-white dark:bg-forest-900 rounded-2xl shadow-2xl w-full max-w-2xl p-6">
            <div className="flex items-center gap-3">
              <Search className="w-5 h-5 text-sage-400" />
              <input
                type="text"
                placeholder="Search for fruits, plants, saplings..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="flex-1 text-lg bg-transparent border-none outline-none text-forest-900 dark:text-white placeholder:text-sage-400"
                autoFocus
                onKeyDown={e => {
                  if (e.key === 'Enter' && searchQuery) {
                    window.location.href = `/shop?search=${searchQuery}`
                    setSearchOpen(false)
                  }
                  if (e.key === 'Escape') setSearchOpen(false)
                }}
              />
              <button onClick={() => setSearchOpen(false)} className="p-2 rounded-full hover:bg-forest-100 dark:hover:bg-forest-800 transition-colors">
                <X className="w-5 h-5 text-sage-400" />
              </button>
            </div>
            <div className="mt-4 pt-4 border-t border-sage-100 dark:border-forest-800">
              <p className="text-sm text-sage-500 mb-2">Popular searches</p>
              <div className="flex flex-wrap gap-2">
                {['Persimmon', 'Mango Sapling', 'Dragon Fruit', 'Avocado', 'Guava', 'Jackfruit'].map(term => (
                  <button
                    key={term}
                    onClick={() => {
                      window.location.href = `/shop?search=${term}`
                      setSearchOpen(false)
                    }}
                    className="px-3 py-1.5 bg-forest-50 dark:bg-forest-800 text-forest-700 dark:text-forest-200 rounded-full text-sm hover:bg-forest-100 dark:hover:bg-forest-700 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
