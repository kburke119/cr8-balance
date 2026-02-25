# Cre8 Balance - Cannabis, Intentionally

Education-first cannabis dispensary website focused on intentional use for wellness and lifestyle integration.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — build tool
- **Tailwind CSS** — styling with brand tokens
- **Wouter** — lightweight client-side routing
- **Framer Motion** — animations
- **Radix UI** + **shadcn/ui** — accessible components
- **Deployed on Netlify**

## Local Development

```bash
npm install
npm run dev
```

Runs at `http://localhost:5173` by default.

```bash
npm run build    # TypeScript check + production build → dist/
npm run preview  # Preview production build locally
```

## Deployment

Automatically deploys to Netlify on push to `main` branch via the `netlify.toml` config.

**Required Netlify environment variables:**

| Variable | Description | Default |
|---|---|---|
| `VITE_SHOW_FULL_SITE` | `true` shows the full site, `false` shows Coming Soon | `false` |
| `VITE_MOSAIC_GREEN_URL` | External shop redirect URL | `https://mosaic.green/` |

To launch the full site: set `VITE_SHOW_FULL_SITE=true` in Netlify → Site settings → Environment variables, then trigger a redeploy.

## Project Structure

```
├── index.html              # Entry HTML with full SEO meta tags + JSON-LD schema
├── netlify.toml            # Netlify build config + SPA redirect rule
├── public/
│   ├── _headers            # Security & cache headers
│   ├── robots.txt          # Search engine directives
│   ├── sitemap.xml         # XML sitemap for all pages
│   └── cre8-balance-logo.png
├── src/
│   ├── config/
│   │   └── site.ts         # Site-wide config (URL, name, socials, contact)
│   ├── components/
│   │   ├── common/         # SEO.tsx, NewsletterBar.tsx
│   │   ├── layout/         # Header.tsx, Footer.tsx, Layout.tsx
│   │   ├── home/           # Hero, BenefitsPreview, BlogPreview, ContactForm, CTASection
│   │   ├── modals/         # AgeGateModal.tsx (21+ verification)
│   │   └── ui/             # shadcn/ui component library
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Benefits.tsx
│   │   ├── FAQ.tsx
│   │   ├── Blog.tsx        # Blog index + individual post view
│   │   ├── Contact.tsx
│   │   ├── ComingSoon.tsx  # Active default page (controlled by env var)
│   │   ├── ShopRedirect.tsx
│   │   └── not-found.tsx
│   ├── content/            # Markdown blog posts
│   ├── lib/
│   │   ├── blog.ts         # Blog post data & markdown parsing
│   │   ├── queryClient.ts  # TanStack React Query setup
│   │   └── utils.ts        # clsx + tailwind-merge helper
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   └── assets/images/      # Logo and hero images (imported in components)
```

## Brand Colors

| Color | Hex | Tailwind Token |
|---|---|---|
| Leaf Green | `#7CB518` | `primary` |
| Balance Blue | `#0077B6` | `secondary` |
| Vital Red | `#E53935` | `accent` |
| Dark Charcoal | `#0B0B0D` | `charcoal` |
| Soft Gray | `#E5E7EB` | `surface` |

## Updating Content

| What to update | File |
|---|---|
| Site URL, contact info, social links | `src/config/site.ts` |
| Coming Soon page content | `src/pages/ComingSoon.tsx` |
| Homepage hero | `src/components/home/Hero.tsx` |
| Benefits content | `src/pages/Benefits.tsx` |
| FAQ questions & answers | `src/pages/FAQ.tsx` |
| Blog posts | `src/lib/blog.ts` + `src/content/*.md` |
| Business hours / address | `index.html` (JSON-LD schema) |
| Sitemap URLs | `public/sitemap.xml` |

## SEO

- Full meta tags, Open Graph, and Twitter Card in `index.html`
- JSON-LD `LocalBusiness` schema in `index.html`
- Dynamic per-page SEO via `src/components/common/SEO.tsx`
- `public/robots.txt` — allows all crawlers, references sitemap
- `public/sitemap.xml` — all public routes

**Before going live:** update the canonical URL in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `src/config/site.ts` to match the production domain.

## External Services

- **Google Lead Gen Form** — embedded in `ComingSoon.tsx`
- **Mosaic Green Shop** — external shop at `https://mosaic.green/` (configurable via env var)
- **Google Fonts** — Montserrat + Inter via CDN

## License

Private — All rights reserved.
