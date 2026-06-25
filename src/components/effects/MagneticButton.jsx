import { useRef } from 'react';
import useMagnetic from '../../hooks/useMagnetic';

/**
 * Wrapper that adds magnetic cursor-follow effect to any child element.
 */
const MagneticButton = ({ children, className = '', strength = 0.3, ...props }) => {
  const ref = useRef(null);
  useMagnetic(ref, { strength });

  return (
    <div ref={ref} className={`inline-block ${className}`} {...props}>
      {children}
    </div>
  );
};

export default MagneticButton;
