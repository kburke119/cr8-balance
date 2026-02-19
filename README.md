# Cre8 Balance - Cannabis, Intentionally

A modern React marketing website for Cre8 Balance, an education-first dispensary focused on intentional cannabis use for wellness and lifestyle integration.

## Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Leaf Green | #7CB518 | Primary brand color |
| Balance Blue | #0077B6 | Secondary / accent |
| Vital Red | #E53935 | Warm accent |
| Dark Charcoal | #0B0B0D | Text / headings |
| Soft Gray | #E5E7EB | Backgrounds |

## Typography

- **Headings:** Montserrat (Google Fonts)
- **Body:** Inter (Google Fonts)

## Tech Stack

- React 18 + TypeScript
- Vite (build tool)
- TailwindCSS (styling)
- Wouter (routing)
- Framer Motion (animations)
- Radix UI + shadcn/ui (components)

## Local Development

```bash
npm install
npm run dev
```

The site runs at `http://localhost:5173` by default.

## Building for Production

```bash
npm run build
```

Output goes to the `dist/` folder.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_SHOW_FULL_SITE` | Set to `true` to show full site instead of Coming Soon page | `false` (shows Coming Soon) |
| `VITE_MOSAIC_GREEN_URL` | External shop redirect URL | `https://mosaic.green/` |

## Project Structure

```
src/
  App.tsx              - Main app with Coming Soon toggle
  main.tsx             - Entry point
  index.css            - Main styles + brand variables
  index.theme.css      - Theme overrides
  assets/images/       - Logo and image files
  components/
    ui/                - shadcn/ui components
    layout/            - Header, Footer, Layout
    home/              - Hero, Benefits, CTA sections
    common/            - SEO, Newsletter
    modals/            - Age gate modal
  pages/               - Route pages (Home, Benefits, FAQ, Blog, Contact, etc.)
  content/             - Blog posts (markdown)
  lib/                 - Utilities (queryClient, blog, utils)
  hooks/               - Custom hooks (useToast, useIsMobile)
```

## Pages

1. **Home** - Landing page with hero, benefits preview, blog preview
2. **Benefits** - Wellness benefits (sleep, stress, focus, recovery)
3. **FAQ** - Frequently asked questions
4. **Blog** - Blog listing and individual posts
5. **Contact** - Contact form
6. **Coming Soon** - Temporary launch page with embedded Google Form
7. **Shop Redirect** - Redirects to external Mosaic Green store

## Deployment

See `DEPLOYMENT_GUIDE.md` for step-by-step Netlify deployment instructions.

## External Services

- **Google Lead Gen Form** - Embedded in Coming Soon page
- **Mosaic Green Shop** - External shop redirect (https://mosaic.green/)
- **Google Fonts** - Montserrat + Inter loaded via CDN

## License

Private - All rights reserved.
