# 🚀 MD. ASIF IQBAL — 3D Antigravity Portfolio

A production-grade, fully responsive, full-3D **"Antigravity"** personal portfolio website engineered for **MD. ASIF IQBAL**, Software Engineer. Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Three.js** via **React Three Fiber (@react-three/fiber)** & **Drei**.

---

## 🌌 Concept: Antigravity & Weightlessness

The entire experience feels weightless—nothing rests flat on the ground.
- **Fixed Fullscreen WebGL Canvas**: Floats smoothly behind all DOM content with a transparent composite layer.
- **Glowing Core Orb (Hero)**: A pulsating core sphere with 2 tilted orbital dashed rings and 6 3D tech-stack chips (*Next.js, TypeScript, Node.js, MongoDB, Gemini AI, React*) orbiting continuously in 3D space.
- **Floating Antigravity Debris**: Icosahedrons, metallic torus rings, transmission glass spheres, and tech prisms drifting upward and laterally with gentle sine waves.
- **Anti-Gravity Mouse & Touch Repulsion**: Objects physically react to cursor/touch proximity and gently repel away with spring-damped return.
- **Scroll Camera Choreography**: As you scroll through the page, the WebGL camera glides dynamically along the Z/Y path, causing particles and floating debris to lift weightlessly through the viewport.
- **Starfield / Particle Layer**: 1,800+ additive blending stars drifting upward through space.
- **Selective Post-Processing**: Tasteful Bloom and Vignette via `@react-three/postprocessing` (automatically disabled on mobile devices for 60fps performance).
- **Floating Glassmorphic Cards**: Each section card features a subtle translateY floating loop, 3D interactive tilt on hover (react-tilt style), glare lighting, and dynamic shadows that shrink as cards elevate.
- **Interactive 3D Skill Sphere**: Fibonacci-distributed 3D spherical tag cloud that can be freely dragged, swiped, and spun with momentum.

---

## 🎨 Color System (WCAG AA Compliant)

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| **Deep Space** | `#07080F` | Primary infinite canvas background |
| **Space Surface** | `#0E1226` | Secondary panels and container surfaces |
| **Card Surface** | `rgba(20, 24, 44, 0.72)` | Glassmorphism cards with `1px border rgba(255,255,255,0.14)` and backdrop blur |
| **Primary Accent** | `#7CF2D4` | Mint / cyan glow, active highlights, success badges |
| **Secondary Accent** | `#A98BFF` | Violet glow, tech tags, orbital paths |
| **Hot Highlight** | `#FF8A5B` | Rare warm detail accent (AI chips, live indicators) |
| **Text Primary** | `#F4F6FF` | High-contrast headings and primary labels |
| **Text Secondary** | `#C9CEE0` | Subtitles, body copy, and metadata |

Fonts: **Space Grotesk** for futuristic headings, **Inter** for clean readable body copy.

---

## 📁 Project Architecture

```
├── app/
│   ├── api/
│   │   └── contact/route.ts       # Contact form transmission endpoint
│   ├── globals.css                # Antigravity animations, glassmorphism, noise overlay
│   ├── layout.tsx                 # Root layout, fonts, JSON-LD Person schema & SEO meta
│   ├── page.tsx                   # Main 7-section single page flow
│   ├── robots.ts                  # SEO robots.txt generator
│   └── sitemap.ts                 # SEO sitemap.xml generator
├── components/
│   ├── sections/
│   │   ├── Hero.tsx               # Typewriter reveal, quick chips, CTAs, scroll indicator
│   │   ├── About.tsx              # Narrative bio, profile card, animated count-up stats
│   │   ├── Skills.tsx             # 3D tag sphere + 8 categorized skill cards
│   │   ├── Experience.tsx         # Vertical neon timeline with multi-depth floating cards
│   │   ├── Projects.tsx           # 3 signature hero project browser mockups
│   │   ├── ProjectModal.tsx       # Detail modal with 3-angle WebP gallery & metrics
│   │   ├── Education.tsx          # UIU degree, HSC, certifications lightbox, languages
│   │   ├── Contact.tsx            # Coordinates, social profiles, validated contact form
│   │   └── Footer.tsx             # Minimal footer with rocket back-to-top launch
│   ├── three/
│   │   ├── AntigravityCanvas.tsx  # Dynamic client Canvas wrapper with skeleton preloader
│   │   ├── Scene.tsx              # Three.js lights, scene graph, and responsiveness
│   │   ├── HeroCoreOrb.tsx        # Glowing core, 2 tilted rings & 6 orbiting tech chips
│   │   ├── FloatingDebris.tsx     # Sine-wave floating shapes with mouse repulsion
│   │   ├── Starfield.tsx          # 1800+ upward drifting additive particle field
│   │   ├── CameraController.tsx   # Scroll camera glide & mouse parallax controller
│   │   └── PostEffects.tsx        # Selective Bloom + Vignette post-processing
│   └── ui/
│       ├── CustomCursor.tsx       # Glowing cursor with trailing ring (desktop only)
│       ├── Navbar.tsx             # Sticky glass navbar with mobile drawer
│       ├── SkillSphere3D.tsx      # Draggable 3D Fibonacci sphere
│       ├── SmoothScroll.tsx       # Lenis smooth momentum scrolling
│       └── TiltCard.tsx           # 3D tilt, glare, and floating translateY loop
├── data/
│   └── resume.ts                  # Centralized content store (easy to update)
├── public/
│   ├── achievements/              # CSE award, HackerRank certificate WebPs
│   ├── projects/                  # 1600x1000 project gallery WebP images
│   ├── Md_Asif_Iqbal_CV.pdf       # Downloadable resume PDF
│   └── profile.webp               # Optimized profile photograph
├── scripts/
│   └── prepare-assets.mjs         # Sharp script for generating 1600x1000 WebP assets
└── .npmrc                         # legacy-peer-deps=true for seamless Vercel deployment
```

---

## 🛠️ Local Development Setup

### 1. Prerequisites
- Node.js `20.x` or `22.x`
- npm `10.x` or pnpm / yarn

### 2. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm start
```

---

## 🖼️ How to Swap Images & Customize Content

### 1. Update Resume Data & Text
All copy, work experiences, skills, education, contact numbers, and social links are kept in a single file:
👉 **`data/resume.ts`**
Editing this file instantly updates all sections across the website.

### 2. Replace Project Screenshots
Place your high-resolution screenshots in `/public/projects/`:
- **Bridge to Bangladesh**:
  - `/public/projects/bridge-to-bd-1.webp` (Main showcase overview, 1600x1000)
  - `/public/projects/bridge-to-bd-2.webp` (Feature / Dashboard view)
  - `/public/projects/bridge-to-bd-3.webp` (Architecture / Mobile view)
- **AI-Based Interview System**:
  - `/public/projects/ai-interview-1.webp`
  - `/public/projects/ai-interview-2.webp`
  - `/public/projects/ai-interview-3.webp`
- **BD Shoes E-Commerce**:
  - `/public/projects/bd-shoes-1.webp`
  - `/public/projects/bd-shoes-2.webp`
  - `/public/projects/bd-shoes-3.webp`

> **Tip**: If you have raw PNG images, run `node scripts/prepare-assets.mjs` to automatically generate optimized 1600x1000 WebP images with high quality.

### 3. Replace Profile Picture & Resume PDF
- **Profile Photo**: Replace `public/profile.webp` or `public/profile.jpg`.
- **Downloadable CV**: Replace `public/Md_Asif_Iqbal_CV.pdf`.

---

## ☁️ Deployment to Vercel

This repository is pre-configured for zero-friction Vercel deployment:
1. Push your repository to GitHub (`git push origin main`).
2. Log in to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import the repository.
4. Framework Preset will automatically detect **Next.js**.
5. Build settings:
   - **Build Command**: `next build` (or `npm run build`)
   - **Install Command**: `npm install --legacy-peer-deps` (handled automatically by `.npmrc`)
   - **Node.js Version**: `20.x` or `22.x`
6. Click **Deploy**. Your 3D portfolio will be live in ~60 seconds!

---

## ⚡ Performance & Accessibility Checklist

- [x] **Mobile First**: Tested and responsive from 320px to 2560px.
- [x] **Dynamic DPR**: Capped at 1.5 on mobile devices and high-density screens.
- [x] **Reduced Object Count**: Floating debris and particle count automatically reduced by ~60% on mobile.
- [x] **Prefers-Reduced-Motion**: Detects system accessibility settings and provides a calm, static experience without loops.
- [x] **Lazy Loaded 3D Canvas**: R3F canvas is dynamically imported client-side with a lightweight pulsing skeleton orb while initializing.
- [x] **Accessible Markup**: Real semantic `<a>`, `<button>`, `<dialog>` tags with ARIA labels and focus rings.
- [x] **SEO Ready**: JSON-LD Person schema, OpenGraph cards, Twitter preview cards, sitemap.xml, and robots.txt.
