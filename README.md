# Alex Chen — Full Stack Developer Portfolio

A premium, modern, fully responsive portfolio website built with React.js, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React 18** — UI framework with lazy loading
- **Vite** — Fast build tool
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Smooth animations
- **React Icons** — Icon library
- **React Router DOM** — Client-side routing
- **React Type Animation** — Typing effects
- **React Intersection Observer** — Scroll-triggered animations

## Features

- Dark mode design with glassmorphism effects
- Animated particle background (canvas)
- Typing animation in hero section
- Scroll progress indicator
- Active section tracking in navbar
- Lazy-loaded sections for performance
- Project search + category filter
- Project detail modal
- Animated skill progress bars
- Vertical timeline for experience
- Contact form (ready for EmailJS/Formspree)
- Fully responsive (mobile, tablet, desktop)

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Folder Structure

```
src/
├── components/
│   ├── Navbar/       — Sticky nav with scroll progress
│   ├── Hero/         — Canvas particles + typing animation
│   ├── About/        — Bio, highlights, tech cloud
│   ├── Skills/       — Animated categorized skill cards
│   ├── Projects/     — Search, filter, modal
│   ├── Experience/   — Animated timeline
│   ├── Certifications/ — Cert cards
│   ├── Contact/      — Form + social links
│   └── Footer/       — Nav + social links
├── data/
│   └── portfolioData.js  — All your content (edit this!)
├── hooks/
│   └── useScrollProgress.js
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

**All content is in `src/data/portfolioData.js`** — update your name, bio, projects, experience, skills, etc. there.

To connect the contact form:
- **EmailJS**: Install `@emailjs/browser`, replace the `handleSubmit` in `Contact.jsx`
- **Formspree**: Set your form's `action` to `https://formspree.io/f/YOUR_ID`

## Deployment

### Vercel (recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Upload the `dist/` folder to Netlify
```

### GitHub Pages
```bash
# In vite.config.js, set base: '/your-repo-name/'
npm run build
# Deploy dist/ to gh-pages branch
```

## Fonts
Uses Google Fonts (loaded in `index.html`):
- **Syne** — headings (display)
- **DM Sans** — body text
- **JetBrains Mono** — code elements

## License
MIT — free to use and customize.
