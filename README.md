# P4 Studio Limited — Corporate Website

Marketing website for **P4 Studio Limited**, a design & project delivery
practice based in Dakwo, Kado, Kurudu, FCT Abuja. Built by **Eaglescroft**.

> **Where Rigour Meets Vision** — Architecture · Planning · Project Management · Interior Architecture

## Tech Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — custom brand tokens (ink `#15191D`, steel `#6E7B86`)
- **Framer Motion** — scroll reveals, parallax, count-up, page motion
- **React Hook Form + Zod** — form validation
- **EmailJS** — contact & consultation form delivery (no backend required)
- **Static export** (`output: "export"`) — deploys to any static host

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build & Deploy (static)

```bash
npm run build      # outputs static site to /out (also generates sitemap + robots.txt)
```

Upload the contents of **`/out`** to your host's `public_html`.
No Node server is required on the host.

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About / Mission / Values |
| `/services` | All services |
| `/services/[slug]` | 4 service detail pages |
| `/portfolio` | Filterable projects grid |
| `/contact` | Contact form + Google Map + WhatsApp |
| `/quote` | Consultation request form |
| `/privacy-policy` | Privacy policy |

## Configuration

### Environment variables (`.env.local`)

Copy `.env.example` → `.env.local` and fill in:

```
SITE_URL=https://p4studioltd.com
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_CONTACT_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_QUOTE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
NEXT_PUBLIC_GSC_VERIFICATION=
```

## SEO

- **Favicon** — `src/app/icon.svg` (P4 monogram). Apple touch icon and PWA icon
  (`public/icon-512.png`) carry over from the same identity.
- **Open Graph / Twitter** — `src/app/opengraph-image.png` (1200×630). *Replace
  with a P4-branded image when available.*
- **Per-page metadata** — unique `<title>`, description and `rel="canonical"`.
- **Structured data** — `ProfessionalService` JSON-LD (name, logo, address in
  Kado/Kurudu Abuja, `areaServed`, `sameAs` socials).
- **Sitemap & robots** — auto-generated on build (`next-sitemap`).
- **Web manifest + theme colour** — `manifest.webmanifest`, theme `#15191D`.

### Where to edit content

| What | File |
|------|------|
| Business info, phone, email, socials, stats | `src/lib/site.ts` |
| Service descriptions & features | `src/lib/services.ts` |
| Portfolio projects | `src/lib/projects.ts` |
| Brand colours / fonts | `tailwind.config.ts` |
| Logo | `public/images/p4/logo.png` |
| Project & gallery images | `public/images/p4/` |

## Client TODO

- [ ] Fill in the real CAC RC number in `src/lib/site.ts` (`cac.rcNumber`).
- [ ] Confirm final social media URLs in `src/lib/site.ts`.
- [ ] Create EmailJS account + templates, add keys to `.env.local`.
- [ ] Replace `src/app/opengraph-image.png` with a P4-branded share image.
- [ ] Confirm stats in `src/lib/site.ts`.

---

Built by [Eaglescroft](https://eaglescroft.com.ng).
