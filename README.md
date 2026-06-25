# Vishnova Studios — Premium Web Experience

Vishnova Studios is a cinematic, immersive multi-page website showcasing a premium digital agency. Built using a modern React + Vite frontend stack, it features cosmic-futuristic dark-mode styling, buttery-smooth momentum scrolling, and custom-tailored GSAP page/element transitions.

## 🚀 Key Features

- **Cosmic-Futuristic Branding**: Tailored design system with rich deep black (#0A0A0A), electric violet (#8B00FF), and neon cyan (#00F0FF) gradients.
- **Buttery-Smooth Scrolling**: Integrated with studio-freight Lenis smooth scroll engine synced perfectly with GSAP ScrollTrigger.
- **GPU-Accelerated Animations**: Advanced scroll-driven reveals, parallax overlays, monogram loaders, and custom canvas-based particle systems.
- **True Multi-Page Routing**: Powered by React Router v6.4+ using modern layout configurations and route boundaries.
- **Robust Layout Shell**: Global preloader overlay, page transition curtains, sticky blurred headers, and detailed footers.

## 🛠️ Tech Stack & Dependencies

- **Frontend Core**: React 18, Vite
- **Routing**: React Router DOM v6
- **Animations**: GSAP (GreenSock Animation Platform) + ScrollTrigger
- **Scrolling**: Lenis (Smooth Scrolling)
- **Styling**: Tailwind CSS v3.4, PostCSS, Autoprefixer
- **Backend Ready**: Firebase SDK (Firestore connector integrated)

## 📁 Repository Structure

```
vish/
├── public/                  # Static assets and SVG icons
├── src/
│   ├── components/
│   │   ├── layout/          # Navbar, Footer, Preloader, PageTransition
│   │   ├── ui/              # Buttons, Section labels, Glass cards
│   │   └── effects/         # Interactive Canvas Particle Fields
│   ├── hooks/               # useGsap, useSmoothScroll, useMagnetic, useFormSubmit
│   ├── pages/               # Home, Services, Work, CaseStudy, Studio, Journal, Article, Contact, NotFound
│   ├── styles/              # Cosmic theme tailwind index.css definitions
│   ├── utils/               # GSAP animation helpers, Static content dataset, Firebase config
│   ├── App.jsx              # Router definitions and layout shell
│   └── main.jsx             # Entry point
```

## ⚙️ Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18+) installed.

### Installation

1. Install package dependencies:
   ```bash
   npm install
   ```

2. Copy the environment template file:
   ```bash
   cp .env.example .env
   ```

3. (Optional) Provide your Firestore project credentials in the `.env` file to support contact forms, or utilize the mock submission fallbacks.

### Running Locally

Launch the Vite local development server:
```bash
npm run dev
```

### Production Build

Verify production builds and run local previews:
```bash
npm run build
npm run preview
```
