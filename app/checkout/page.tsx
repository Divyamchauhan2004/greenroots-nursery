'use client'
import { useState } from 'react'
import { useStore } from '@/lib/store'
import { Shield, Truck, CreditCard, Banknote, CheckCircle, ArrowRight, Leaf } from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

type Step = 'address' | 'payment' | 'confirm'

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useStore()
  const total = cartTotal()
  const shipping = total >= 999 ? 0 : 80
  const grandTotal = total + shipping

  const [step, setStep] = useState<Step>('address')
  const [payMethod, setPayMethod] = useState<'razorpay' | 'cod'>('razorpay')
  const [placing, setPlacing] = useState(false)
  const [ordered, setOrdered] = useState(false)
  const [orderId, setOrderId] = useState('')

  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    address: '', city: '', state: '', pincode: '', notes: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const validateAddress = () => {
    if (!form.name || !form.phone || !form.address || !form.city || !form.state || !form.pincode) {
      toast.error('Please fill in all required fields')
      return false
    }
    if (form.phone.length < 10) { toast.error('Enter a valid phone number'); return false }
    if (form.pincode.length !== 6) { toast.error('Enter a valid 6-digit pincode'); return false }
    return true
  }

  const loadRazorpay = () => {
    return new Promise<boolean>((resolve) => {
      if ((window as any).Razorpay) { resolve(true); return }
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })
  }

  const handlePlaceOrder = async () => {
    setPlacing(true)
    const newOrderId = `ORD-${Date.now().toString().slice(-6)}`

    if (payMethod === 'razorpay') {
      const loaded = await loadRazorpay()
      if (!loaded) { toast.error('Payment gateway failed to load'); setPlacing(false); return }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_YOUR_KEY',
        amount: grandTotal * 100,
        currency: 'INR',
        name: 'GreenRoots Nursery',
        description: 'Organic Fruits & Plants',
        order_id: newOrderId,
        handler: (response: any) => {
          setOrderId(newOrderId)
          clearCart()
          setOrdered(true)
          setPlacing(false)
          toast.success('Payment successful! Order placed 🌿')
        },
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: '#2d7323' },
        modal: { ondismiss: () => setPlacing(false) },
      }
      new (window as any).Razorpay(options).open()
    } else {
      await new Promise(r => setTimeout(r, 1000))
      setOrderId(newOrderId)
      clearCart()
      setOrdered(true)
      setPlacing(false)
      toast.success('Order placed! Cash on Delivery 💚')
    }
  }

  if (ordered) {
    return (
      <div className="min-h-screen bg-cream-50 dark:bg-forest-950 pt-24 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-24 h-24 bg-forest-100 dark:bg-forest-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-forest-600" />
          </div>
          <h1 className="font-display text-3xl font-bold text-forest-800 dark:text-forest-100 mb-2">Order Placed!</h1>
          <p className="text-sage-600 dark:text-sage-400 mb-2">Thank you, {form.name}! Your order has been confirmed.</p>
          <p className="text-sm text-forest-600 dark:text-forest-400 font-mono font-medium mb-8">Order ID: {orderId}</p>
          <div className="bg-white dark:bg-forest-900 rounded-2xl p-6 border border-forest-100 dark:border-forest-800 mb-6 text-left">
            <h3 className="font-semibold text-forest-800 dark:text-forest-100 mb-3">What happens next?</h3>
            {[
              { step: '1', text: "We'll confirm your order via WhatsApp/SMS" },
              { step: '2', text: payMethod === 'cod' ? 'Keep ₹' + grandTotal + ' ready for delivery' : 'Payment already received ✓' },
              { step: '3', text: 'Your order will be packed with care and shipped in 1–2 days' },
              { step: '4', text: 'Track your delivery via order tracking page' },
            ].map(s => (
              <div key={s.step} className="flex gap-3 mb-2">
                <span className="w-6 h-6 bg-forest-100 dark:bg-forest-800 text-forest-700 dark:text-forest-300 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{s.step}</span>
                <p className="text-sm text-sage-600 dark:text-sage-400">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <Link href="/shop" className="flex-1 btn-secondary justify-center">Continue Shopping</Link>
            <Link href="/account" className="flex-1 btn-primary justify-center">Track Order</Link>
          </div>
        </div>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-cream-50 dark:bg-forest-950 pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="font-display text-2xl font-semibold text-forest-800 dark:text-forest-100 mb-2">Your cart is empty</h2>
          <p className="text-sage-500 dark:text-sage-400 mb-6">Add some organic goodness first!</p>
          <Link href="/shop" className="btn-primary">Shop Now</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-forest-950 pt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-display text-3xl font-bold text-forest-800 dark:text-forest-100 mb-8">Checkout</h1>

        {/* Progress */}
        <div className="flex items-center gap-4 mb-8">
          {(['address', 'payment', 'confirm'] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${step === s || (i < ['address','payment','confirm'].indexOf(step)) ? 'bg-forest-600 text-white' : 'bg-sage-200 dark:bg-forest-800 text-sage-400'}`}>
                {i + 1}
              </div>
              <span className={`text-sm font-medium capitalize hidden sm:block ${step === s ? 'text-forest-700 dark:text-forest-200' : 'text-sage-400'}`}>{s}</span>
              {i < 2 && <div className={`w-8 h-0.5 ${i < ['address','payment','confirm'].indexOf(step) ? 'bg-forest-600' : 'bg-sage-200 dark:bg-forest-800'}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 'address' && (
              <div className="bg-white dark:bg-forest-900 rounded-2xl p-6 border border-sage-100 dark:border-forest-800">
                <h2 className="font-semibold text-forest-800 dark:text-forest-100 mb-5 flex items-center gap-2">
                  <Truck className="w-5 h-5 text-forest-600" /> Delivery Address
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Mobile Number *</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit mobile" maxLength={10} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Email Address</label>
                    <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="for order updates" className="input-field" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Full Address *</label>
                    <textarea name="address" value={form.address} onChange={handleChange} rows={2} placeholder="House/Flat no, Street, Locality" className="input-field resize-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">City *</label>
                    <input name="city" value={form.city} onChange={handleChange} placeholder="City" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">State *</label>
                    <select name="state" value={form.state} onChange={handleChange} className="input-field">
                      <option value="">Select State</option>
                      {['Andhra Pradesh','Delhi','Gujarat','Karnataka','Kerala','Maharashtra','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','West Bengal'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Pincode *</label>
                    <input name="pincode" value={form.pincode} onChange={handleChange} placeholder="6-digit pincode" maxLength={6} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest-700 dark:text-forest-200 mb-1.5">Order Notes</label>
                    <input name="notes" value={form.notes} onChange={handleChange} placeholder="Any special instructions?" className="input-field" />
                  </div>
                </div>
                <button onClick={() => { if (validateAddress()) setStep('payment') }} className="btn-primary mt-6">
                  Continue to Payment <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {step === 'payment' && (
              <div className="bg-white dark:bg-forest-900 rounded-2xl p-6 border border-sage-100 dark:border-forest-800">
                <h2 className="font-semibold text-forest-800 dark:text-forest-100 mb-5 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-forest-600" /> Payment Method
                </h2>
                <div className="space-y-3 mb-6">
                  <label className={`flex items-start gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${payMethod === 'razorpay' ? 'border-forest-500 bg-forest-50 dark:bg-forest-800' : 'border-sage-200 dark:border-forest-700 hover:border-sage-300'}`}>
                    <input type="radio" name="payment" value="razorpay" checked={payMethod === 'razorpay'} onChange={() => setPayMethod('razorpay')} className="mt-1 accent-forest-600" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CreditCard className="w-4 h-4 text-forest-600" />
                        <span className="font-medium text-forest-800 dark:text-forest-100">Pay Online (Razorpay)</span>
                        <span className="text-xs bg-forest-100 dark:bg-forest-800 text-forest-600 dark:text-forest-400 px-2 py-0.5 rounded-full">Recommended</span>
                      </div>
                      <p className="text-sm text-sage-500 dark:text-sage-400">UPI, Cards, Net Banking, Wallets — 100% secure</p>
                    </div>
                  </label>

                  <label className={`flex items-start gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${payMethod === 'cod' ? 'border-forest-500 bg-forest-50 dark:bg-forest-800' : 'border-sage-200 dark:border-forest-700 hover:border-sage-300'}`}>
                    <input type="radio" name="payment" value="cod" checked={payMethod === 'cod'} onChange={() => setPayMethod('cod')} className="mt-1 accent-forest-600" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Banknote className="w-4 h-4 text-earth-500" />
                        <span className="font-medium text-forest-800 dark:text-forest-100">Cash on Delivery</span>
                      </div>
                      <p className="text-sm text-sage-500 dark:text-sage-400">Pay ₹{grandTotal} when your order arrives. Extra ₹20 COD charge.</p>
                    </div>
                  </label>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep('address')} className="btn-secondary">Back</button>
                  <button onClick={() => setStep('confirm')} className="btn-primary flex-1 justify-center">
                    Review Order <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 'confirm' && (
              <div className="bg-white dark:bg-forest-900 rounded-2xl p-6 border border-sage-100 dark:border-forest-800">
                <h2 className="font-semibold text-forest-800 dark:text-forest-100 mb-5">Review Your Order</h2>
                <div className="space-y-3 mb-6">
                  <div className="bg-sage-50 dark:bg-forest-800 rounded-xl p-4">
                    <p className="text-xs text-sage-500 dark:text-sage-400 mb-1 uppercase tracking-wide font-medium">Delivering To</p>
                    <p className="font-semibold text-forest-800 dark:text-forest-100">{form.name}</p>
                    <p className="text-sm text-sage-600 dark:text-sage-400">{form.address}, {form.city}, {form.state} - {form.pincode}</p>
                    <p className="text-sm text-sage-600 dark:text-sage-400">{form.phone}</p>
                  </div>
                  <div className="bg-sage-50 dark:bg-forest-800 rounded-xl p-4">
                    <p className="text-xs text-sage-500 dark:text-sage-400 mb-1 uppercase tracking-wide font-medium">Payment</p>
                    <p className="font-medium text-forest-800 dark:text-forest-100">{payMethod === 'razorpay' ? '💳 Online Payment (Razorpay)' : '💵 Cash on Delivery'}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep('payment')} className="btn-secondary">Back</button>
                  <button onClick={handlePlaceOrder} disabled={placing} className="btn-primary flex-1 justify-center disabled:opacity-70">
                    {placing ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Processing...</>
                    ) : (
                      <><CheckCircle className="w-4 h-4" />Place Order · ₹{grandTotal}</>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div>
            <div className="bg-white dark:bg-forest-900 rounded-2xl border border-sage-100 dark:border-forest-800 p-6 sticky top-24">
              <h3 className="font-semibold text-forest-800 dark:text-forest-100 mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {cart.map(item => (
                  <div key={item.product.id} className="flex gap-3">
                    <img src={item.product.images?.[0]} alt={item.product.name} className="w-14 h-14 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-forest-800 dark:text-forest-100 line-clamp-2">{item.product.name}</p>
                      <p className="text-xs text-sage-400">Qty: {item.quantity}</p>
                      <p className="text-sm font-semibold text-forest-700 dark:text-forest-200">₹{item.product.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-sage-100 dark:border-forest-800 pt-3 space-y-2">
                <div className="flex justify-between text-sm text-sage-600 dark:text-sage-400">
                  <span>Subtotal</span><span>₹{total}</span>
                </div>
                <div className="flex justify-between text-sm text-sage-600 dark:text-sage-400">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-forest-600 font-medium">FREE</span> : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between font-bold text-forest-800 dark:text-forest-100 pt-2 border-t border-sage-100 dark:border-forest-800">
                  <span>Total</span><span>₹{grandTotal}</span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-sage-500 dark:text-sage-400 bg-sage-50 dark:bg-forest-800 rounded-xl p-3">
                <Shield className="w-4 h-4 text-forest-500" />
                100% secure checkout. Your data is protected.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
