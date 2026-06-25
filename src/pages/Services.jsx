import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGsap } from '../hooks/useGsap';
import SectionLabel from '../components/ui/SectionLabel';
import GlassCard from '../components/ui/GlassCard';
import MagneticButton from '../components/effects/MagneticButton';
import { services, processSteps } from '../utils/data';
import { fadeInUp, staggerReveal } from '../utils/animations';

const Services = () => {
  const containerRef = useRef(null);
  const timelineRef = useRef(null);

  // Animate service cards on scroll
  useGsap((container) => {
    staggerReveal(container, '.detailed-service-card', {
      scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 80%',
      }
    });
  }, []);

  // Animating the steps
  useGsap((container) => {
    staggerReveal(container, '.process-timeline-card', {
      scrollTrigger: {
        trigger: '.process-timeline-grid',
        start: 'top 80%',
      }
    });
  }, []);

  return (
    <div ref={containerRef} className="w-full pt-32 pb-24">
      {/* ─── HERO SECTION ──────────────────────── */}
      <section className="relative mb-24 overflow-hidden">
        {/* Glow orbs */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-violet/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        
        <div className="section-container relative z-10 text-center max-w-4xl">
          <SectionLabel className="mb-6 mx-auto">OUR CAPABILITIES</SectionLabel>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            Architecting <br />
            <span className="text-gradient bg-gradient-to-r from-violet to-cyan">
              Extraordinary Experiences
            </span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto">
            We operate at the intersection of design mastery and engineering precision. Discover 
            how we craft custom digital universes designed to elevate your brand.
          </p>
        </div>
      </section>

      {/* ─── DETAILED SERVICES GRID ────────────── */}
      <section className="py-12 relative z-10 bg-cosmic-black">
        <div className="section-container">
          <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <GlassCard
                key={service.id}
                className="detailed-service-card p-8 flex flex-col h-full hover:shadow-2xl"
                glowColor={idx % 2 === 0 ? 'violet' : 'cyan'}
              >
                <div className="text-4xl mb-6 text-cyan">{service.icon}</div>
                <h3 className="font-display text-2xl font-bold mb-4 text-white">
                  {service.title}
                </h3>
                <p className="text-sm text-white/60 mb-8 flex-grow leading-relaxed">
                  {service.description}
                </p>
                
                {/* Tech stack/details list */}
                <div className="border-t border-white/5 pt-6 mt-auto">
                  <h4 className="font-label text-xxs tracking-widest text-white/40 uppercase mb-4">
                    SPECIALTIES
                  </h4>
                  <ul className="text-xs text-white/50 space-y-3">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan/80 shadow-glow-cyan" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS TIMELINE ──────────────────── */}
      <section ref={timelineRef} className="py-24 border-t border-white/5 relative z-10 bg-cosmic-black mt-20">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <SectionLabel className="mb-4">THE COSMOLOGY</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Our Development Journey
            </h2>
            <p className="text-white/60 text-base">
              A structured, transparent methodology ensures we align every detail with 
              your vision and goals, guiding you from concept to launch.
            </p>
          </div>

          <div className="process-timeline-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.id}
                className="process-timeline-card p-6 rounded-2xl bg-surface/30 border border-white/5 flex flex-col justify-between"
              >
                <div>
                  <div className="font-display text-4xl font-extrabold text-violet mb-6">{step.number}</div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">{step.title}</h3>
                  <div className="font-label text-xxs tracking-widest text-cyan mb-4 uppercase">{step.subtitle}</div>
                  <p className="text-xs text-white/50 leading-relaxed">{step.description}</p>
                </div>
                <div className="w-full h-[2px] bg-white/5 mt-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 bottom-0 w-1/3 bg-gradient-to-r from-violet to-cyan" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CALL TO ACTION ────────────────────── */}
      <section className="py-24 border-t border-white/5 relative z-10 bg-gradient-to-b from-cosmic-black to-surface/40">
        <div className="section-container max-w-4xl text-center">
          <SectionLabel className="mb-4">START YOUR TRANSFORMATION</SectionLabel>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mb-8">
            Ready to Build Your Digital Universe?
          </h2>
          <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto">
            Collaborate with our team of elite developers and designers to launch a 
            dynamic, high-performance web experience.
          </p>

          <div className="flex justify-center">
            <MagneticButton strength={0.15}>
              <Link to="/contact" className="btn-primary px-8 py-4 text-sm font-semibold tracking-wider uppercase">
                Initiate Project Connection →
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
