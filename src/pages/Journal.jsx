import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGsap } from '../hooks/useGsap';
import SectionLabel from '../components/ui/SectionLabel';
import GlassCard from '../components/ui/GlassCard';
import MagneticButton from '../components/effects/MagneticButton';
import { articles } from '../utils/data';
import { staggerReveal } from '../utils/animations';

const Journal = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Categorize blog articles
  const categories = ['All', 'Architecture', 'Engineering', 'Intelligence', 'Design'];

  // Filtering
  const filteredArticles = activeCategory === 'All'
    ? articles
    : articles.filter(art => art.category.toLowerCase() === activeCategory.toLowerCase());

  // Stagger reveal listing
  useGsap((container) => {
    staggerReveal(container, '.journal-card', {
      scrollTrigger: {
        trigger: '.journal-grid',
        start: 'top 80%',
      }
    });
  }, [activeCategory]);

  // Featured article is the first featured one
  const featuredArticle = articles.find(art => art.featured) || articles[0];
  const regularArticles = filteredArticles.filter(art => art.id !== featuredArticle.id || activeCategory !== 'All');

  return (
    <div className="w-full pt-32 pb-24">
      {/* ─── HERO SECTION ──────────────────────── */}
      <section className="mb-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-80 h-80 bg-violet/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3 pointer-events-none" />
        
        <div className="section-container text-center max-w-4xl">
          <SectionLabel className="mb-6 mx-auto">VISHNOVA JOURNAL</SectionLabel>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8">
            Cosmic <span className="text-gradient bg-gradient-to-r from-violet to-cyan">Insights</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Deep dives into web architecture, design strategy, creative intelligence, and 
            the evolution of immersive web experience technologies.
          </p>
        </div>
      </section>

      {/* ─── FEATURED POST (Only show on 'All' or if it matches category) ─── */}
      {activeCategory === 'All' && featuredArticle && (
        <section className="mb-20 relative z-10">
          <div className="section-container">
            <Link to={`/journal/${featuredArticle.slug}`} className="block group">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 rounded-2xl bg-surface/30 border border-white/5 group-hover:border-violet/20 transition-all duration-500">
                
                {/* Visual placeholder */}
                <div className="lg:col-span-7 aspect-[16/10] rounded-xl overflow-hidden bg-surface-elevated relative">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-violet/20 via-surface to-cyan/20">
                    <span className="font-display font-extrabold text-white/5 text-5xl md:text-8xl">FEATURED</span>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-label text-xxs tracking-widest text-cyan uppercase">{featuredArticle.category}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="text-xs text-white/40">{featuredArticle.readTime}</span>
                  </div>

                  <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-4 group-hover:text-cyan transition-colors duration-300">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-sm text-white/60 leading-relaxed mb-6">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="flex items-center gap-2 text-xs font-semibold text-white group-hover:text-cyan transition-colors duration-300">
                    Read Article <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>

              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ─── FILTER BAR ────────────────────────── */}
      <section className="mb-12 relative z-10 border-t border-white/5 pt-12">
        <div className="section-container flex flex-wrap items-center justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-violet to-cyan border-transparent text-white shadow-glow-violet'
                  : 'bg-surface/40 border-white/5 text-white/50 hover:border-white/10 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* ─── JOURNAL ARTICLES GRID ─────────────── */}
      <section className="py-8 relative z-10">
        <div className="section-container">
          <div className="journal-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((art) => (
              <div key={art.id} className="journal-card group cursor-pointer">
                <Link to={`/journal/${art.slug}`} className="block">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-6 border border-white/5 group-hover:border-violet/20 transition-all duration-500 bg-surface">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-surface to-cosmic-black">
                      <span className="font-display font-bold text-white/10 text-xl">{art.category}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-label text-xxs tracking-widest text-cyan uppercase">{art.category}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                    <span className="text-xxs text-white/40">{art.readTime}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-cyan transition-colors duration-300">
                    {art.title}
                  </h3>

                  <p className="text-xs text-white/50 leading-relaxed mb-4 line-clamp-3">
                    {art.excerpt}
                  </p>

                  <span className="font-label text-xxs tracking-widest text-white/40 uppercase block mb-1">
                    {art.date}
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Journal;
