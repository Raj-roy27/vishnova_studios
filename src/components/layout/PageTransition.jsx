import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';

/**
 * GSAP-powered page transition component.
 * Animates a violet/cyan diagonal overlay curtain on route changes.
 */
const PageTransition = ({ children }) => {
  const location = useLocation();
  const transitionRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    const curtain = transitionRef.current;
    const content = containerRef.current;

    if (!curtain || !content) return;

    // Reset scroll position on navigation
    window.scrollTo(0, 0);

    // Timeline for route entry transition
    tl.set(curtain, {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      opacity: 1,
    })
    .set(content, { opacity: 0, y: 15 })
    .to(curtain, {
      clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
      duration: 0.8,
      ease: 'power4.inOut',
    })
    .to(content, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power3.out',
    }, '-=0.4')
    .set(curtain, { opacity: 0 });

    return () => {
      tl.kill();
    };
  }, [location.pathname]);

  return (
    <div className="relative w-full">
      {/* Visual Curtain Overlay */}
      <div
        ref={transitionRef}
        className="fixed inset-0 z-[999] pointer-events-none bg-gradient-to-br from-violet via-cosmic-black to-cyan"
        style={{
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        }}
      />
      {/* Route Content Wrapper */}
      <div ref={containerRef} className="w-full">
        {children}
      </div>
    </div>
  );
};

export default PageTransition;
