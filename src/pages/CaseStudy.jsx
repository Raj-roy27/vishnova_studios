import { useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useGsap } from '../hooks/useGsap';
import SectionLabel from '../components/ui/SectionLabel';
import MagneticButton from '../components/effects/MagneticButton';
import { projects } from '../utils/data';
import { fadeInUp, animateCounter } from '../utils/animations';

const CaseStudy = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  // Find current project
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  // Redirect if project not found
  useEffect(() => {
    if (!project) {
      navigate('/work');
    }
  }, [project, navigate]);

  // Find next/prev projects
  const prevProject = projects[projectIndex - 1] || projects[projects.length - 1];
  const nextProject = projects[projectIndex + 1] || projects[0];

  // Animate metrics on mount
  useGsap((container) => {
    if (!project) return;
    
    // Animate stats
    const counters = container.querySelectorAll('.metric-number');
    counters.forEach((counter) => {
      const target = counter.getAttribute('data-target');
      animateCounter(counter, target, {
        suffix: target.replace(/[0-9.]/g, ''),
        scrollTrigger: {
          trigger: counter,
          start: 'top 85%',
        },
      });
    });

    // Fade in text blocks
    fadeInUp(container.querySelectorAll('.animate-block'), {
      stagger: 0.15,
      scrollTrigger: {
        trigger: '.case-content',
        start: 'top 80%',
      },
    });
  }, [slug]);

  if (!project) return null;

  return (
    <div className="w-full pt-32 pb-24">
      {/* ─── HERO SECTION ──────────────────────── */}
      <section className="relative mb-20 overflow-hidden">
        {/* Colorful glow based on project colors */}
        <div
          className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: project.color || '#8B00FF' }}
        />

        <div className="section-container relative z-10 max-w-4xl text-center">
          <SectionLabel className="mb-6 mx-auto">{project.category}</SectionLabel>
          
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8">
            {project.title}
          </h1>

          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-16">
            {project.description}
          </p>

          {/* Project Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl bg-surface/30 border border-white/5 text-left">
            <div>
              <span className="font-label text-[10px] tracking-widest text-white/40 uppercase block mb-1">CLIENT</span>
              <span className="font-bold text-white text-sm md:text-base">{project.client}</span>
            </div>
            <div>
              <span className="font-label text-[10px] tracking-widest text-white/40 uppercase block mb-1">ROLE</span>
              <span className="font-bold text-white text-sm md:text-base">{project.role}</span>
            </div>
            <div>
              <span className="font-label text-[10px] tracking-widest text-white/40 uppercase block mb-1">YEAR</span>
              <span className="font-bold text-white text-sm md:text-base">{project.year}</span>
            </div>
            <div>
              <span className="font-label text-[10px] tracking-widest text-white/40 uppercase block mb-1">TECH STACK</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-1.5 py-0.5 rounded bg-white/5 text-white/60 text-[9px] font-mono border border-white/5">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CASE STUDY CONTENT ───────────────── */}
      <section className="case-content py-12 relative z-10 bg-cosmic-black">
        <div className="section-container max-w-4xl">
          {/* Challenge and Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div className="animate-block">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-6 border-l-2 border-violet pl-4">
                The Challenge
              </h2>
              <p className="text-white/60 text-sm md:text-base leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="animate-block">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-6 border-l-2 border-cyan pl-4">
                The Solution
              </h2>
              <p className="text-white/60 text-sm md:text-base leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Results/Metrics */}
          <div className="py-16 border-t border-b border-white/5 mb-20 animate-block">
            <h2 className="font-display text-3xl font-bold text-center text-white mb-12">
              Impact & Results
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {project.results.map((res, i) => (
                <div key={i}>
                  <div
                    ref={(el) => {} }
                    className="metric-number font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-gradient bg-gradient-to-r from-violet to-cyan mb-2"
                    data-target={res.metric}
                  >
                    0
                  </div>
                  <div className="text-xs text-white/50">{res.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Next/Prev Navigation */}
          <div className="flex justify-between items-center border-t border-white/5 pt-12">
            <Link
              to={`/work/${prevProject.slug}`}
              className="group flex flex-col items-start gap-1"
            >
              <span className="font-label text-xxs tracking-widest text-white/30 uppercase">PREVIOUS</span>
              <span className="font-display font-bold text-white group-hover:text-cyan transition-colors duration-300">
                ← {prevProject.title}
              </span>
            </Link>

            <Link
              to={`/work/${nextProject.slug}`}
              className="group flex flex-col items-end gap-1"
            >
              <span className="font-label text-xxs tracking-widest text-white/30 uppercase">NEXT</span>
              <span className="font-display font-bold text-white group-hover:text-cyan transition-colors duration-300">
                {nextProject.title} →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudy;
