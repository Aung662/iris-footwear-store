# IRIS Footwear Store

A modern, mobile-first women's shoe store website built with Astro and deployed on Cloudflare.

## 🚀 Tech Stack

- **Framework:** [Astro 4](https://astro.build/) (Static-first)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/)
- **Deployment:** [Cloudflare Pages](https://pages.cloudflare.com/)
- **TypeScript:** Strict mode

## 📋 Features

- ✅ 14 demo products (women's shoes)
- ✅ Product catalog with search, filters, and sorting
- ✅ Shopping cart with localStorage persistence
- ✅ Message-based ordering (Telegram, Viber, Messenger, WhatsApp)
- ✅ Mobile-first responsive design
- ✅ SEO optimized (static HTML, meta tags, structured data)
- ✅ Accessibility (WCAG 2.2 AA target)
- ✅ Burmese language support

## 🏃 Getting Started

### Prerequisites

- Node.js 18+ (recommended: 20+)
- npm

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Deployment to Cloudflare Pages

#### Option 1: Via Cloudflare Dashboard (Recommended)

1. Push this repository to GitHub
2. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/)
3. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
4. Select your GitHub repository
5. Configure:
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
6. Click **Save and Deploy**

#### Option 2: Via Wrangler CLI

```bash
# Install wrangler globally
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
npx wrangler pages deploy dist --project-name iris-footwear-store
```

## 📁 Project Structure

```
iris-footwear-store/
├── src/
│   ├── components/     # Reusable UI components
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── ProductCard.astro
│   │   └── AnnouncementBar.astro
│   ├── data/
│   │   └── products.ts # Product catalog (edit here!)
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── lib/            # Utility functions
│   │   ├── cart.ts     # Cart management
│   │   ├── format.ts   # Currency formatting
│   │   ├── order.ts    # Order summary generation
│   │   └── search.ts   # Search & filter logic
│   ├── pages/          # All routes
│   │   ├── index.astro     # Home
│   │   ├── shop/           # Product listing
│   │   ├── products/       # Product detail (dynamic)
│   │   ├── cart.astro      # Shopping cart
│   │   ├── checkout.astro  # Order via messaging
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── size-guide.astro
│   │   ├── delivery.astro
│   │   ├── returns.astro
│   │   ├── faq.astro
│   │   ├── privacy.astro
│   │   ├── terms.astro
│   │   └── 404.astro
│   ├── styles/
│   │   └── global.css
│   └── types.ts
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── wrangler.jsonc
└── package.json
```

## ✏️ Editing Products

All product data is in `src/data/products.ts`. To add or edit a product:

1. Open `src/data/products.ts`
2. Add a new object to the `products` array or modify existing ones
3. Commit and push — Cloudflare will auto-deploy

See [PRODUCT_EDITING_GUIDE_MM.md](./PRODUCT_EDITING_GUIDE_MM.md) for Burmese instructions.

## 🔧 Configuration

### Store Settings

Edit `src/data/products.ts` → `storeConfig` object:

- Phone, email, social links
- Address, hours
- Delivery fee settings
- Free delivery threshold

### Brand Colors

Edit `tailwind.config.mjs` → `theme.extend.colors.brand`

## 📄 License

Private / Proprietary — All rights reserved.  
© 2026 IRIS Footwear Store

## 🤝 Support

For questions or issues, contact via:
- Telegram: @irisfootwear
- Messenger: facebook.com/irisfootwear
- Viber: IRIS Footwear
