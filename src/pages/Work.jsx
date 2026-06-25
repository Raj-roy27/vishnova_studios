import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGsap } from '../hooks/useGsap';
import SectionLabel from '../components/ui/SectionLabel';
import GlassCard from '../components/ui/GlassCard';
import MagneticButton from '../components/effects/MagneticButton';
import { projects } from '../utils/data';
import { staggerReveal } from '../utils/animations';

const Work = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  // Extract unique categories for filtering
  const categories = ['All', 'SaaS', 'Branding', 'Web Design', 'Development', '3D'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category.toLowerCase() === activeFilter.toLowerCase());

  // Stagger reveal grid items
  useGsap((container) => {
    staggerReveal(container, '.work-card', {
      scrollTrigger: {
        trigger: '.work-grid',
        start: 'top 80%',
      }
    });
  }, [activeFilter]);

  return (
    <div className="w-full pt-32 pb-24">
      {/* ─── HERO SECTION ──────────────────────── */}
      <section className="mb-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-80 h-80 bg-violet/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3 pointer-events-none" />
        
        <div className="section-container text-center max-w-4xl">
          <SectionLabel className="mb-6 mx-auto">SELECTED PORTFOLIO</SectionLabel>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8">
            Digital <span className="text-gradient bg-gradient-to-r from-violet to-cyan">Artifacts</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Explore our curated gallery of premium designs and high-performance engineering builds. 
            Each project represents our quest for visual and technical perfection.
          </p>
        </div>
      </section>

      {/* ─── FILTER BAR ────────────────────────── */}
      <section className="mb-12 relative z-10">
        <div className="section-container flex flex-wrap items-center justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                activeFilter === category
                  ? 'bg-gradient-to-r from-violet to-cyan border-transparent text-white shadow-glow-violet'
                  : 'bg-surface/40 border-white/5 text-white/50 hover:border-white/10 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* ─── WORK GRID ─────────────────────────── */}
      <section className="py-8 relative z-10 min-h-[400px]">
        <div className="section-container">
          {filteredProjects.length > 0 ? (
            <div className="work-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
              {filteredProjects.map((project, idx) => (
                <div key={project.id} className="work-card group cursor-pointer">
                  <Link to={`/work/${project.slug}`} className="block">
                    {/* Visual Container */}
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-white/5 group-hover:border-violet/20 transition-all duration-500 bg-surface">
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-cosmic-black/90 via-cosmic-black/20 to-transparent opacity-85 group-hover:opacity-75 transition-opacity duration-500 z-10" />
                      
                      {/* Glow Behind */}
                      <div
                        className="absolute -inset-1 bg-gradient-to-r from-violet to-cyan opacity-0 group-hover:opacity-20 blur-xl transition-all duration-700 pointer-events-none rounded-2xl"
                      />

                      {/* Display Info directly if image is placeholders */}
                      <div className="absolute inset-0 flex flex-col justify-end p-8 z-20">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {project.techStack.map((tech) => (
                            <span key={tech} className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-white/40 text-[10px] tracking-wider font-mono">
                              {tech}
                            </span>
                          ))}
                        </div>
                        <span className="font-label text-xxs tracking-widest text-cyan uppercase mb-1 block">
                          {project.category}
                        </span>
                        <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white group-hover:text-cyan transition-colors duration-300">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border border-white/5 rounded-2xl bg-surface/25 max-w-lg mx-auto">
              <p className="text-white/40 font-mono text-sm">No items found matching the selected parameters.</p>
            </div>
          )}
        </div>
      </section>

      {/* ─── CONTACT CALL TO ACTION ────────────── */}
      <section className="py-24 border-t border-white/5 relative z-10 bg-gradient-to-b from-cosmic-black to-surface/40 mt-16">
        <div className="section-container max-w-4xl text-center">
          <SectionLabel className="mb-4">START A PROJECT</SectionLabel>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mb-8">
            Create Your Artifact
          </h2>
          <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto">
            Let's design and engineer a world-class digital project that stands out in the cosmos.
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

export default Work;
