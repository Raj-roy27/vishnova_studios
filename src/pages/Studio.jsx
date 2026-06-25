import { useGsap } from '../hooks/useGsap';
import SectionLabel from '../components/ui/SectionLabel';
import GlassCard from '../components/ui/GlassCard';
import { team } from '../utils/data';
import { fadeInUp, staggerReveal } from '../utils/animations';

const Studio = () => {
  // Animate values
  useGsap((container) => {
    staggerReveal(container, '.value-card', {
      scrollTrigger: {
        trigger: '.values-section',
        start: 'top 80%',
      }
    });
  }, []);

  // Animate team cards
  useGsap((container) => {
    staggerReveal(container, '.team-card', {
      scrollTrigger: {
        trigger: '.team-section',
        start: 'top 80%',
      }
    });
  }, []);

  return (
    <div className="w-full pt-32 pb-24">
      {/* ─── HERO SECTION ──────────────────────── */}
      <section className="relative mb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-violet/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        
        <div className="section-container relative z-10 text-center max-w-4xl">
          <SectionLabel className="mb-6 mx-auto">ABOUT VISHNOVA</SectionLabel>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8">
            Beyond the <br />
            <span className="text-gradient bg-gradient-to-r from-violet to-cyan">
              Event Horizon
            </span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            We are a collective of developers, designers, and creative artists. We don't just 
            build websites; we build the future of digital expression.
          </p>
        </div>
      </section>

      {/* ─── MANIFESTO SECTION ─────────────────── */}
      <section className="py-12 relative z-10 bg-cosmic-black">
        <div className="section-container max-w-3xl">
          <div className="p-8 md:p-12 rounded-2xl bg-surface/30 border border-white/5 relative">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-6">
              Our Cosmic Manifesto
            </h2>
            <p className="text-white/70 text-sm md:text-base leading-relaxed mb-6">
              At Vishnova Studios, we believe that the digital medium is an infinite canvas. Most agencies 
              design within boundaries—we define them. Our mission is to merge structural integrity with 
              cinematic visual art, ensuring every platform we deploy is a masterpiece.
            </p>
            <p className="text-white/70 text-sm md:text-base leading-relaxed">
              We leverage cutting-edge technologies, GPU-accelerated motion systems, and 
              bespoke design principles to craft premium environments. We are curious, bold, 
              and driven by an insatiable hunger for perfection.
            </p>
          </div>
        </div>
      </section>

      {/* ─── MISSION & VALUES SECTION ──────────── */}
      <section className="values-section py-24 relative z-10 bg-cosmic-black">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <SectionLabel className="mb-4">VALUES</SectionLabel>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              The Cosmic Laws We Live By
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Visionary Aesthetics', icon: '✦', desc: 'Every detail, pixel, and line of code must work together to create breathtaking digital realities.' },
              { title: 'Elite Performance', icon: '⚡', desc: 'No compromise on speed. We optimize every asset and asset delivery for immediate loads.' },
              { title: 'Human Integrity', icon: '♥', desc: 'Technology must serve humanity. We design user-centric flows that feel natural and intuitive.' }
            ].map((val, idx) => (
              <GlassCard
                key={idx}
                className="value-card p-8 text-center flex flex-col items-center"
                glowColor={idx % 2 === 0 ? 'violet' : 'cyan'}
              >
                <div className="text-4xl mb-6 text-cyan">{val.icon}</div>
                <h3 className="font-display text-xl font-bold text-white mb-4">{val.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{val.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TEAM SECTION ──────────────────────── */}
      <section className="team-section py-24 border-t border-white/5 relative z-10 bg-cosmic-black">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <SectionLabel className="mb-4">CREATIVE CREW</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Meet the Architects
            </h2>
            <p className="text-white/60 text-base">
              A highly specialized crew of developers, motion designers, and strategists.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.id}
                className="team-card group relative p-6 rounded-2xl bg-surface/30 border border-white/5 overflow-hidden transition-all duration-500 hover:border-violet/20"
              >
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-6 bg-surface-elevated">
                  {/* Photo Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-violet/20 to-cyan/20">
                    <div className="text-5xl font-display font-bold text-white/20">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan transition-colors duration-300">
                    {member.name}
                  </h3>
                  <div className="font-label text-xxs tracking-widest text-violet uppercase mb-4">
                    {member.role}
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed line-clamp-3">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CLIENT SCROLLING MARQUEE ──────────── */}
      <section className="py-24 border-t border-white/5 relative z-10 bg-cosmic-black overflow-hidden">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <SectionLabel className="mb-4">TRUSTED BY</SectionLabel>
            <h2 className="font-display text-2xl font-bold text-white">
              Global Visionaries & Innovators
            </h2>
          </div>

          <div className="w-full flex gap-12 select-none overflow-hidden relative">
            {/* Overlay Gradients */}
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-cosmic-black to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-cosmic-black to-transparent z-10 pointer-events-none" />

            <div className="flex shrink-0 justify-around min-w-full gap-12 animate-marquee py-2">
              {['Nebula Tech', 'Quantum Dynamics', 'Void Commerce', 'Aether Labs', 'Stellar Auto', 'Prism Data'].map((logo, idx) => (
                <div key={idx} className="font-display text-lg font-bold tracking-[0.2em] text-white/20 uppercase whitespace-nowrap">
                  ✦ {logo}
                </div>
              ))}
            </div>
            <div className="flex shrink-0 justify-around min-w-full gap-12 animate-marquee py-2" aria-hidden="true">
              {['Nebula Tech', 'Quantum Dynamics', 'Void Commerce', 'Aether Labs', 'Stellar Auto', 'Prism Data'].map((logo, idx) => (
                <div key={idx} className="font-display text-lg font-bold tracking-[0.2em] text-white/20 uppercase whitespace-nowrap">
                  ✦ {logo}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Studio;
