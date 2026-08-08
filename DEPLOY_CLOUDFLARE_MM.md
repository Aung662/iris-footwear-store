# Cloudflare Deployment Guide — IRIS Footwear Store

## Prerequisites

- Cloudflare account (free): https://dash.cloudflare.com/sign-up
- GitHub account
- This repository pushed to GitHub

## Step 1: Push to GitHub

```bash
git init -b main
git add .
git commit -m "feat: launch IRIS Footwear Store"
git remote add origin https://github.com/YOUR_USERNAME/iris-footwear-store.git
git push -u origin main
```

## Step 2: Connect to Cloudflare Pages

1. Go to https://dash.cloudflare.com/
2. Click **Workers & Pages** in the left sidebar
3. Click **Create**
4. Click **Pages** tab
5. Click **Connect to Git**
6. Authorize Cloudflare to access your GitHub repository
7. Select **iris-footwear-store** repository
8. Configure build settings:
   - **Framework preset:** None
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (leave as default)
9. Click **Save and Deploy**

## Step 3: Verify Deployment

After deployment completes (usually 1-2 minutes):
- Visit your `https://iris-footwear-store.pages.dev` URL
- Check homepage, shop page, product pages
- Test cart functionality
- Test checkout flow

## Step 4: Custom Domain (Optional)

1. Go to your Pages project in Cloudflare Dashboard
2. Click **Custom domains** tab
3. Click **Set up a custom domain**
4. Enter your domain (e.g., `irisfootwear.com`)
5. Follow DNS configuration instructions

## Auto-Deploy

After GitHub integration is set up:
- Every push to `main` branch → Production deployment
- Pull requests → Preview deployments

## Environment Variables

No environment variables needed for static deployment.

## Troubleshooting

### Build fails
- Check Node.js version compatibility (needs 18+)
- Run `npm run build` locally first
- Check Cloudflare build logs in Dashboard

### 404 on page refresh
- Cloudflare Pages handles SPA routing automatically
- For static sites, all pages should be pre-rendered

### Images not loading
- Check image paths are relative
- Ensure images are in `public/` directory
- Rebuild and redeploy

## Useful Commands

```bash
# Local development
npm run dev

# Build
npm run build

# Preview build
npm run preview

# Deploy via CLI (alternative)
npx wrangler pages deploy dist --project-name iris-footwear-store
```
