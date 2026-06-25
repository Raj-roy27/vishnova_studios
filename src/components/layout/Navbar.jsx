import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { navLinks } from '../../utils/data';
import MagneticButton from '../effects/MagneticButton';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const menuLinksRef = useRef([]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Scroll detection for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mobile menu animation
  useEffect(() => {
    if (!mobileMenuRef.current) return;

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(mobileMenuRef.current, {
        clipPath: 'inset(0 0 0 0)',
        duration: 0.6,
        ease: 'power3.inOut',
      });
      gsap.fromTo(
        menuLinksRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, delay: 0.3, duration: 0.6, ease: 'power3.out' }
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(mobileMenuRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.5,
        ease: 'power3.inOut',
      });
    }
  }, [isOpen]);

  return (
    <>
      {/* Main Navigation */}
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cosmic-black/80 backdrop-blur-nav border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-18 md:h-22">
            {/* Logo */}
            <Link to="/" className="relative z-50">
              <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-white">
                VISHNOVA
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <MagneticButton className="hidden md:block" strength={0.2}>
                <Link
                  to="/contact"
                  className="btn-primary px-5 py-2.5 text-xs"
                >
                  <span>Start Project</span>
                  <span className="ml-1">→</span>
                </Link>
              </MagneticButton>

              {/* Hamburger */}
              <button
                className="relative z-50 lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
              >
                <span
                  className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                    isOpen ? 'rotate-45 translate-y-2' : ''
                  }`}
                />
                <span
                  className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                    isOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                    isOpen ? '-rotate-45 -translate-y-2' : ''
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Menu */}
      <div
        ref={mobileMenuRef}
        className="fixed inset-0 z-40 bg-cosmic-black/95 backdrop-blur-glass lg:hidden flex flex-col items-center justify-center"
        style={{ clipPath: 'inset(0 0 100% 0)' }}
      >
        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <NavLink
              key={link.path}
              to={link.path}
              ref={(el) => (menuLinksRef.current[i] = el)}
              className={({ isActive }) =>
                `font-display text-3xl md:text-4xl font-bold tracking-tight transition-colors duration-300 ${
                  isActive ? 'text-gradient' : 'text-white/60 hover:text-white'
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            ref={(el) => (menuLinksRef.current[navLinks.length] = el)}
            to="/contact"
            className="btn-primary mt-4 px-8 py-4 text-base"
            onClick={() => setIsOpen(false)}
          >
            <span>Start a Project →</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
