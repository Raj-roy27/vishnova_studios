import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useGsap } from '../hooks/useGsap';
import SectionLabel from '../components/ui/SectionLabel';
import MagneticButton from '../components/effects/MagneticButton';
import { articles } from '../utils/data';
import { fadeInUp } from '../utils/animations';

const Article = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const articleIndex = articles.findIndex(art => art.slug === slug);
  const article = articles[articleIndex];

  // Redirect if not found
  useEffect(() => {
    if (!article) {
      navigate('/journal');
    }
  }, [article, navigate]);

  // Next article
  const nextArticle = articles[articleIndex + 1] || articles[0];

  // Animation on route change
  useGsap((container) => {
    if (!article) return;
    fadeInUp(container.querySelectorAll('.animate-prose'), {
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.prose-container',
        start: 'top 80%',
      }
    });
  }, [slug]);

  if (!article) return null;

  return (
    <div className="w-full pt-32 pb-24">
      {/* ─── HERO SECTION ──────────────────────── */}
      <section className="relative mb-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-violet/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        
        <div className="section-container relative z-10 max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="font-label text-xxs tracking-widest text-cyan uppercase">{article.category}</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span className="text-xs text-white/40">{article.readTime}</span>
          </div>

          <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-8 leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center justify-center gap-4">
            <div className="w-10 h-10 rounded-full bg-cyan/20 border border-cyan/50 flex items-center justify-center font-display text-white font-bold text-xs">
              V
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-white">Vishnova Editorial</div>
              <div className="text-[10px] text-white/40 uppercase tracking-wider">{article.date}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED IMAGE ───────────────────── */}
      <section className="mb-16 relative z-10">
        <div className="section-container max-w-4xl">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-surface-elevated relative border border-white/5">
            <div className="absolute inset-0 bg-gradient-to-tr from-violet/10 via-surface to-cyan/10 flex items-center justify-center">
              <span className="font-display font-extrabold text-white/5 text-4xl md:text-7xl uppercase">{article.category}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ARTICLE CONTENT ──────────────────── */}
      <section className="prose-container py-4 relative z-10 bg-cosmic-black">
        <div className="section-container max-w-3xl">
          <div className="prose prose-invert max-w-none text-white/70 text-sm md:text-base leading-relaxed space-y-8 animate-prose">
            {article.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="font-display text-2xl md:text-3xl font-bold text-white pt-6 border-b border-white/5 pb-2">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
                return (
                  <ul key={index} className="space-y-3 pl-6 list-disc">
                    {paragraph.split('\n').map((li, i) => (
                      <li key={i}>
                        {li.replace(/^[0-9.-]+\s+/, '').replace(/^-\s+/, '')}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={index}>
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Social share & Navigation */}
          <div className="flex flex-col sm:flex-row justify-between items-center border-t border-white/5 mt-16 pt-12 gap-6">
            <Link to="/journal" className="text-xs font-semibold text-white/50 hover:text-white transition-colors duration-300">
              ← Back to Journal
            </Link>

            {nextArticle && (
              <Link to={`/journal/${nextArticle.slug}`} className="group flex items-center gap-2 text-xs font-semibold text-white hover:text-cyan transition-colors duration-300">
                Next Article: {nextArticle.title} <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Article;
