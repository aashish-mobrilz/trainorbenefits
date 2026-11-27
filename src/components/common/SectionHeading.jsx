import { useTheme } from '../../context/ThemeContext';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const { isModern } = useTheme();
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl';

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.14em] mb-3 ${
            isModern
              ? 'inline-flex items-center px-3 py-1 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
              : 'text-[var(--color-accent-strong)]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[var(--color-text)]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
