/**
 * Glassmorphism card with subtle glow border on hover.
 */
const GlassCard = ({ children, className = '', glowColor = 'violet', ...props }) => {
  const glowClasses = {
    violet: 'hover:border-violet/20 hover:shadow-glow-violet',
    cyan: 'hover:border-cyan/20 hover:shadow-glow-cyan',
  };

  return (
    <div
      className={`glass-card p-6 md:p-8 ${glowClasses[glowColor] || ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
