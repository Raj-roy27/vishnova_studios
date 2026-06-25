import { Link } from 'react-router-dom';
import ParticleField from '../components/effects/ParticleField';
import MagneticButton from '../components/effects/MagneticButton';
import SectionLabel from '../components/ui/SectionLabel';

const NotFound = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Particle Field */}
      <ParticleField className="absolute inset-0 z-0 pointer-events-none" />

      {/* Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10 text-center flex flex-col items-center max-w-2xl">
        <SectionLabel className="mb-6">ERROR CODE 404</SectionLabel>

        {/* Glitch-style 404 Text */}
        <h1 className="font-display text-8xl md:text-9xl font-extrabold tracking-widest text-gradient bg-gradient-to-r from-violet to-cyan mb-8 select-none">
          404
        </h1>

        <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-6">
          Lost in the Cosmos
        </h2>

        <p className="text-white/60 text-sm md:text-base mb-12 leading-relaxed">
          The coordinates you requested do not exist in this sector. You may have crossed 
          the event horizon or followed a broken cosmic link.
        </p>

        <MagneticButton strength={0.15}>
          <Link to="/" className="btn-primary px-8 py-4 text-xs font-semibold uppercase tracking-wider">
            Return to Base Orbit
          </Link>
        </MagneticButton>
      </div>
    </div>
  );
};

export default NotFound;
