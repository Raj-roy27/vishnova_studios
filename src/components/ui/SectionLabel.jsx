/**
 * Section label badge with glowing dot — matches the reference design pattern.
 * Example: ● SELECTED WORKS, ● OUR SERVICES
 */
const SectionLabel = ({ children, className = '' }) => {
  return (
    <div className={`section-label ${className}`}>
      {children}
    </div>
  );
};

export default SectionLabel;
