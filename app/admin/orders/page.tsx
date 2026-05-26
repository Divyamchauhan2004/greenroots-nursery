'use client'
import { useState } from 'react'
import { Search, Filter, Printer, Eye, ChevronDown, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

const MOCK_ORDERS = [
  { id: 'ORD-001', customer: 'Priya Sharma', phone: '9876543210', city: 'Delhi', items: [{ name: 'Fuyu Persimmon', qty: 2, price: 299 }], total: 598, method: 'razorpay', status: 'delivered', date: '2024-11-18' },
  { id: 'ORD-002', customer: 'Rajesh Nair', phone: '9876543211', city: 'Bangalore', items: [{ name: 'Avocado Sapling', qty: 1, price: 699 }], total: 699, method: 'cod', status: 'packed', date: '2024-11-18' },
  { id: 'ORD-003', customer: 'Meera Joshi', phone: '9876543212', city: 'Pune', items: [{ name: 'Wild Honey', qty: 1, price: 599 }], total: 599, method: 'razorpay', status: 'placed', date: '2024-11-17' },
  { id: 'ORD-004', customer: 'Arjun Mehta', phone: '9876543213', city: 'Mumbai', items: [{ name: 'Rambutan', qty: 2, price: 399 }, { name: 'Star Fruit', qty: 1, price: 199 }], total: 997, method: 'cod', status: 'shipped', date: '2024-11-17' },
  { id: 'ORD-005', customer: 'Sunita Reddy', phone: '9876543214', city: 'Hyderabad', items: [{ name: 'Seasonal Fruit Box', qty: 1, price: 1299 }], total: 1299, method: 'razorpay', status: 'confirmed', date: '2024-11-16' },
]

const STATUSES = ['placed', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled']
const STATUS_COLORS: Record<string, string> = {
  placed: 'bg-blue-100 text-blue-700',
  confirmed: 'bg-yellow-100 text-yellow-700',
  packed: 'bg-purple-100 text-purple-700',
  shipped: 'bg-orange-100 text-orange-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(MOCK_ORDERS)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState<typeof MOCK_ORDERS[0] | null>(null)

  const filtered = orders.filter(o => {
    const matchSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'all' || o.status === filterStatus
    return matchSearch && matchStatus
  })

  const updateStatus = (orderId: string, newStatus: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
    if (selectedOrder?.id === orderId) setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null)
    toast.success(`Order status updated to ${newStatus}`)
  }

  const printInvoice = (order: typeof MOCK_ORDERS[0]) => {
    const win = window.open('', '_blank')
    if (!win) return
    win.document.write(`
      <html><head><title>Invoice ${order.id}</title>
      <style>
        body { font-family: sans-serif; padding: 40px; max-width: 600px; margin: 0 auto; }
        h1 { color: #2d7323; } table { width: 100%; border-collapse: collapse; }
        th, td { padding: 8px 12px; text-align: left; border-bottom: 1px solid #eee; }
        th { background: #f0f7ee; } .total { font-weight: bold; font-size: 1.1em; }
        .header { display: flex; justify-content: space-between; margin-bottom: 30px; }
      </style></head><body>
      <div class="header">
        <div><h1>🌿 GreenRoots Nursery</h1><p>Organic Farm, India</p><p>hello@greenrootsnursery.in</p></div>
        <div style="text-align:right"><h2>INVOICE</h2><p>${order.id}</p><p>${order.date}</p></div>
      </div>
      <h3>Bill To:</h3>
      <p>${order.customer}<br/>${order.city}<br/>${order.phone}</p>
      <table>
        <tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr>
        ${order.items.map(i => `<tr><td>${i.name}</td><td>${i.qty}</td><td>₹${i.price}</td><td>₹${i.qty * i.price}</td></tr>`).join('')}
        <tr><td colspan="3" style="text-align:right"><strong>Subtotal</strong></td><td>₹${order.total}</td></tr>
        <tr><td colspan="3" style="text-align:right"><strong>Shipping</strong></td><td>${order.total >= 999 ? 'FREE' : '₹80'}</td></tr>
        <tr class="total"><td colspan="3" style="text-align:right">Grand Total</td><td>₹${order.total >= 999 ? order.total : order.total + 80}</td></tr>
      </table>
      <p style="margin-top:30px;color:#666">Payment: ${order.method === 'razorpay' ? 'Online (Razorpay)' : 'Cash on Delivery'}</p>
      <p style="color:#666">Thank you for choosing GreenRoots Nursery! 🌿</p>
      </body></html>
    `)
    win.document.close()
    win.print()
  }

  return (
    <div className="min-h-screen bg-sage-50 dark:bg-forest-950">
      <header className="bg-white dark:bg-forest-900 border-b border-sage-100 dark:border-forest-800 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin" className="p-2 rounded-xl hover:bg-sage-100 dark:hover:bg-forest-800 transition-colors">
            <ArrowLeft className="w-5 h-5 text-sage-500" />
          </Link>
          <div>
            <h1 className="font-display text-xl font-semibold text-forest-800 dark:text-forest-100">Orders</h1>
            <p className="text-sm text-sage-500">{orders.length} total orders</p>
          </div>
        </div>
      </header>

      <div className="p-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by order ID or customer name..." className="input-field pl-10" />
          </div>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="input-field w-auto">
            <option value="all">All Statuses</option>
            {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
        </div>

        {/* Status tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['all', ...STATUSES].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`flex-none px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${filterStatus === s ? 'bg-forest-600 text-white' : 'bg-white dark:bg-forest-900 text-forest-700 dark:text-forest-200 border border-sage-200 dark:border-forest-700'}`}>
              {s === 'all' ? 'All Orders' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Orders list */}
          <div className="lg:col-span-2 space-y-3">
            {filtered.map(order => (
              <div key={order.id}
                onClick={() => setSelectedOrder(order)}
                className={`bg-white dark:bg-forest-900 rounded-2xl p-5 border cursor-pointer transition-all hover:shadow-md ${selectedOrder?.id === order.id ? 'border-forest-400 shadow-md' : 'border-sage-100 dark:border-forest-800'}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-mono text-sm font-bold text-forest-700 dark:text-forest-200">{order.id}</span>
                      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${STATUS_COLORS[order.status]}`}>{order.status}</span>
                      <span className="text-xs text-sage-400 bg-sage-50 dark:bg-forest-800 px-2 py-0.5 rounded-full">{order.method === 'razorpay' ? '💳 Online' : '💵 COD'}</span>
                    </div>
                    <p className="font-semibold text-forest-800 dark:text-forest-100">{order.customer}</p>
                    <p className="text-sm text-sage-500 dark:text-sage-400">{order.city} · {order.date}</p>
                    <p className="text-sm text-sage-600 dark:text-sage-400 mt-1">{order.items.map(i => `${i.name} ×${i.qty}`).join(', ')}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-forest-800 dark:text-forest-100">₹{order.total}</p>
                    <div className="flex gap-2 mt-2">
                      <button onClick={e => { e.stopPropagation(); printInvoice(order) }} className="p-1.5 rounded-lg hover:bg-sage-100 dark:hover:bg-forest-800 transition-colors" title="Print Invoice">
                        <Printer className="w-4 h-4 text-sage-500" />
                      </button>
                      <button onClick={e => { e.stopPropagation(); setSelectedOrder(order) }} className="p-1.5 rounded-lg hover:bg-sage-100 dark:hover:bg-forest-800 transition-colors" title="View Details">
                        <Eye className="w-4 h-4 text-sage-500" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-16 bg-white dark:bg-forest-900 rounded-2xl border border-sage-100 dark:border-forest-800">
                <p className="text-4xl mb-3">📦</p>
                <p className="text-forest-800 dark:text-forest-100 font-semibold">No orders found</p>
              </div>
            )}
          </div>

          {/* Order detail panel */}
          <div>
            {selectedOrder ? (
              <div className="bg-white dark:bg-forest-900 rounded-2xl border border-sage-100 dark:border-forest-800 p-6 sticky top-24">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-semibold text-forest-800 dark:text-forest-100">{selectedOrder.id}</h3>
                  <button onClick={() => printInvoice(selectedOrder)} className="flex items-center gap-1.5 text-sm text-forest-600 dark:text-forest-400 hover:text-forest-700 font-medium">
                    <Printer className="w-4 h-4" /> Print Invoice
                  </button>
                </div>

                <div className="space-y-3 mb-5">
                  <div className="bg-sage-50 dark:bg-forest-800 rounded-xl p-4">
                    <p className="text-xs text-sage-500 dark:text-sage-400 mb-1">Customer</p>
                    <p className="font-semibold text-forest-800 dark:text-forest-100">{selectedOrder.customer}</p>
                    <p className="text-sm text-sage-600 dark:text-sage-400">{selectedOrder.phone}</p>
                    <p className="text-sm text-sage-600 dark:text-sage-400">{selectedOrder.city}</p>
                  </div>

                  <div className="bg-sage-50 dark:bg-forest-800 rounded-xl p-4">
                    <p className="text-xs text-sage-500 dark:text-sage-400 mb-2">Order Items</p>
                    {selectedOrder.items.map((item, i) => (
                      <div key={i} className="flex justify-between text-sm py-1 border-b border-sage-100 dark:border-forest-700 last:border-0">
                        <span className="text-forest-700 dark:text-forest-200">{item.name} ×{item.qty}</span>
                        <span className="font-medium text-forest-800 dark:text-forest-100">₹{item.qty * item.price}</span>
                      </div>
                    ))}
                    <div className="flex justify-between text-sm pt-2 font-bold text-forest-800 dark:text-forest-100">
                      <span>Total</span>
                      <span>₹{selectedOrder.total}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-sage-500 dark:text-sage-400 mb-2 font-medium uppercase tracking-wide">Update Status</p>
                  <div className="grid grid-cols-2 gap-2">
                    {STATUSES.map(s => (
                      <button key={s} onClick={() => updateStatus(selectedOrder.id, s)}
                        className={`py-2 px-3 rounded-xl text-xs font-medium transition-all ${selectedOrder.status === s ? 'bg-forest-600 text-white' : 'bg-sage-50 dark:bg-forest-800 text-forest-700 dark:text-forest-200 hover:bg-forest-100 dark:hover:bg-forest-700'}`}>
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-forest-900 rounded-2xl border border-sage-100 dark:border-forest-800 p-8 text-center sticky top-24">
                <p className="text-4xl mb-3">👆</p>
                <p className="text-forest-700 dark:text-forest-200 font-semibold text-sm">Select an order to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
