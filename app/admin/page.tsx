'use client'
import { useState } from 'react'
import Link from 'next/link'
import {
  LayoutDashboard, Package, ShoppingBag, Users, Image, Settings,
  TrendingUp, Clock, CheckCircle, XCircle, Plus, Bell, LogOut,
  Leaf, BarChart3, FileText, ChevronRight
} from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingBag },
  { label: 'Customers', href: '/admin/customers', icon: Users },
  { label: 'Banners', href: '/admin/banners', icon: Image },
  { label: 'Blog Posts', href: '/admin/blog', icon: FileText },
  { label: 'Reports', href: '/admin/reports', icon: BarChart3 },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
]

const RECENT_ORDERS = [
  { id: 'ORD-001', customer: 'Priya Sharma', items: 'Fuyu Persimmon × 2', amount: 598, status: 'delivered', time: '2h ago' },
  { id: 'ORD-002', customer: 'Rajesh Nair', items: 'Avocado Sapling × 1', amount: 699, status: 'packed', time: '4h ago' },
  { id: 'ORD-003', customer: 'Meera Joshi', items: 'Wild Honey × 1', amount: 599, status: 'placed', time: '6h ago' },
  { id: 'ORD-004', customer: 'Arjun Mehta', items: 'Rambutan × 2, Star Fruit × 1', amount: 997, status: 'shipped', time: '1d ago' },
  { id: 'ORD-005', customer: 'Sunita Reddy', items: 'Seasonal Fruit Box', amount: 1299, status: 'confirmed', time: '1d ago' },
]

const STATUS_CONFIG = {
  placed: { label: 'Placed', color: 'bg-blue-100 text-blue-700', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'bg-yellow-100 text-yellow-700', icon: CheckCircle },
  packed: { label: 'Packed', color: 'bg-purple-100 text-purple-700', icon: Package },
  shipped: { label: 'Shipped', color: 'bg-orange-100 text-orange-700', icon: TrendingUp },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700', icon: XCircle },
}

export default function AdminDashboard() {
  const [activeNav, setActiveNav] = useState('/admin')

  return (
    <div className="flex h-screen bg-sage-50 dark:bg-forest-950">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        {/* Logo */}
        <div className="p-6 border-b border-forest-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-forest-500 rounded-xl flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-display font-bold text-white text-sm">GreenRoots</p>
              <p className="text-forest-400 text-xs">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon
            const isActive = activeNav === item.href
            return (
              <button
                key={item.href}
                onClick={() => setActiveNav(item.href)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-forest-600 text-white'
                    : 'text-forest-300 hover:bg-forest-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-forest-800 space-y-1">
          <Link href="/" target="_blank" className="flex items-center gap-3 px-4 py-2 rounded-xl text-forest-400 hover:text-white hover:bg-forest-800 transition-all text-sm">
            <Leaf className="w-4 h-4" />
            View Store
          </Link>
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-forest-400 hover:text-white hover:bg-forest-800 transition-all text-sm">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 ml-64 overflow-y-auto">
        {/* Top bar */}
        <header className="bg-white dark:bg-forest-900 border-b border-sage-100 dark:border-forest-800 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h1 className="font-display text-xl font-semibold text-forest-800 dark:text-forest-100">Dashboard</h1>
            <p className="text-sm text-sage-500 dark:text-sage-400">Welcome back! Here's what's happening.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-xl hover:bg-sage-100 dark:hover:bg-forest-800 transition-colors">
              <Bell className="w-5 h-5 text-sage-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <Link href="/admin/products/new" className="btn-primary text-sm py-2">
              <Plus className="w-4 h-4" /> Add Product
            </Link>
          </div>
        </header>

        <div className="p-8">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Orders', value: '127', change: '+12%', icon: ShoppingBag, color: 'bg-blue-500' },
              { label: 'Revenue (Month)', value: '₹84,320', change: '+8%', icon: TrendingUp, color: 'bg-forest-500' },
              { label: 'Active Products', value: '52', change: '+3', icon: Package, color: 'bg-purple-500' },
              { label: 'Total Customers', value: '234', change: '+18%', icon: Users, color: 'bg-earth-500' },
            ].map(stat => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="bg-white dark:bg-forest-900 rounded-2xl p-5 border border-sage-100 dark:border-forest-800 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-medium text-forest-600 dark:text-forest-400 bg-forest-50 dark:bg-forest-800 px-2 py-0.5 rounded-full">
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-forest-800 dark:text-forest-100">{stat.value}</p>
                  <p className="text-sm text-sage-500 dark:text-sage-400 mt-0.5">{stat.label}</p>
                </div>
              )
            })}
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-forest-900 rounded-2xl p-6 border border-sage-100 dark:border-forest-800 mb-6">
            <h2 className="font-semibold text-forest-800 dark:text-forest-100 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Add New Product', href: '/admin/products/new', icon: Package, color: 'bg-forest-50 dark:bg-forest-800 text-forest-700 dark:text-forest-200 hover:bg-forest-100' },
                { label: 'View All Orders', href: '/admin/orders', icon: ShoppingBag, color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 hover:bg-blue-100' },
                { label: 'Update Banner', href: '/admin/banners', icon: Image, color: 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 hover:bg-purple-100' },
                { label: 'Write Blog Post', href: '/admin/blog/new', icon: FileText, color: 'bg-earth-50 dark:bg-earth-900/20 text-earth-700 dark:text-earth-300 hover:bg-earth-100' },
              ].map(action => {
                const Icon = action.icon
                return (
                  <Link
                    key={action.label}
                    href={action.href}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl ${action.color} transition-colors text-center`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="text-xs font-medium">{action.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white dark:bg-forest-900 rounded-2xl border border-sage-100 dark:border-forest-800">
            <div className="p-6 border-b border-sage-100 dark:border-forest-800 flex items-center justify-between">
              <h2 className="font-semibold text-forest-800 dark:text-forest-100">Recent Orders</h2>
              <Link href="/admin/orders" className="text-sm text-forest-600 dark:text-forest-400 hover:text-forest-700 flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b border-sage-50 dark:border-forest-800">
                    <th className="px-6 py-3 text-xs font-medium text-sage-500 dark:text-sage-400 uppercase tracking-wide">Order</th>
                    <th className="px-6 py-3 text-xs font-medium text-sage-500 dark:text-sage-400 uppercase tracking-wide">Customer</th>
                    <th className="px-6 py-3 text-xs font-medium text-sage-500 dark:text-sage-400 uppercase tracking-wide">Items</th>
                    <th className="px-6 py-3 text-xs font-medium text-sage-500 dark:text-sage-400 uppercase tracking-wide">Amount</th>
                    <th className="px-6 py-3 text-xs font-medium text-sage-500 dark:text-sage-400 uppercase tracking-wide">Status</th>
                    <th className="px-6 py-3 text-xs font-medium text-sage-500 dark:text-sage-400 uppercase tracking-wide">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-50 dark:divide-forest-800">
                  {RECENT_ORDERS.map(order => {
                    const statusConf = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG]
                    return (
                      <tr key={order.id} className="hover:bg-sage-50 dark:hover:bg-forest-800/50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-forest-700 dark:text-forest-200">{order.id}</td>
                        <td className="px-6 py-4 text-sm text-forest-800 dark:text-forest-100">{order.customer}</td>
                        <td className="px-6 py-4 text-sm text-sage-600 dark:text-sage-400 max-w-xs truncate">{order.items}</td>
                        <td className="px-6 py-4 text-sm font-medium text-forest-800 dark:text-forest-100">₹{order.amount}</td>
                        <td className="px-6 py-4">
                          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusConf.color}`}>
                            {statusConf.label}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-sage-400 dark:text-sage-500">{order.time}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
