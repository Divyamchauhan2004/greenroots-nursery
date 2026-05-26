# 🌿 GreenRoots Nursery — Complete Beginner Setup Guide
> **You have ZERO coding experience? Perfect. Follow every step exactly and your store will be live.**

---

## 📋 What You'll Have After This Guide
- ✅ A live e-commerce website at your own domain (e.g. greenrootsnursery.in)
- ✅ Admin panel to manage products and orders
- ✅ Razorpay online payments + Cash on Delivery
- ✅ WhatsApp chat button
- ✅ All product pages, cart, checkout working

---

## 🖥️ STEP 0 — Things You'll Need (One Time)

### Install these free tools on your computer:

**1. Node.js** (the engine that runs your website):
- Go to: https://nodejs.org
- Download the "LTS" version (green button)
- Install it like any normal software (Next → Next → Finish)
- To verify: open Terminal/Command Prompt and type `node --version` → should show a number like `v20.11.0`

**2. VS Code** (the editor to view/edit your code):
- Go to: https://code.visualstudio.com
- Download and install

**3. Git** (saves your code and connects to GitHub):
- Go to: https://git-scm.com/downloads
- Download and install

---

## 🏗️ STEP 1 — Set Up Your Free Database (Supabase)

Supabase is your free database that stores products, orders, customers.

1. Go to **https://supabase.com** → Click "Start your project" → Sign up free
2. Click **"New Project"**
3. Fill in:
   - Organization: GreenRoots (or your name)
   - Project name: `greenroots-nursery`
   - Database Password: Choose a strong password (save it!)
   - Region: **Southeast Asia (Singapore)** — closest to India
4. Click **"Create new project"** → Wait 2 minutes
5. Go to **Settings → API** on the left sidebar
6. Copy these two values (you'll need them soon):
   - **Project URL** — looks like `https://abcxyz.supabase.co`
   - **anon public** key — a long text string

### Create Your Database Tables:
1. In Supabase, click **"SQL Editor"** on the left
2. Click **"New Query"**
3. Open the file `docs/schema.sql` from your project folder
4. Copy ALL the text from that file
5. Paste it into the SQL Editor
6. Click **"Run"** (green button)
7. You should see "Success. No rows returned" — tables are created! ✅

---

## 💳 STEP 2 — Set Up Razorpay Payments

1. Go to **https://razorpay.com** → Sign up for free
2. Complete KYC verification (needs your PAN, bank account)
3. Once verified, go to **Settings → API Keys**
4. Click **"Generate Test Key"** first (for testing)
5. Copy your **Key ID** and **Key Secret**
6. After testing works, generate **Live Keys** for real payments

---

## 🌐 STEP 3 — Buy Your Domain Name

**Recommended provider for India: BigRock or GoDaddy**

1. Go to **https://www.bigrock.in** (or namecheap.com)
2. Search for your domain: `greenrootsnursery.in`
3. `.in` domains cost ~₹500–800/year, `.com` costs ~₹800–1200/year
4. Add to cart and buy (use your personal details)
5. Save your login credentials!

---

## ☁️ STEP 4 — Deploy to Vercel (Free Hosting)

Vercel is where your website will actually live on the internet. It's free for small businesses.

### 4a. Create GitHub Account (free code storage)
1. Go to **https://github.com** → Sign up free

### 4b. Upload your code to GitHub
Open Terminal/Command Prompt in your project folder:

```bash
# Navigate to project folder
cd organic-nursery

# Initialize git
git init

# Add all files
git add .

# Save with a message
git commit -m "Initial GreenRoots Nursery website"

# Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/greenroots-nursery.git

# Push code
git push -u origin main
```

### 4c. Deploy on Vercel
1. Go to **https://vercel.com** → Sign up with your GitHub account
2. Click **"Add New Project"**
3. Click **"Import"** next to your `greenroots-nursery` repository
4. **Framework Preset**: Next.js (auto-detected ✅)
5. Click **"Environment Variables"** and add these one by one:

| Variable Name | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Your Razorpay Key ID |
| `RAZORPAY_KEY_SECRET` | Your Razorpay Secret |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | 919876543210 (your number) |

6. Click **"Deploy"** → Wait 2-3 minutes
7. Vercel gives you a free URL like `greenroots-nursery.vercel.app` → Your site is LIVE! 🎉

### 4d. Connect Your Custom Domain
1. In Vercel → Your Project → Settings → Domains
2. Type your domain: `greenrootsnursery.in`
3. Click Add
4. Vercel shows you DNS records (2 values to copy)
5. Go to BigRock/GoDaddy → DNS Management
6. Add the records Vercel shows you
7. Wait 24-48 hours → Your domain is connected! ✅

---

## 🛒 STEP 5 — Add Your First Product

1. Go to `yourwebsite.in/admin`
2. Click **"Add New Product"**
3. Fill in:
   - **Product Name**: e.g. "Fuyu Persimmon"
   - **Price**: 299
   - **Compare Price**: 399 (optional, shows strikethrough)
   - **Category**: Persimmon
   - **Weight**: 1 kg
   - **Growing Location**: Himachal Pradesh
   - **Description**: Tell customers about the fruit
   - **Upload Photos**: Drag your fruit photos
   - **Toggle ON**: In Stock, Organic Certified
4. Click **"Save Product"** ✅

---

## 📦 STEP 6 — How to Manage Orders (Daily Routine)

1. Go to `yourwebsite.in/admin/orders`
2. You'll see all orders with customer details
3. Click any order to see full details
4. **Update Status** as you process it:
   - `Placed` → You received the order
   - `Confirmed` → You've confirmed it with customer
   - `Packed` → Fruit is packed
   - `Shipped` → Handed to courier
   - `Delivered` → Customer received it
5. Click **"Print Invoice"** to print/save PDF for each order

---

## 🖼️ STEP 7 — Update Homepage Banners (No Coding)

1. Go to `yourwebsite.in/admin/banners`
2. You can change the main banner images, text, and buttons
3. No coding needed — just fill the form and save

---

## 📱 STEP 8 — Set Up WhatsApp Business

1. Download **WhatsApp Business** app on your phone
2. Set up your business profile with:
   - Business name: GreenRoots Nursery
   - Category: Shopping / Food
   - Business hours
   - Auto-reply message
3. Update the phone number in your `.env.local` file:
   ```
   NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
   ```
   (Replace with YOUR number, keep 91 prefix for India)

---

## 🔄 STEP 9 — Update Your Website in Future

Whenever you want to change something in the code:

```bash
# Make your changes in VS Code, then:
git add .
git commit -m "What you changed"
git push
```

Vercel automatically rebuilds and updates your live website in ~1-2 minutes! ✅

---

## 📊 STEP 10 — Track Your Business (Analytics)

**Free tools to track visitors and sales:**

1. **Google Analytics** (free):
   - Go to analytics.google.com → Create account
   - Get your Measurement ID (G-XXXXXXXXXX)
   - Add to Vercel environment variables: `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`

2. **Supabase Dashboard** (free):
   - See all orders, customers, products directly
   - No coding needed

---

## 🎯 SEO Guide — Get Found on Google

### What's Already Done for You:
- ✅ Page titles and descriptions set
- ✅ Sitemap auto-generated at `/sitemap.xml`
- ✅ Open Graph images for social sharing
- ✅ Structured data (Schema.org) for products
- ✅ Mobile-responsive design
- ✅ Fast loading with Next.js image optimization

### What You Should Do:

1. **Google Search Console** (free, verify your site):
   - Go to search.google.com/search-console
   - Add your domain and verify
   - Submit your sitemap: `yoursite.in/sitemap.xml`

2. **Google My Business** (free, show on Google Maps):
   - Go to business.google.com
   - Add your farm/nursery details, photos, hours
   - Customers can find you and leave reviews

3. **Write Blog Posts** (brings organic traffic):
   - Go to `/admin/blog/new`
   - Write about: "How to grow persimmon in India", "Benefits of organic fruits", etc.
   - Aim for 500–1000 words per post
   - Post 1-2 times per month

4. **WhatsApp Groups**: Join local organic farming and health-conscious groups and share your website

5. **Instagram**: Post fruit photos daily with hashtags like #organicfarm #persimmon #organicfruits #greenroots

---

## 🔐 Security Checklist

- [ ] Never share your `.env.local` file with anyone
- [ ] Use a strong password for Supabase
- [ ] Enable 2-factor authentication on Razorpay, Vercel, GitHub
- [ ] Supabase Row Level Security (RLS) is already enabled in our schema
- [ ] Your site has HTTPS (SSL) automatically via Vercel — ✅ included free

---

## 📞 Common Problems & Solutions

**"Website not loading after deployment"**
→ Check Vercel dashboard for error logs → Check environment variables are correct

**"Payment not working"**
→ Make sure you're using Razorpay Test Mode during testing, Live Mode after KYC

**"Images not showing"**
→ Make sure you upload to Supabase Storage, not just save file paths

**"Admin page accessible by anyone"**
→ Add Supabase auth to admin routes (ask for help with this step)

**"Domain not connected"**
→ DNS changes take 24-48 hours. Be patient and check again tomorrow.

---

## 🚀 Future Scaling — When Business Grows

| When you reach... | Consider... |
|---|---|
| 100+ orders/month | Hire someone for packing/shipping |
| 500+ products | Upgrade to Supabase paid plan |
| ₹1L+/month revenue | Hire a developer for custom features |
| Multiple locations | Add multi-location inventory management |
| Pan-India scale | Switch to Shiprocket for logistics |

### Plugins to add later:
- **Email marketing**: Mailchimp or Brevo (free plans available)
- **SMS notifications**: Twilio or MSG91
- **Inventory alerts**: When stock < 10, email you automatically
- **Loyalty points**: Custom development needed
- **Multi-language**: Hindi support via next-intl

---

## 💡 Tips for Success

1. **Upload beautiful photos** — The biggest sales driver is great fruit photos. Use natural light, clean backgrounds.
2. **Reply fast on WhatsApp** — Customers expect fast replies. Set up auto-replies for nights/holidays.
3. **Update stock daily** — Nothing frustrates customers like ordering something that's out of stock.
4. **Ask for reviews** — After every delivery, send a WhatsApp: "Did you enjoy the fruits? We'd love a review!"
5. **Post on Instagram** — Even 3 posts a week can bring significant organic traffic.

---

*Built with ❤️ for GreenRoots Nursery. Questions? hello@greenrootsnursery.in*
