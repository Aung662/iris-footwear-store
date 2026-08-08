# IRIS Footwear Store — Owner Guide (မြန်မာ)

## ဤ Website အကြောင်း

IRIS Footwear Store သည် အမျိုးသမီးများအတွက် ဖက်ရှင်ဖိနပ်ရောင်းချသော online ဆိုင် website ဖြစ်ပါသည်။

### အဓိက Features

- 🛍️ ဖိနပ် ၁၄ မျိုး ပြသထားနိုင်ပါတယ်
- 🔍 Search, Filter, Sort လုပ်နိုင်ပါတယ်
- 🛒 Shopping Cart (Browser မှာ သိမ်းထားပါတယ်)
- 📱 Telegram, Viber, Messenger, WhatsApp ကနေ Order တင်နိုင်ပါတယ်
- 📱 Mobile-first design (ဖုန်းမှာ ကောင်းကောင်းမြင်ရပါတယ်)
- 🔍 SEO optimized (Google မှာ ကောင်းကောင်းရှာတွေ့ပါတယ်)

---

## Product ထည့်နည်း / ပြင်နည်း

### အဆင့် ၁ — File ကိုဖွင့်ပါ

`src/data/products.ts` file ကို ဖွင့်ပါ။

### အဆင့် ၂ — Product အသစ်ထည့်ပါ

```typescript
{
  id: 'p015',                    // ထပ်တူမဖြစ်ရပါ
  slug: 'your-product-slug',    // URL မှာသုံးမယ် (English, lowercase, dash)
  sku: 'IRIS-XX-015',           // Stock code
  name: 'Product Name',         // English name
  nameMy: 'မြန်မာအမည်',         // Myanmar name
  shortDescription: 'Short description here',
  description: 'Full description of the product',
  brand: 'Brand Name',
  category: 'formal',           // casual, formal, sports, comfort
  audience: 'women',
  shoeType: 'heels',            // sandals, heels, sneakers, flats, boots, slippers, wedges, loafers
  tags: ['party', 'wedding'],
  images: [
    { src: '/images/your-image.jpg', alt: 'Description for accessibility', width: 600, height: 600 }
  ],
  price: 45000,                 // MMK (integer only)
  compareAtPrice: 55000,        // Original price if on sale (optional)
  currency: 'MMK',
  variants: [
    { size: 36, color: 'pink', colorHex: '#db2777', sku: 'IRIS-XX-015-36-PK', stock: 5 },
    { size: 37, color: 'pink', colorHex: '#db2777', sku: 'IRIS-XX-015-37-PK', stock: 3 },
  ],
  featured: true,               // Home page မှာပြမလား
  isNew: false,                 // New badge ပြမလား
  isSale: true,                 // Sale badge ပြမလား
  active: true,                 // Website မှာပြမလား (false = hide)
  materials: ['Synthetic leather', 'Rubber sole'],
  careInstructions: ['Wipe with damp cloth'],
  createdAt: '2026-08-08',
}
```

### အဆင့် ၃ — Save & Push

```bash
git add src/data/products.ts
git commit -m "feat: add new product"
git push
```

Cloudflare က အလိုအလျောက် deploy လုပ်ပေးပါမယ်။

---

## ဖိနပ်ပုံ ထည့်နည်း

၁။ `public/images/` folder ထဲမှာ ပုံ file ကို ထည့်ပါ
၂။ Product data မှာ `src: '/images/your-image.jpg'` ဟု ရေးပါ
၃။ Save & Push လုပ်ပါ

---

## Contact / Social Links ပြင်နည်း

`src/data/products.ts` file ထဲမှာ `storeConfig` object ကို ရှာပါ။

```typescript
export const storeConfig: StoreConfig = {
  phone: '+95 9 XXX XXX XXX',     // ဖုန်းနံပါတ်
  telegram: 'https://t.me/...',   // Telegram link
  viber: 'https://vb.com/...',    // Viber link
  messenger: 'https://m.me/...',  // Messenger link
  whatsapp: 'https://wa.me/...',  // WhatsApp link
  facebook: 'https://facebook.com/...',
  address: '...',
  hours: '...',
};
```

---

## Order လက်ခံနည်း

Customer တွေ Website ကနေ Order Summary copy လုပ်ပြီး messaging app ကနေ ပို့ပါမယ်။

### Order Confirm လုပ်နည်း

၁။ Customer က ပို့တဲ့ message မှာ order details ကို စစ်ပါ
၂။ Stock ရှိ/မရှိ စစ်ပါ
၃။ Delivery fee နဲ့ total price confirm ပေးပါ
၄။ Payment method (COD/bank transfer) ညှိနှိုင်းပါ
၅။ Address အတည်ပြုပြီး ပို့ဆောင်ပါ

---

## Website Update လုပ်နည်း

### Simple Update (Product/Contact)
```bash
# File ပြင်ပါ
# Save လုပ်ပါ
git add .
git commit -m "update: product info"
git push
# Cloudflare auto-deploy လုပ်ပေးပါမယ်
```

### Full Update (Code changes)
```bash
# Local မှာ test လုပ်ပါ
npm run dev
# Build စစ်ပါ
npm run build
# Push လုပ်ပါ
git add .
git commit -m "feat: update design"
git push
```

---

## Cloudflare Deployment

### Auto Deploy (GitHub Integration)

GitHub push တိုင်း Cloudflare က auto-deploy လုပ်ပေးပါမယ်။

### Manual Deploy (CLI)

```bash
npm run build
npx wrangler pages deploy dist --project-name iris-footwear-store
```

### Rollback

Cloudflare Dashboard → Workers & Pages → Deployments → Previous deployment → "Rollback"

---

## Free Tier Limits

| Service | Free Limit |
|---------|-----------|
| Pages bandwidth | Unlimited (fair use) |
| Pages builds | 500/month |
| Pages sites | Unlimited |
| Custom domains | Unlimited |

**Note:** Free tier မှာ limit ကျော်ရင် website ရပ်သွားနိုင်ပါတယ် (charge မခပါ)။

---

## မေးခွန်းရှိရင်

- Telegram: @irisfootwear
- Messenger: facebook.com/irisfootwear
