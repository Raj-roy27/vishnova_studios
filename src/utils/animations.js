/* ============================================
   VISHNOVA STUDIOS — GSAP ANIMATION PRESETS
   ============================================ */
import gsap from 'gsap';

/**
 * Fade in from below with optional stagger for multiple elements
 */
export const fadeInUp = (elements, options = {}) => {
  const {
    duration = 1,
    y = 60,
    stagger = 0.1,
    delay = 0,
    ease = 'power3.out',
    scrollTrigger = null,
  } = options;

  return gsap.fromTo(
    elements,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      delay,
      ease,
      scrollTrigger,
    }
  );
};

/**
 * Staggered children reveal (for grids, lists, etc.)
 */
export const staggerReveal = (container, childSelector, options = {}) => {
  const {
    duration = 0.8,
    y = 40,
    stagger = 0.15,
    delay = 0,
    ease = 'power3.out',
    scrollTrigger = null,
  } = options;

  const children = container.querySelectorAll(childSelector);

  return gsap.fromTo(
    children,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      delay,
      ease,
      scrollTrigger,
    }
  );
};

/**
 * Text split reveal - word by word animation
 */
export const textReveal = (element, options = {}) => {
  const {
    duration = 0.8,
    stagger = 0.04,
    delay = 0,
    ease = 'power3.out',
    y = 100,
    scrollTrigger = null,
  } = options;

  // Split text into words and wrap each
  const text = element.textContent;
  const words = text.split(' ');

  element.innerHTML = words
    .map(
      (word) =>
        `<span class="inline-block overflow-hidden"><span class="inline-block word-reveal">${word}</span></span>`
    )
    .join(' ');

  const wordElements = element.querySelectorAll('.word-reveal');

  return gsap.fromTo(
    wordElements,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      delay,
      ease,
      scrollTrigger,
    }
  );
};

/**
 * Parallax scroll effect
 */
export const parallaxScroll = (element, options = {}) => {
  const { speed = 0.5, direction = 'y' } = options;

  return gsap.to(element, {
    [direction]: () => `${speed * 100}px`,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });
};

/**
 * Scale in with glow effect
 */
export const scaleIn = (elements, options = {}) => {
  const {
    duration = 0.6,
    scale = 0.9,
    stagger = 0.1,
    delay = 0,
    ease = 'power3.out',
    scrollTrigger = null,
  } = options;

  return gsap.fromTo(
    elements,
    { opacity: 0, scale },
    {
      opacity: 1,
      scale: 1,
      duration,
      stagger,
      delay,
      ease,
      scrollTrigger,
    }
  );
};

/**
 * Horizontal scroll pinning setup
 */
export const horizontalPin = (container, track, options = {}) => {
  const { ease = 'none' } = options;

  const scrollWidth = track.scrollWidth - container.offsetWidth;

  return gsap.to(track, {
    x: -scrollWidth,
    ease,
    scrollTrigger: {
      trigger: container,
      start: 'top top',
      end: () => `+=${scrollWidth}`,
      pin: true,
      scrub: 1,
      anticipatePin: 1,
    },
  });
};

/**
 * Counter animation for metric numbers
 */
export const animateCounter = (element, target, options = {}) => {
  const {
    duration = 2,
    delay = 0,
    ease = 'power2.out',
    suffix = '',
    prefix = '',
    scrollTrigger = null,
  } = options;

  const obj = { value: 0 };
  const numericTarget = parseFloat(target.replace(/[^0-9.]/g, ''));

  return gsap.to(obj, {
    value: numericTarget,
    duration,
    delay,
    ease,
    scrollTrigger,
    onUpdate: () => {
      const formatted = obj.value % 1 === 0
        ? Math.round(obj.value)
        : obj.value.toFixed(1);
      element.textContent = `${prefix}${formatted}${suffix}`;
    },
  });
};
