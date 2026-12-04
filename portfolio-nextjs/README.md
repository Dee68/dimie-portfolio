# Dimie Egberipou — Portfolio

[Live Site](https://dwe-portfolio-self.vercel.app)

Personal portfolio for Dimie Egberipou, a full-stack software developer based in Ireland. Showcases selected projects, technical background, and case studies — with detailed write-ups on the architecture and production decisions behind each one.

![Portfolio homepage](public/og-image.png)

## Features

- **Multi-page architecture** with a homepage, three project case studies, and per-project metadata
- **Dark/light mode** with system preference detection (no flash of incorrect theme)
- **Fully static, server-rendered pages** — every route is pre-rendered as HTML for optimal SEO
- **Rich social previews** — OpenGraph and Twitter cards, verified with opengraph.xyz
- **Accessible navigation** with active-section highlighting and mobile menu
- **Responsive** across mobile, tablet, and desktop breakpoints

## Stack

| Layer | Technologies |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Theming | next-themes |
| Icons | react-icons |
| Deployment | Vercel |

## Why Next.js?

The portfolio was originally built with **Vite + React Router** as a single-page application. It was migrated to **Next.js** in late 2025 for one reason: **SEO**.

A Vite SPA renders entirely client-side. When a search engine crawls the site, it receives an empty HTML shell and has to execute JavaScript to see content. Googlebot handles this reasonably well, but:

- **Bing** and other crawlers are far less reliable at executing JavaScript
- **Social platforms** (LinkedIn, WhatsApp, Slack, Twitter) read the raw HTML — they don't run JS at all
- **Link previews** were broken because OG meta tags were injected client-side

The Next.js migration gave:

- **Fully static prerendering** — every page is pre-built as HTML (`○ Static` in the build output)
- **Server-rendered metadata** — OG tags, titles, descriptions in the raw HTML
- **Automatic image optimization** via `next/image`
- **Per-route metadata** using the Metadata API
- **Automatic code splitting** and route-based bundling

## Project Structure
portfolio-nextjs/

├── app/ # Next.js AppRouter
│ ├── layout.tsx # Root layout + metadata (SEO, OG, Twitter cards)
│ ├── page.tsx # Homepage
│ ├── globals.css # Tailwind v4 + custom CSS
│ └── projects/
│ ├── accomm-management/ # Accommodation Center case study
│ ├── d-bookshop/ # D-BookShop case study
│ └── mybooky/ # MyBooky case study
│
├── components/
│ ├── Navbar.tsx # Fixed nav with active-section tracking
│ ├── Hero.tsx # Landing section
│ ├── About.tsx # About section
│ ├── Projects.tsx # Project grid
│ ├── ProjectCard.tsx # Reusable project card
│ ├── Skills.tsx # Skills section
│ ├── Education.tsx # Education timeline
│ ├── Contact.tsx # Contact section
│ ├── Footer.tsx
│ ├── ThemeToggle.tsx # Dark/light toggle (next-themes)
│ ├── ThemeProvider.tsx # next-themes wrapper
│ └── AccommManagementCaseStudy.tsx # Case study content
│
├── hooks/
│ └── useActiveSection.ts # IntersectionObserver-based active nav tracking
│
├── public/
│ ├── og-image.png # Social preview (1200×630)
│ ├── favicon.ico
│ ├── robots.txt
│ ├── sitemap.xml
│ └── projects/ # Case study screenshots
│ └── accomm_management/
│
├── next.config.ts # Next.js config (Turbopack disabled for Tailwind v4)
└── postcss.config.mjs # Tailwind v4 PostCSS setup

text

## Running Locally

**Prerequisites:** Node.js 20+, npm

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# Open http://localhost:3000
Building for Production
bash
npm run build
npm run start
The build should produce 7 static routes (homepage, 3 case studies, 404, and any nested layouts), all pre-rendered as HTML.

Deployment
Deployed on Vercel. Any push to main triggers an automatic deployment.

Build settings:

Framework preset: Next.js

Node version: 20.x

Build command: npm run build

SEO Checklist
☑ Metadata API with title, description, keywords, authors
☑ OpenGraph tags (LinkedIn, Facebook, WhatsApp, Slack)
☑ Twitter card tags
☑ Canonical URL via metadataBase
☑ Google Search Console verification
☑ robots.txt and sitemap.xml
☑ Static HTML prerendering for every route
☑ Accessible, semantic HTML (<main>, <section>, <article>)
☑ Alt text on all images
☑ Dark mode without flash of incorrect theme
Accessibility
Semantic landmarks (<nav>, <main>, <section>, <footer>)

Keyboard-navigable mobile menu with proper ARIA attributes

Focus states on interactive elements

Colour contrast meets WCAG AA

Contact
Portfolio: dwe-portfolio-self.vercel.app

GitHub: github.com/Dee68

License
Personal portfolio — content and design by Dimie Egberipou. Code is available for reference.



