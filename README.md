# Dhruv Nayak - Portfolio Website

Production-ready Next.js 14 portfolio website with React, TypeScript, Tailwind CSS, and Framer Motion.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Hero Image
Place your hero image in `/public/hero.jpg`
- Orange-tinted portrait photography
- Dark cinematic look
- Recommended: 1920x1080px or higher

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for Production
```bash
npm run build
npm start
```

## Project Structure

```
/app
  layout.tsx       # Root layout with metadata
  page.tsx         # Main page
  globals.css      # Global styles + Tailwind

/components
  Navbar.tsx       # Fixed navigation
  Hero.tsx         # Hero section with gradient
  Brands.tsx       # Trusted brands row
  About.tsx        # About section
  Skills.tsx       # Skills tags
  Projects.tsx     # Project cards
  Contact.tsx      # Contact info
  Footer.tsx       # Footer

/public
  hero.jpg         # Hero background image (add this)
```

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Fully Responsive

## Features

- Smooth scroll animations
- Hover effects
- Mobile responsive
- SEO optimized
- Accessible
- Production ready
