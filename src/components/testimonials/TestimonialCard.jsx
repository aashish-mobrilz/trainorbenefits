import { Quote } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export function TestimonialCard({ item }) {
  const { isModern } = useTheme();

  return (
    <article
      className={`h-full flex flex-col justify-between border bg-[var(--color-surface)] p-6 md:p-7 shadow-[var(--shadow-card)] transition-all duration-200 ${
        isModern
          ? 'rounded-2xl border-[var(--color-border)] hover:shadow-[var(--shadow-elevated)]'
          : 'rounded-lg border-[var(--color-border)] hover:border-[var(--color-primary)]/60'
      } ${
        item.featured
          ? isModern
            ? 'bg-gradient-to-br from-[var(--color-primary-soft)]/55 via-white to-white border-[var(--color-primary)]/30'
            : 'bg-[var(--color-surface-alt)]/60 border-[var(--color-primary)]/40'
          : ''
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
              isModern
                ? 'rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                : 'rounded bg-[var(--color-surface-alt)] text-[var(--color-primary)] border border-[var(--color-border)]'
            }`}
          >
            {item.sector}
          </span>
          <span className="text-[11px] font-medium text-[var(--color-muted)]">
            {item.statusLabel}
          </span>
        </div>

        <Quote className="w-6 h-6 text-[var(--color-accent)] mb-3" aria-hidden="true" />
        <blockquote className="text-base md:text-lg text-[var(--color-text)] leading-relaxed">
          “{item.quote}”
        </blockquote>
      </div>

      <footer className="mt-6 pt-4 border-t border-[var(--color-border)]">
        <p className="text-sm font-semibold text-[var(--color-text)]">{item.attributionName}</p>
        <p className="text-xs text-[var(--color-muted)] mt-0.5">{item.attributionRole}</p>
      </footer>
    </article>
  );
}
