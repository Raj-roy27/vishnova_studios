import { useEffect, useCallback } from 'react';
import gsap from 'gsap';

/**
 * Custom hook for magnetic cursor-follow effect on elements.
 * Attaches magnetic behavior to the given ref element.
 *
 * @param {React.RefObject} ref - Ref to the magnetic element
 * @param {Object} options - Configuration options
 */
export const useMagnetic = (ref, options = {}) => {
  const { strength = 0.3, ease = 'power3.out', duration = 0.4 } = options;

  const handleMouseMove = useCallback(
    (e) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(ref.current, {
        x: x * strength,
        y: y * strength,
        duration,
        ease,
      });
    },
    [strength, ease, duration]
  );

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.3)',
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);
};

export default useMagnetic;
