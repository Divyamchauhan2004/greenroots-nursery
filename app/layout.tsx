import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import CartDrawer from '@/components/shop/CartDrawer'

export const metadata: Metadata = {
  title: {
    default: 'GreenRoots Nursery | Organic Fruits & Plants',
    template: '%s | GreenRoots Nursery',
  },
  description: 'Premium organically grown fruits, exotic plants, saplings, and naturally grown produce. Chemical-free farming from our orchard to your home.',
  keywords: ['organic fruits', 'fruit nursery', 'persimmon', 'exotic fruits', 'saplings', 'organic farming', 'natural produce', 'fruit plants'],
  authors: [{ name: 'GreenRoots Nursery' }],
  creator: 'GreenRoots Nursery',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://greenrootsnursery.in',
    siteName: 'GreenRoots Nursery',
    title: 'GreenRoots Nursery | Organic Fruits & Plants',
    description: 'Premium organically grown fruits, exotic plants, saplings, and naturally grown produce.',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'GreenRoots Nursery' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GreenRoots Nursery | Organic Fruits & Plants',
    description: 'Premium organically grown fruits, exotic plants, saplings.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <script dangerouslySetInnerHTML={{
          __html: `
            (function() {
              try {
                var theme = localStorage.getItem('theme') || 'light';
                document.documentElement.classList.toggle('dark', theme === 'dark');
              } catch(e) {}
            })();
          `
        }} />
      </head>
      <body>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: '#1b4716', color: '#fff', borderRadius: '12px' },
          }}
        />
        <Navbar />
        <CartDrawer />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton phoneNumber="919876543210" message="Hi! I'd like to know more about your organic fruits." />
      </body>
    </html>
  )
}
