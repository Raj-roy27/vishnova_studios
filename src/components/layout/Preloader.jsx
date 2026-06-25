import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Animated preloader component that runs once per session.
 * Features an SVG monogram that draws and scales, then reveals "VISHNOVA"
 * before sliding the overlay panels away.
 */
const Preloader = ({ onComplete }) => {
  const [shouldRender, setShouldRender] = useState(true);
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const textRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    // Check if preloader has already run in this session
    const hasPreloaded = sessionStorage.getItem('vishnova-preloaded');
    if (hasPreloaded === 'true') {
      setShouldRender(false);
      if (onComplete) onComplete();
      return;
    }

    const path = pathRef.current;
    const text = textRef.current;
    const overlay = overlayRef.current;

    if (!path || !text || !overlay) return;

    // Get the length of the SVG path for the drawing effect
    const pathLength = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
      opacity: 1,
    });

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem('vishnova-preloaded', 'true');
        setShouldRender(false);
        if (onComplete) onComplete();
      },
    });

    // 1. Draw the monogram
    tl.to(path, {
      strokeDashoffset: 0,
      duration: 1.5,
      ease: 'power2.inOut',
    })
    // 2. Glow effect and scale
    .to(path, {
      filter: 'drop-shadow(0px 0px 12px rgba(139, 0, 255, 0.8))',
      duration: 0.5,
    })
    // 3. Reveal Vishnova text
    .to(text, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.3')
    // 4. Stagger/hold
    .to({}, { duration: 0.6 })
    // 5. Fade monogram and text out, slide container up
    .to([path, text], {
      opacity: 0,
      y: -50,
      duration: 0.6,
      ease: 'power3.in',
    })
    .to(overlay, {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
      duration: 0.8,
      ease: 'power4.inOut',
    }, '-=0.2');

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (!shouldRender) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-cosmic-black"
      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
    >
      <div ref={containerRef} className="flex flex-col items-center gap-6">
        {/* Monogram SVG */}
        <svg
          className="w-24 h-24 md:w-32 md:h-32 text-violet"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            ref={pathRef}
            d="M20 20 L50 80 L80 20 M50 80 L50 50"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0 }}
          />
        </svg>

        {/* Text Mask */}
        <div className="overflow-hidden h-10 flex items-center justify-center">
          <h1
            ref={textRef}
            className="font-display text-2xl md:text-3xl font-bold tracking-[0.3em] text-white translate-y-full opacity-0"
          >
            VISHNOVA
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
