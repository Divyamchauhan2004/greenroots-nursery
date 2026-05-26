-- ═══════════════════════════════════════════════════════════
-- GreenRoots Nursery — Supabase Database Schema
-- Run this in your Supabase → SQL Editor
-- ═══════════════════════════════════════════════════════════

-- ── Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── Products table
CREATE TABLE products (
  id            UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name          TEXT NOT NULL,
  slug          TEXT NOT NULL UNIQUE,
  description   TEXT,
  price         DECIMAL(10,2) NOT NULL,
  compare_price DECIMAL(10,2),
  images        TEXT[] DEFAULT '{}',
  category      TEXT NOT NULL,
  subcategory   TEXT,
  stock         INTEGER DEFAULT 0,
  in_stock      BOOLEAN DEFAULT true,
  is_organic    BOOLEAN DEFAULT true,
  is_featured   BOOLEAN DEFAULT false,
  is_seasonal   BOOLEAN DEFAULT false,
  weight        TEXT,
  growing_location TEXT,
  nutritional_info  TEXT,
  care_instructions TEXT,
  tags          TEXT[] DEFAULT '{}',
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ── Customers / Users table (extends Supabase auth)
CREATE TABLE customers (
  id          UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name   TEXT,
  phone       TEXT,
  avatar_url  TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── Addresses table
CREATE TABLE addresses (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id     UUID REFERENCES customers(id),
  name        TEXT NOT NULL,
  phone       TEXT NOT NULL,
  address     TEXT NOT NULL,
  city        TEXT NOT NULL,
  state       TEXT NOT NULL,
  pincode     TEXT NOT NULL,
  is_default  BOOLEAN DEFAULT false,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── Orders table
CREATE TABLE orders (
  id                  TEXT PRIMARY KEY DEFAULT 'ORD-' || LPAD(FLOOR(RANDOM()*1000000)::TEXT, 6, '0'),
  user_id             UUID REFERENCES customers(id),
  customer_name       TEXT NOT NULL,
  customer_email      TEXT,
  customer_phone      TEXT NOT NULL,
  address             TEXT NOT NULL,
  city                TEXT NOT NULL,
  state               TEXT NOT NULL,
  pincode             TEXT NOT NULL,
  items               JSONB NOT NULL,
  subtotal            DECIMAL(10,2) NOT NULL,
  shipping            DECIMAL(10,2) DEFAULT 80,
  total               DECIMAL(10,2) NOT NULL,
  payment_method      TEXT CHECK (payment_method IN ('razorpay', 'cod')),
  payment_status      TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending','paid','failed','refunded')),
  order_status        TEXT DEFAULT 'placed' CHECK (order_status IN ('placed','confirmed','packed','shipped','delivered','cancelled')),
  razorpay_order_id   TEXT,
  razorpay_payment_id TEXT,
  notes               TEXT,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

-- ── Reviews table
CREATE TABLE reviews (
  id              UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  product_id      UUID REFERENCES products(id) ON DELETE CASCADE,
  user_id         UUID REFERENCES customers(id),
  user_name       TEXT NOT NULL,
  rating          INTEGER CHECK (rating BETWEEN 1 AND 5),
  comment         TEXT,
  verified_purchase BOOLEAN DEFAULT false,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── Blog posts table
CREATE TABLE blog_posts (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title       TEXT NOT NULL,
  slug        TEXT NOT NULL UNIQUE,
  excerpt     TEXT,
  content     TEXT,
  image       TEXT,
  author      TEXT DEFAULT 'GreenRoots Team',
  category    TEXT,
  tags        TEXT[] DEFAULT '{}',
  published   BOOLEAN DEFAULT false,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── Wishlist table
CREATE TABLE wishlists (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id     UUID REFERENCES customers(id),
  product_id  UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- ── Newsletter subscribers
CREATE TABLE newsletter_subscribers (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email       TEXT NOT NULL UNIQUE,
  subscribed  BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── Banners table (for admin to update homepage banners)
CREATE TABLE banners (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title       TEXT,
  subtitle    TEXT,
  image       TEXT,
  cta_text    TEXT,
  cta_link    TEXT,
  active      BOOLEAN DEFAULT true,
  sort_order  INTEGER DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ────────────────────────────────────────────────
-- Row Level Security (RLS) Policies
-- ────────────────────────────────────────────────

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists ENABLE ROW LEVEL SECURITY;

-- Products: public read, admin write
CREATE POLICY "Products are publicly readable" ON products FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can manage products" ON products FOR ALL TO authenticated USING (auth.jwt() ->> 'role' = 'admin');

-- Orders: users see own, admin sees all
CREATE POLICY "Users can view their own orders" ON orders FOR SELECT TO authenticated USING (user_id = auth.uid() OR auth.jwt() ->> 'role' = 'admin');
CREATE POLICY "Anyone can create orders" ON orders FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admins can update orders" ON orders FOR UPDATE TO authenticated USING (auth.jwt() ->> 'role' = 'admin');

-- Reviews: public read, authenticated write
CREATE POLICY "Reviews are publicly readable" ON reviews FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Authenticated users can write reviews" ON reviews FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());

-- Wishlists: users see their own
CREATE POLICY "Users manage their wishlists" ON wishlists FOR ALL TO authenticated USING (user_id = auth.uid());

-- ────────────────────────────────────────────────
-- Sample Data (remove before production)
-- ────────────────────────────────────────────────

INSERT INTO products (name, slug, description, price, compare_price, images, category, stock, in_stock, is_organic, is_featured, is_seasonal, weight, growing_location, tags) VALUES
('Fuyu Persimmon', 'fuyu-persimmon', 'Sweet non-astringent persimmon. Can be eaten firm like an apple.', 299, 399, ARRAY['https://images.unsplash.com/photo-1601051107685-96d8f5db5a51?w=400'], 'persimmon', 50, true, true, true, true, '1 kg', 'Himachal Pradesh', ARRAY['sweet', 'persimmon']),
('Dragon Fruit Sapling', 'dragon-fruit-sapling', 'Ready-to-plant dragon fruit sapling, 6-months old.', 449, null, ARRAY['https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400'], 'saplings', 30, true, true, true, false, '1 sapling', 'Maharashtra', ARRAY['exotic', 'sapling']),
('Organic Wild Honey', 'organic-wild-honey', 'Raw, unprocessed wild forest honey.', 599, 750, ARRAY['https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400'], 'produce', 100, true, true, true, false, '500g', 'Western Ghats', ARRAY['honey', 'raw']);

INSERT INTO banners (title, subtitle, cta_text, cta_link, active, sort_order) VALUES
('Fresh Persimmon Season is Here', 'Organically grown, naturally ripened', 'Shop Now', '/shop?category=persimmon', true, 1),
('Rare Exotic Saplings', 'Avocado, Dragon Fruit, Rambutan and more', 'Browse Saplings', '/shop?category=saplings', true, 2);
