import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGsap } from '../hooks/useGsap';
import ParticleField from '../components/effects/ParticleField';
import MagneticButton from '../components/effects/MagneticButton';
import SectionLabel from '../components/ui/SectionLabel';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import { projects, services, testimonials } from '../utils/data';
import { fadeInUp, staggerReveal, textReveal } from '../utils/animations';

const Home = () => {
  const heroRef = useRef(null);
  const featuredRef = useRef(null);
  const servicesRef = useRef(null);
  const testimonialsRef = useRef(null);

  // Hero animations
  useGsap((container, gsap) => {
    const title = container.querySelector('.hero-title');
    const subtitle = container.querySelector('.hero-subtitle');
    const ctas = container.querySelector('.hero-ctas');

    const tl = gsap.timeline({ delay: 0.5 });
    
    tl.fromTo(title,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
    .fromTo(subtitle,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo(ctas,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    );
  }, []);

  // Featured projects animations
  useGsap((container) => {
    staggerReveal(container, '.project-card', {
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
      }
    });
  }, []);

  // Services animations
  useGsap((container) => {
    staggerReveal(container, '.service-card', {
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
      }
    });
  }, []);

  // Testimonials animation
  useGsap((container) => {
    fadeInUp(container.querySelector('.testimonials-slider'), {
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
      }
    });
  }, []);

  return (
    <div className="w-full">
      {/* ─── HERO SECTION ──────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
      >
        {/* Background Particle Field */}
        <ParticleField className="absolute inset-0 z-0 pointer-events-none" />

        {/* Ambient Glow Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-float pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-float pointer-events-none" style={{ animationDelay: '-3s' }} />

        <div className="section-container relative z-10 text-center flex flex-col items-center">
          <SectionLabel className="mb-6 opacity-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            VISHNOVA STUDIOS 
          </SectionLabel>

          <h1 className="hero-title font-display text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 max-w-5xl leading-tight">
            Crafting Digital <br />
            <span className="text-gradient bg-gradient-to-r from-violet via-fuchsia-500 to-cyan">
              Universes
            </span>{' '}
            That Captivate
          </h1>

          <p className="hero-subtitle text-lg md:text-xl text-white/60 max-w-2xl mb-12">
            Vishnova Studios is a premium design and development agency. We engineer immersive 
            digital platforms that elevate brands, engage audiences, and transcend the ordinary.
          </p>

          <div className="hero-ctas flex flex-col sm:flex-row items-center gap-6">
            <MagneticButton strength={0.15}>
              <Link to="/work" className="btn-primary px-8 py-4 text-sm font-semibold tracking-wider uppercase">
                Explore Our Work
              </Link>
            </MagneticButton>
            <MagneticButton strength={0.15}>
              <Link to="/contact" className="btn-outline px-8 py-4 text-sm font-semibold tracking-wider uppercase">
                Start a Project
              </Link>
            </MagneticButton>
          </div>
        </div>
        
        {/* Bottom indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-40">
          {/* <span className="font-label text-xxs tracking-widest text-white/50 uppercase">SCROLL</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-4 bg-cyan animate-scroll-indicator" />
          </div> */}
        </div>
      </section>

      {/* ─── SELECTED WORKS ────────────────────── */}
      <section ref={featuredRef} className="py-24 border-t border-white/5 relative z-10 bg-cosmic-black">
        <div className="section-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <SectionLabel className="mb-4">SELECTED WORKS</SectionLabel>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
                Transcending Boundaries
              </h2>
            </div>
            <Link to="/work" className="group flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition-colors duration-300">
              View All Work <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {projects.slice(0, 4).map((project, idx) => (
              <div
                key={project.id}
                className={`project-card group cursor-pointer ${idx % 2 === 1 ? 'md:translate-y-12' : ''}`}
              >
                <Link to={`/work/${project.slug}`} className="block">
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6 border border-white/5 group-hover:border-violet/20 transition-colors duration-500 bg-surface">
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-cosmic-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500 z-10" />
                    
                    {/* Glow effect on hover */}
                    <div
                      className="absolute -inset-1 bg-gradient-to-r from-violet to-cyan opacity-0 group-hover:opacity-30 blur-xl transition-all duration-700 pointer-events-none rounded-2xl"
                      style={{ animationDelay: `${idx * 0.1}s` }}
                    />
                    
                    {/* Placeholder content if image is absent */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-surface via-surface-elevated to-cosmic-black">
                      <div className="text-center p-8">
                        <span className="font-label text-xxs tracking-widest text-white/30 uppercase mb-2 block">{project.category}</span>
                        <div className="font-display text-2xl font-bold text-white/80">{project.title}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-display text-2xl font-bold mb-2 text-white group-hover:text-cyan transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-sm text-white/50">{project.category} — {project.role}</p>
                    </div>
                    <span className="font-label text-sm text-white/30">{project.year}</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES TEASER ───────────────────── */}
      <section ref={servicesRef} className="py-24 border-t border-white/5 relative z-10 bg-cosmic-black mt-12 md:mt-24">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <SectionLabel className="mb-4">WHAT WE DO</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Engineering Cosmic Standards
            </h2>
            <p className="text-white/60 text-lg">
              We offer comprehensive digital solutions that combine cutting-edge technology 
              with premium visual aesthetics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service, index) => (
              <GlassCard
                key={service.id}
                className="service-card p-8 flex flex-col h-full"
                glowColor={index % 2 === 0 ? 'violet' : 'cyan'}
              >
                <div className="text-4xl mb-6 text-cyan">{service.icon}</div>
                <h3 className="font-display text-xl font-bold mb-4 text-white">
                  {service.title}
                </h3>
                <p className="text-sm text-white/60 mb-8 flex-grow leading-relaxed">
                  {service.description}
                </p>
                <ul className="text-xs text-white/40 space-y-2 border-t border-white/5 pt-6">
                  {service.details.slice(0, 3).map((detail, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-violet" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>

          <div className="text-center mt-12">
            <MagneticButton strength={0.1}>
              <Link to="/services" className="btn-outline px-8 py-3 text-xs uppercase tracking-wider font-semibold inline-block">
                View All Services →
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* ─── PROCESS OVERVIEW ──────────────────── */}
      <section className="py-24 border-t border-white/5 relative z-10 bg-cosmic-black">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <SectionLabel className="mb-4">OUR PATHWAY</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
              The Creative Cosmology
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: '01', title: 'Concept & Discovery', desc: 'Deep research, understanding business objectives, brand architecture, and establishing the creative trajectory.' },
              { num: '02', title: 'Design & Interaction', desc: 'Crafting high-fidelity UI systems, layouts, custom motion design, and fully responsive layouts.' },
              { num: '03', title: 'Development & Velocity', desc: 'Writing clean, semantic, performance-optimized code, integrating APIs, and deploying securely.' }
            ].map((step, i) => (
              <div key={i} className="relative p-8 rounded-2xl bg-surface/40 border border-white/5 flex flex-col justify-between min-h-[250px]">
                <div>
                  <div className="font-display text-4xl font-extrabold text-white/10 mb-6">{step.num}</div>
                  <h3 className="font-display text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{step.desc}</p>
                </div>
                <div className="w-8 h-1 bg-gradient-to-r from-violet to-cyan mt-6" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ──────────────────────── */}
      <section ref={testimonialsRef} className="py-24 border-t border-white/5 relative z-10 bg-cosmic-black">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <SectionLabel className="mb-4">TESTIMONIALS</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
              Client Insights
            </h2>
          </div>

          <div className="testimonials-slider max-w-4xl mx-auto">
            <div className="grid grid-cols-1 gap-8">
              {testimonials.slice(0, 2).map((t) => (
                <div
                  key={t.id}
                  className="p-8 md:p-12 rounded-2xl bg-surface/50 border border-white/5 relative"
                >
                  <span className="absolute top-6 left-6 text-7xl text-white/5 font-serif pointer-events-none">“</span>
                  <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 relative z-10 italic">
                    {t.quote}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-violet/30 border border-violet/50 flex items-center justify-center font-display font-bold text-white text-sm">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-white text-base">{t.author}</div>
                      <div className="text-xs text-white/50">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER / CONTACT CTA ──────────── */}
      <section className="py-24 border-t border-b border-white/5 relative z-10 bg-gradient-to-b from-cosmic-black to-surface/40">
        <div className="section-container max-w-4xl text-center">
          <SectionLabel className="mb-4">GET IN TOUCH</SectionLabel>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mb-8">
            Ready to Transcend?
          </h2>
          <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto">
            Let's build a digital universe that commands attention. Contact us today for 
            consultations, project inquiries, or collaborations.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <MagneticButton strength={0.1}>
              <Link to="/contact" className="btn-primary px-8 py-4 text-sm font-semibold tracking-wider uppercase">
                Initiate Connection →
              </Link>
            </MagneticButton>
            <MagneticButton strength={0.1}>
              <Link to="/studio" className="btn-outline px-8 py-4 text-sm font-semibold tracking-wider uppercase">
                Meet the Studio
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
