/* ============================================
   VISHNOVA STUDIOS — STATIC CONTENT DATA
   ============================================ */

// ─── Projects / Portfolio ──────────────────────
export const projects = [
  {
    id: 1,
    slug: 'nebula-saas-platform',
    title: 'Nebula SaaS Platform',
    category: 'SaaS',
    year: '2025',
    client: 'Nebula Technologies',
    role: 'Full-Stack Development & UI/UX Design',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    thumbnail: '/images/project-nebula.jpg',
    featured: true,
    color: '#8B00FF',
    description: 'A next-generation SaaS analytics platform with real-time data visualization, AI-powered insights, and an immersive dark-mode dashboard experience.',
    challenge: 'Nebula Technologies needed a platform that could process millions of data points in real-time while maintaining a premium, intuitive user experience that their enterprise clients would love.',
    solution: 'We architected a distributed system with WebSocket-powered real-time updates, custom D3.js visualizations, and a meticulously crafted UI system that makes complex data feel approachable.',
    results: [
      { metric: '3.2M+', label: 'Data Points Processed Daily' },
      { metric: '99.97%', label: 'Uptime Achieved' },
      { metric: '47%', label: 'Increase in User Engagement' },
      { metric: '4.9/5', label: 'User Satisfaction Score' },
    ],
  },
  {
    id: 2,
    slug: 'quantum-brand-identity',
    title: 'Quantum Brand Identity',
    category: 'Branding',
    year: '2025',
    client: 'Quantum Dynamics',
    role: 'Brand Strategy & Visual Identity',
    techStack: ['Figma', 'After Effects', 'Illustrator'],
    thumbnail: '/images/project-quantum.jpg',
    featured: true,
    color: '#00F0FF',
    description: 'A complete brand transformation for a quantum computing startup, featuring a futuristic visual language that bridges cutting-edge technology with human accessibility.',
    challenge: 'Quantum Dynamics struggled to communicate their deeply technical quantum computing solutions to a broader business audience without losing scientific credibility.',
    solution: 'We created a visual identity system inspired by quantum superposition—dynamic, layered, and capable of existing in multiple states. The brand adapts fluidly across digital and physical touchpoints.',
    results: [
      { metric: '280%', label: 'Brand Recognition Increase' },
      { metric: '12', label: 'Touchpoints Designed' },
      { metric: '95%', label: 'Stakeholder Approval Rate' },
      { metric: '$2.4M', label: 'Series A Raised Post-Rebrand' },
    ],
  },
  {
    id: 3,
    slug: 'void-ecommerce',
    title: 'Void Commerce',
    category: 'Web Design',
    year: '2024',
    client: 'Void Collective',
    role: 'E-commerce Development & UX',
    techStack: ['Next.js', 'Shopify', 'Three.js', 'Stripe'],
    thumbnail: '/images/project-void.jpg',
    featured: true,
    color: '#8B00FF',
    description: 'An immersive 3D e-commerce experience for a luxury streetwear brand, featuring WebGL product viewers, spatial navigation, and cinematic product storytelling.',
    challenge: 'Void Collective wanted their online store to feel as premium and immersive as their physical retail spaces, not just another grid of product thumbnails.',
    solution: 'We built a WebGL-powered storefront with 3D product visualization, spatial audio, and a cinematic browsing experience. Each product page tells a story through scroll-driven animations.',
    results: [
      { metric: '156%', label: 'Conversion Rate Increase' },
      { metric: '4.2min', label: 'Average Session Duration' },
      { metric: '89%', label: 'Mobile Performance Score' },
      { metric: '$1.8M', label: 'First Quarter Revenue' },
    ],
  },
  {
    id: 4,
    slug: 'aether-web-experience',
    title: 'Aether Digital Experience',
    category: 'Development',
    year: '2024',
    client: 'Aether Labs',
    role: 'Full-Stack Development',
    techStack: ['React', 'GSAP', 'WebGL', 'Firebase'],
    thumbnail: '/images/project-aether.jpg',
    featured: true,
    color: '#00F0FF',
    description: 'A cinematic web experience for a deep-tech research lab, featuring particle systems, immersive scroll narratives, and real-time data visualization.',
    challenge: 'Aether Labs needed a digital presence that reflected their position at the frontier of technology—not a standard corporate website, but an experience that felt alive.',
    solution: 'We created a scroll-driven narrative experience with custom WebGL particle systems, GSAP-orchestrated animations, and dynamic data feeds that make the site feel like a living organism.',
    results: [
      { metric: '12x', label: 'Engagement vs Previous Site' },
      { metric: '340%', label: 'Page View Increase' },
      { metric: '2.1M', label: 'Unique Visitors in 6 Months' },
      { metric: '#1', label: 'Awwwards Site of the Day' },
    ],
  },
  {
    id: 5,
    slug: 'stellar-3d-experience',
    title: 'Stellar 3D Configurator',
    category: '3D',
    year: '2024',
    client: 'Stellar Automotive',
    role: '3D Development & WebGL',
    techStack: ['Three.js', 'React Three Fiber', 'Blender', 'GSAP'],
    thumbnail: '/images/project-stellar.jpg',
    featured: false,
    color: '#8B00FF',
    description: 'A real-time 3D vehicle configurator with photorealistic rendering, dynamic lighting, and an intuitive interface for customizing every detail.',
    challenge: 'Stellar Automotive wanted customers to experience their vehicles in full 3D detail online, with the ability to customize colors, materials, and accessories in real-time.',
    solution: 'We built a WebGL configurator with PBR materials, environment mapping, and real-time reflections that rivals offline rendering quality, all running smoothly in the browser.',
    results: [
      { metric: '67%', label: 'Increase in Online Orders' },
      { metric: '5.8min', label: 'Average Configuration Time' },
      { metric: '92%', label: 'Customer Satisfaction' },
      { metric: '45%', label: 'Reduction in Showroom Visits' },
    ],
  },
  {
    id: 6,
    slug: 'prism-dashboard',
    title: 'Prism Analytics Dashboard',
    category: 'SaaS',
    year: '2023',
    client: 'Prism Data Co.',
    role: 'UI/UX Design & Frontend Development',
    techStack: ['Vue.js', 'D3.js', 'TailwindCSS', 'Supabase'],
    thumbnail: '/images/project-prism.jpg',
    featured: false,
    color: '#00F0FF',
    description: 'A sophisticated analytics dashboard that transforms complex datasets into beautiful, actionable insights through stunning data visualization.',
    challenge: 'Prism Data needed to present multi-dimensional datasets in a way that executives could understand at a glance without losing granular detail for data analysts.',
    solution: 'We designed a layered information architecture with progressive disclosure—executive summaries that drill down into detailed analysis, all connected through smooth animated transitions.',
    results: [
      { metric: '3x', label: 'Faster Decision Making' },
      { metric: '200+', label: 'Enterprise Clients Onboarded' },
      { metric: '98%', label: 'Data Accuracy Rate' },
      { metric: '4.7/5', label: 'App Store Rating' },
    ],
  },
];

// ─── Services ──────────────────────────────────
export const services = [
  {
    id: 1,
    title: 'Bespoke Web Development',
    shortTitle: 'Web Development',
    icon: '⚡',
    description: 'High-performance, custom-built web applications and websites that push the boundaries of what\'s possible in the browser.',
    details: [
      'React / Next.js / Vue.js Applications',
      'Progressive Web Apps (PWAs)',
      'Headless CMS Integration',
      'API Development & Integration',
      'Real-time Features & WebSockets',
      'Performance Optimization',
    ],
  },
  {
    id: 2,
    title: 'UI/UX Design & Brand Identity',
    shortTitle: 'UI/UX & Brand',
    icon: '✦',
    description: 'Research-driven design that forges intuitive, beautiful interfaces and cohesive visual identities that guide users flawlessly.',
    details: [
      'User Research & Strategy',
      'Wireframing & Prototyping',
      'Visual Design Systems',
      'Brand Identity & Guidelines',
      'Interaction Design',
      'Usability Testing',
    ],
  },
  {
    id: 3,
    title: 'E-commerce & Conversion Experiences',
    shortTitle: 'E-commerce',
    icon: '◆',
    description: 'Conversion-optimized digital storefronts that turn browsers into buyers through immersive product experiences.',
    details: [
      'Shopify / WooCommerce / Custom',
      'Product Configurators',
      'Payment Integration',
      'Inventory Management',
      'A/B Testing & Optimization',
      'Analytics & Reporting',
    ],
  },
  {
    id: 4,
    title: '3D & Immersive Web (WebGL)',
    shortTitle: '3D / Immersive',
    icon: '◎',
    description: 'Transcending flat screens. We engineer WebGL and Three.js environments that deliver profound spatial depth and unforgettable experiences.',
    details: [
      'Three.js / React Three Fiber',
      'WebGL Shaders & Effects',
      '3D Product Visualization',
      'Virtual Showrooms',
      'Interactive Data Visualization',
      'AR/VR Web Experiences',
    ],
  },
  {
    id: 5,
    title: 'Digital Strategy & Growth',
    shortTitle: 'Strategy',
    icon: '▲',
    description: 'Plotting the trajectory. Comprehensive analysis and roadmapping to ensure your platform aligns with long-term cosmic objectives.',
    details: [
      'Market & Competitor Analysis',
      'Digital Transformation Roadmaps',
      'SEO & Content Strategy',
      'Analytics & Data Strategy',
      'Growth Hacking & Experimentation',
      'Technology Consulting',
    ],
  },
  {
    id: 6,
    title: 'Performance & Maintenance',
    shortTitle: 'Performance',
    icon: '⬡',
    description: 'Keeping your digital universe running at peak velocity. Ongoing optimization, monitoring, and evolution of your platforms.',
    details: [
      'Performance Auditing',
      'Core Web Vitals Optimization',
      'Security Monitoring',
      'Ongoing Maintenance & Support',
      'Infrastructure Scaling',
      'Continuous Improvement',
    ],
  },
];

// ─── Team Members ──────────────────────────────
export const team = [
  {
    id: 1,
    name: 'Arjun Mehta',
    role: 'Founder & Creative Director',
    bio: 'Visionary designer with 12+ years crafting digital experiences for global brands. Previously led design at a Fortune 500 tech company.',
    avatar: '/images/team-arjun.jpg',
    social: { twitter: '#', linkedin: '#', dribbble: '#' },
  },
  {
    id: 2,
    name: 'Lena Kowalski',
    role: 'Lead Developer',
    bio: 'Full-stack architect obsessed with performance and elegant code. Builds systems that scale to millions while maintaining developer happiness.',
    avatar: '/images/team-lena.jpg',
    social: { twitter: '#', linkedin: '#', github: '#' },
  },
  {
    id: 3,
    name: 'Kai Nakamura',
    role: 'WebGL & 3D Artist',
    bio: 'Creative technologist bridging art and code. Specializes in real-time 3D experiences, shader programming, and immersive web environments.',
    avatar: '/images/team-kai.jpg',
    social: { twitter: '#', linkedin: '#', dribbble: '#' },
  },
  {
    id: 4,
    name: 'Sofia Rivera',
    role: 'UX Strategist',
    bio: 'Data-driven design thinker who transforms complex problems into intuitive experiences. Background in cognitive psychology and human-computer interaction.',
    avatar: '/images/team-sofia.jpg',
    social: { twitter: '#', linkedin: '#' },
  },
  {
    id: 5,
    name: 'Ethan Park',
    role: 'Motion Designer',
    bio: 'Animation specialist creating fluid, purposeful motion that guides users and elevates interfaces. Expert in GSAP, Lottie, and CSS animations.',
    avatar: '/images/team-ethan.jpg',
    social: { twitter: '#', dribbble: '#' },
  },
  {
    id: 6,
    name: 'Maya Chen',
    role: 'Brand Strategist',
    bio: 'Brand architect who crafts narratives that resonate. Combines market insight with creative vision to build identities that stand the test of time.',
    avatar: '/images/team-maya.jpg',
    social: { twitter: '#', linkedin: '#' },
  },
];

// ─── Testimonials ──────────────────────────────
export const testimonials = [
  {
    id: 1,
    quote: 'Vishnova didn\'t just build our website—they crafted an experience that fundamentally changed how our customers perceive our brand. The attention to detail is otherworldly.',
    author: 'James Chen',
    role: 'CEO, Nebula Technologies',
    avatar: '/images/testimonial-james.jpg',
  },
  {
    id: 2,
    quote: 'Working with Vishnova feels like collaborating with architects from the future. Every pixel, every animation, every interaction is intentional and extraordinary.',
    author: 'Sarah Mitchell',
    role: 'VP Design, Quantum Dynamics',
    avatar: '/images/testimonial-sarah.jpg',
  },
  {
    id: 3,
    quote: 'Our conversion rate increased by 156% after the redesign. Vishnova understands that beautiful design and business results aren\'t mutually exclusive—they\'re inseparable.',
    author: 'Marcus Void',
    role: 'Founder, Void Collective',
    avatar: '/images/testimonial-marcus.jpg',
  },
  {
    id: 4,
    quote: 'The 3D configurator Vishnova built for us is a masterpiece. Customers spend an average of 6 minutes customizing their vehicles—that\'s engagement you can\'t buy.',
    author: 'Elena Petrova',
    role: 'CMO, Stellar Automotive',
    avatar: '/images/testimonial-elena.jpg',
  },
];

// ─── Journal Articles ──────────────────────────
export const articles = [
  {
    id: 1,
    slug: 'architecting-the-quantum-web',
    title: 'Architecting the Quantum Web',
    category: 'Architecture',
    readTime: '12 min read',
    date: 'June 15, 2025',
    thumbnail: '/images/article-quantum-web.jpg',
    featured: true,
    excerpt: 'As we transition from flat interfaces to spatial computing paradigms, the structural integrity of digital spaces must evolve. We explore the architectural principles that will define the next era of the web.',
    content: `The web is evolving beyond the flat, two-dimensional paradigm we've known for decades. As spatial computing, WebXR, and immersive technologies mature, we need new architectural principles to guide our work.\n\nIn this article, we explore the emerging patterns and frameworks that will define how we build for the quantum web—a web that exists in multiple states simultaneously, adapting to context, device, and user intent in real-time.\n\n## The End of Static Layouts\n\nTraditional web layouts are fundamentally two-dimensional. Even our most creative designs are constrained by the scroll axis and viewport boundaries. But what happens when those constraints dissolve?\n\n## Principles for the Quantum Web\n\n1. **Contextual Adaptation**: Interfaces that reshape themselves based on user behavior, device capabilities, and environmental factors.\n2. **Spatial Hierarchy**: Moving beyond z-index to true depth, where content layers have meaningful spatial relationships.\n3. **Fluid State Management**: Applications that maintain coherence across multiple simultaneous states.\n4. **Progressive Immersion**: Experiences that scale from 2D to 3D seamlessly based on device capability.\n\nThe future of web architecture isn't about choosing between traditional and immersive—it's about building systems flexible enough to be both.`,
  },
  {
    id: 2,
    slug: 'optimizing-render-pipelines',
    title: 'Optimizing Render Pipelines for Immersive UI',
    category: 'Engineering',
    readTime: '8 min read',
    date: 'May 28, 2025',
    thumbnail: '/images/article-render.jpg',
    featured: false,
    excerpt: 'Techniques for maintaining 60fps across complex WebGL shader backgrounds, GSAP timelines, and DOM-heavy interfaces without compromise.',
    content: `Performance is not a feature—it's a foundation. When building immersive web experiences with WebGL backgrounds, complex GSAP animations, and rich DOM content, maintaining 60fps requires deliberate engineering.\n\n## The Performance Triangle\n\nEvery immersive web experience balances three forces:\n- **Visual Fidelity**: The quality of rendering, shaders, and animations\n- **Interactivity**: Response time to user input and smooth transitions\n- **Content Density**: The amount of DOM content, images, and data displayed\n\n## Key Optimization Strategies\n\n1. **GPU-Accelerated Compositing**: Force critical animation layers onto the GPU with transform3d and will-change.\n2. **RequestAnimationFrame Batching**: Consolidate all animation updates into a single rAF loop.\n3. **Shader Optimization**: Minimize texture lookups, use half-precision floats, and implement LOD systems.\n4. **Intersection Observer**: Only animate elements that are actually visible in the viewport.\n\nThe goal isn't to eliminate complexity—it's to manage it intelligently.`,
  },
  {
    id: 3,
    slug: 'sentient-interfaces',
    title: 'Sentient Interfaces: The Future of UX',
    category: 'Intelligence',
    readTime: '10 min read',
    date: 'May 10, 2025',
    thumbnail: '/images/article-sentient.jpg',
    featured: false,
    excerpt: 'Moving beyond reactive components to predictive, ambient interfaces that adapt to human behavior before conscious interaction occurs.',
    content: `The next evolution of user interface design isn't about making things prettier—it's about making interfaces that understand intent before it's expressed.\n\n## Beyond Reactive Design\n\nToday's interfaces wait for input. Tomorrow's interfaces will anticipate it. Through subtle behavioral analysis, ambient sensing, and machine learning, we can create experiences that feel genuinely intelligent.\n\n## Principles of Sentient Design\n\n1. **Predictive Loading**: Pre-fetching content based on likely user paths\n2. **Ambient Awareness**: Adapting to time of day, usage patterns, and emotional state\n3. **Progressive Disclosure**: Revealing complexity only when users are ready for it\n4. **Invisible Intelligence**: The best AI features are the ones users never notice\n\nThe goal is not to replace human agency but to amplify it—creating interfaces that feel like natural extensions of thought.`,
  },
  {
    id: 4,
    slug: 'typography-of-the-void',
    title: 'The Typography of the Void',
    category: 'Design',
    readTime: '6 min read',
    date: 'April 22, 2025',
    thumbnail: '/images/article-typography.jpg',
    featured: false,
    excerpt: 'Establishing visual hierarchy when designing for pure black canvases. A deep dive into how typography choices shape the feel of dark interfaces.',
    content: `Designing typography for dark interfaces is fundamentally different from light backgrounds. The void—pure black or near-black backgrounds—creates unique challenges and opportunities for typographic expression.\n\n## Weight and Luminance\n\nOn dark backgrounds, thin fonts can feel ethereal and elegant, while bold weights create powerful focal points. The key is managing the luminance contrast without creating visual fatigue.\n\n## Key Principles\n\n1. **Reduce Weight for Body Text**: What works at 400 weight on white often needs 300 on black\n2. **Increase Letter-Spacing**: Dark backgrounds make tight tracking feel cramped\n3. **Use Size for Hierarchy**: Color variations are less effective on dark backgrounds; rely on size differences\n4. **Embrace Whitespace**: On black, empty space isn't empty—it's the void, and it has presence\n\nThe void is not absence—it's potential. Typography on black is about creating constellations of meaning in an infinite canvas.`,
  },
];

// ─── Process Steps ─────────────────────────────
export const processSteps = [
  {
    id: 1,
    number: '01',
    title: 'Discovery',
    subtitle: 'Understanding the Mission',
    description: 'We immerse ourselves in your world. Through deep research, stakeholder interviews, and competitive analysis, we uncover the insights that will drive every creative decision.',
  },
  {
    id: 2,
    number: '02',
    title: 'Strategy',
    subtitle: 'Plotting the Trajectory',
    description: 'With insights in hand, we craft a comprehensive strategy that aligns your digital presence with business objectives, user needs, and technical requirements.',
  },
  {
    id: 3,
    number: '03',
    title: 'Design',
    subtitle: 'Envisioning the Universe',
    description: 'Our designers create pixel-perfect interfaces that balance aesthetic beauty with functional clarity. Every element is intentional, every interaction is purposeful.',
  },
  {
    id: 4,
    number: '04',
    title: 'Development',
    subtitle: 'Engineering Precision',
    description: 'Clean, performant, scalable code. We build with modern frameworks and best practices, ensuring your digital product is fast, accessible, and future-proof.',
  },
  {
    id: 5,
    number: '05',
    title: 'Launch & Evolve',
    subtitle: 'Into the Cosmos',
    description: 'We don\'t just launch—we orbit. Post-launch analytics, A/B testing, and iterative improvements ensure your digital experience keeps evolving.',
  },
];

// ─── Filter Categories ─────────────────────────
export const categories = [
  'All',
  'Web Design',
  'Development',
  '3D',
  'Branding',
  'SaaS',
];

// ─── Client Logos ──────────────────────────────
export const clientLogos = [
  'Nebula Technologies',
  'Quantum Dynamics',
  'Void Collective',
  'Aether Labs',
  'Stellar Automotive',
  'Prism Data Co.',
  'Horizon Ventures',
  'Apex Digital',
];

// ─── Navigation Links ──────────────────────────
export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Work', path: '/work' },
  { label: 'Studio', path: '/studio' },
  { label: 'Journal', path: '/journal' },
  { label: 'Contact', path: '/contact' },
];

// ─── Social Links ──────────────────────────────
export const socialLinks = [
  { label: 'Twitter / X', url: '#', icon: 'twitter' },
  { label: 'LinkedIn', url: '#', icon: 'linkedin' },
  { label: 'Dribbble', url: '#', icon: 'dribbble' },
  { label: 'GitHub', url: '#', icon: 'github' },
];

// ─── Contact Config ────────────────────────────
export const contactInfo = {
  email: 'hello@vishnovastudios.com',
  phone: '+1 (555) 0147',
  location: 'San Francisco, CA',
  address: 'Sector 7, Innovation Hub\nSan Francisco, CA 94102',
};

export const projectTypes = [
  'Web Development',
  'UI/UX Design',
  'Brand Identity',
  'E-commerce',
  '3D / WebGL',
  'Digital Strategy',
  'Other',
];

export const budgetRanges = [
  'Under $10K',
  '$10K - $25K',
  '$25K - $50K',
  '$50K - $100K',
  '$100K+',
  'Not Sure Yet',
];
