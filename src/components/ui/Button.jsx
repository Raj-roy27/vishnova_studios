import { Link } from 'react-router-dom';

/**
 * Vishnova button component with multiple variants and magnetic-ready styling.
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  onClick,
  className = '',
  icon,
  disabled = false,
  type = 'button',
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const variantClasses = {
    primary: 'btn-primary',
    outline: 'btn-outline',
    ghost: 'text-white/60 hover:text-white transition-colors duration-300',
  };

  const classes = `${variantClasses[variant]} ${sizeClasses[size]} font-display font-semibold ${
    disabled ? 'opacity-50 cursor-not-allowed' : ''
  } ${className}`;

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
      </span>
    </>
  );

  // Router Link
  if (to) {
    return (
      <Link to={to} className={`group ${classes}`} {...props}>
        {content}
      </Link>
    );
  }

  // External Link
  if (href) {
    return (
      <a href={href} className={`group ${classes}`} target="_blank" rel="noopener noreferrer" {...props}>
        {content}
      </a>
    );
  }

  // Button
  return (
    <button type={type} onClick={onClick} className={`group ${classes}`} disabled={disabled} {...props}>
      {content}
    </button>
  );
};

export default Button;
