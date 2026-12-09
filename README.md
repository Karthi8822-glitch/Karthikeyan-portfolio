# KARTHIKEYAN® — Personal Portfolio

Personal portfolio website for **Karthikeyan R.**, an Electronics and Communication Engineering student at SNS College of Technology, Coimbatore, exploring Data Engineering, Software Development, and Full Stack Web Development.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Scroll & Motion:** GSAP (`ScrollTrigger`), Motion for React, Lenis smooth scroll
- **Icons:** Lucide React
- **Optimization:** `next/image` (WebP/AVIF) & `next/font/google` (`Space Grotesk`, `Inter`, `IBM Plex Mono`)

## Project Structure

```text
app/
  layout.tsx            # Root metadata, fonts, JSON-LD, global layout shell
  page.tsx              # Home portfolio sections
  projects/
    nexus/page.tsx         # NEXUS — AI-Based Smart Blind Stick case study
    querytrail/page.tsx    # QueryTrail — E-Commerce Data Engineering case study
    brew-and-bean/page.tsx # BREW & BEAN — Artisanal Coffee E-Commerce case study
  globals.css           # Theme tokens, grain texture, marquee, reduced-motion rules
  icon.svg              # Custom KR monogram favicon
  opengraph-image.tsx   # Dynamic Open Graph social image
  sitemap.ts            # XML sitemap
  robots.ts             # Robots directives
components/
  Preloader.tsx         # Cinematic percentage preloader & curtain reveal
  Navbar.tsx            # Fixed bar + accessible full-screen menu overlay
  Hero.tsx              # Editorial hero with monochrome-to-color portrait
  About.tsx             # Bio, secondary portrait crop, animated marquee
  Expertise.tsx         # Interactive expertise areas & confirmed foundational skills
  Projects.tsx          # Featured NEXUS, QueryTrail & BREW & BEAN showcases
  ProjectGallery.tsx    # Interactive image switcher & full-screen lightbox
  Education.tsx         # Scroll-linked vertical academic timeline
  Achievements.tsx      # Expandable recognition & certification rows
  Contact.tsx           # Live IST clock, copy email, magnetic CTAs
  Footer.tsx            # Minimal footer with dynamic copyright year
  SmoothScroll.tsx      # Lenis + ScrollTrigger sync + top progress bar
  CustomCursor.tsx      # Desktop fine-pointer interactive cursor
  AnimatedText.tsx      # GSAP split-line reveal & magnetic hover wrapper
data/
  portfolio.ts          # Personal info, expertise, education, recognition, contact
  projects.ts           # NEXUS, QueryTrail & BREW & BEAN case study content
public/
  images/profile/portrait.webp
  images/projects/nexus/{overview,ai-vision,challenges,telemetry-dashboard,camera-telemetry}.webp
  documents/Karthikeyan-Resume.pdf
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification & Production Build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Vercel Deployment

1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Optionally set `NEXT_PUBLIC_SITE_URL` in Project Environment Variables to your production domain (used by `metadataBase`, `sitemap.xml`, and `robots.txt`).
4. Deploy with the default Next.js preset (`npm run build`).
