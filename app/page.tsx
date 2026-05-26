import HeroSection from '@/components/shop/HeroSection'
import FeaturedProducts from '@/components/shop/FeaturedProducts'
import BenefitsSection from '@/components/shop/BenefitsSection'
import SeasonalSection from '@/components/shop/SeasonalSection'
import TestimonialsSection from '@/components/shop/TestimonialsSection'
import GallerySection from '@/components/shop/GallerySection'
import FarmStorySection from '@/components/shop/FarmStorySection'
import CategoriesSection from '@/components/shop/CategoriesSection'
import FruitCalendarSection from '@/components/shop/FruitCalendarSection'
import BlogPreviewSection from '@/components/shop/BlogPreviewSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'GreenRoots Nursery | Premium Organic Fruits & Plants',
  description: 'Discover premium organically grown fruits, exotic plants, persimmon, saplings, and naturally grown produce. Farm-fresh delivery across India.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <BenefitsSection />
      <FeaturedProducts />
      <SeasonalSection />
      <FarmStorySection />
      <FruitCalendarSection />
      <TestimonialsSection />
      <GallerySection />
      <BlogPreviewSection />
    </>
  )
}
