import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Custom hook for GSAP animations with automatic cleanup.
 * Returns a ref to attach to the container element.
 *
 * @param {Function} animationFn - Function receiving (container, gsap, ScrollTrigger)
 * @param {Array} deps - Dependency array for re-running the animation
 */
export const useGsap = (animationFn, deps = []) => {
  const containerRef = useRef(null);
  const contextRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create a GSAP context for automatic cleanup
    contextRef.current = gsap.context(() => {
      animationFn(containerRef.current, gsap, ScrollTrigger);
    }, containerRef);

    return () => {
      if (contextRef.current) {
        contextRef.current.revert();
      }
    };
  }, deps);

  return containerRef;
};

export default useGsap;
