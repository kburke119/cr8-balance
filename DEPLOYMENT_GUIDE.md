# Netlify Deployment Guide - Cre8 Balance

## Step 1: Push to GitHub

If you haven't already, create a GitHub repository and push your code:

```bash
cd cre8-balance-netlify
git init
git add .
git commit -m "Initial commit - Cre8 Balance website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/cre8-balance.git
git push -u origin main
```

## Step 2: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) and sign in (or create a free account)
2. Click **"Add new site"** then **"Import an existing project"**
3. Choose **GitHub** and select your `cre8-balance` repository
4. Netlify will auto-detect the settings from `netlify.toml`, but verify:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **"Deploy site"**

## Step 3: Set Environment Variables

In the Netlify dashboard:

1. Go to **Site settings** > **Environment variables**
2. Add the following variables:

| Key | Value | Notes |
|-----|-------|-------|
| `VITE_SHOW_FULL_SITE` | `false` | Set to `true` when ready to launch the full site |
| `VITE_MOSAIC_GREEN_URL` | `https://mosaic.green/` | Your external shop URL |

3. After adding variables, trigger a **redeploy** from the Deploys tab

## Step 4: Custom Domain (Optional)

1. Go to **Domain management** in your Netlify site settings
2. Click **"Add custom domain"**
3. Enter your domain (e.g., `cre8balance.com`)
4. Follow Netlify's instructions to update your DNS records:
   - Add a CNAME record pointing to your Netlify site URL
   - Or use Netlify DNS for automatic setup
5. Netlify will automatically provision a free SSL certificate

## Switching from Coming Soon to Full Site

When you're ready to launch the full website:

1. Go to **Site settings** > **Environment variables** in Netlify
2. Change `VITE_SHOW_FULL_SITE` from `false` to `true`
3. Trigger a new deploy (Deploys > Trigger deploy > Deploy site)
4. The full site with all pages will now be live

## Updating Content

To update content after deployment:

1. Edit the files locally or on GitHub
2. Push changes to your `main` branch
3. Netlify will automatically rebuild and deploy

Key content files:
- `src/pages/ComingSoon.tsx` - Coming Soon page content
- `src/pages/Home.tsx` - Homepage content
- `src/pages/Benefits.tsx` - Benefits page
- `src/pages/FAQ.tsx` - FAQ content
- `src/lib/blog.ts` - Blog post content
- `src/components/home/Hero.tsx` - Hero section

## Troubleshooting

**Build fails with "Module not found":**
- Run `npm install` locally first to verify all dependencies resolve
- Check that import paths use `@/` prefix (mapped to `src/`)

**Images not showing:**
- Ensure image files are in `src/assets/images/` (imported in code) or `public/` (referenced by URL path)

**Site loads but pages show 404:**
- The `netlify.toml` includes a redirect rule that routes all paths to `index.html` for client-side routing. Make sure it's present.

**Styles look wrong:**
- Make sure `tailwindcss`, `postcss`, and `autoprefixer` are all installed
- Verify `tailwind.config.ts` content paths include your source files

## Cost

Netlify's free tier includes:
- 100GB bandwidth per month
- 300 build minutes per month
- Automatic HTTPS/SSL
- Continuous deployment from GitHub

This is more than enough for a marketing website.
