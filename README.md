# NovaFusion Studio

A modern, responsive Creative Design Agency homepage built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Overview

NovaFusion Studio is a premium agency landing page showcasing UI/UX design, web development, brand strategy, and digital marketing services. The project is built to production-ready standards with accessibility, SEO, and performance in mind.

## Features

- Responsive sticky navbar with glassmorphism scroll effect and mobile hamburger menu
- Animated hero section with gradient background and floating blur orbs
- Services, Portfolio, Why Choose Us, Testimonials, and Contact sections
- Animated contact form with client-side validation and loading state
- Framer Motion scroll-triggered animations throughout
- Optimized images via `next/image`
- Semantic HTML and ARIA labels for accessibility
- SEO-ready metadata in `layout.tsx`

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 15 | Framework (App Router) |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| Next/Image | Optimized images |

## Folder Structure

```
novafusion-studio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Portfolio.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── Testimonials.tsx
│   │   └── Contact.tsx
│   └── ui/
│       └── SectionHeader.tsx
├── lib/
│   └── data.ts
├── types/
│   └── index.ts
├── public/images/
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Installation

```bash
# Clone the repo
git clone https://github.com/your-username/novafusion-studio.git
cd novafusion-studio

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Deployment

Deploy to [Vercel](https://vercel.com) with zero configuration:

1. Push your repository to GitHub
2. Import the project on Vercel
3. Click **Deploy**

Vercel automatically detects Next.js and applies the correct build settings.
