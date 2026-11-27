import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

export function Button({
  children,
  to,
  href,
  external = false,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  onClick,
  ...props
}) {
  const { isModern } = useTheme();

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm md:text-base',
    lg: 'px-6 py-3 text-sm md:text-base',
  }[size];

  const radiusClass = isModern ? 'rounded-full' : 'rounded-md';

  const variantStyles = {
    primary:
      'bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:bg-[var(--color-primary-strong)] shadow-sm',
    accent:
      'bg-[var(--color-accent)] text-[var(--color-on-accent)] hover:bg-[var(--color-accent-strong)] shadow-sm',
    secondary:
      'bg-[var(--color-surface)] text-[var(--color-primary)] border border-[var(--color-border-strong)] hover:bg-[var(--color-primary-soft)]',
    outlineLight:
      'bg-transparent text-white border border-white/50 hover:bg-white/10',
    ghost:
      'bg-transparent text-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] px-3',
  }[variant];

  const base = `inline-flex items-center justify-center gap-2 font-semibold max-w-full text-center whitespace-normal sm:whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer select-none ${sizeClasses} ${radiusClass} ${variantStyles} ${className}`;

  if (to) {
    return (
      <Link to={to} className={base} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={base}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={base} {...props}>
      {children}
    </button>
  );
}
