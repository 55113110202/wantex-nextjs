# Wantex - Next.js Project

A modern, animated landing page built with Next.js, React, Tailwind CSS, and Framer Motion.

## Features

- ⚡ Next.js 14 with App Router
- 🎨 Tailwind CSS for styling
- ✨ Framer Motion animations
- 📱 Fully responsive design
- 🌙 Dark mode support
- 🎯 TypeScript for type safety

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Header.tsx       # Header with hero section
│   ├── Services.tsx     # Services section
│   ├── Projects.tsx     # Projects showcase
│   ├── About.tsx        # About section
│   ├── PoweringNext.tsx # Features section
│   ├── CTACards.tsx     # Call-to-action cards
│   ├── Testimonials.tsx # Client testimonials
│   └── Footer.tsx       # Footer
└── public/              # Static assets

```

## Animations

The project uses Framer Motion for smooth animations:
- Fade in/out effects
- Slide transitions
- Scale animations
- Hover effects
- Scroll-triggered animations

## Build for Production

```bash
npm run build
npm start
```