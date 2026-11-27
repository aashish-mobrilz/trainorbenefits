import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { IconByName } from '../common/IconByName';

export function ServiceCard({ service, compact = false }) {
  const { isModern, theme } = useTheme();
  const target = `/services?design=${theme}#${service.id}`;

  return (
    <article
      className={`group min-w-0 h-full flex flex-col justify-between transition-all duration-200 bg-[var(--color-surface)] border border-[var(--color-border)] ${
        isModern
          ? 'rounded-2xl p-6 md:p-7 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5'
          : 'rounded-lg p-6 md:p-7 shadow-[var(--shadow-card)] hover:border-[var(--color-primary)]'
      }`}
    >
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div
            className={`w-11 h-11 flex items-center justify-center ${
              isModern
                ? 'rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                : 'rounded-md bg-[var(--color-surface-alt)] text-[var(--color-primary)] border border-[var(--color-border)]'
            }`}
          >
            <IconByName name={service.icon} className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold tracking-widest text-[var(--color-muted)]">
            {service.number}
          </span>
        </div>

        <h3
          className={`text-xl font-semibold transition-colors ${
            isModern
              ? 'text-[var(--color-primary)] group-hover:text-[var(--color-primary-strong)] leading-snug md:min-h-[3.3rem] line-clamp-2'
              : 'text-[var(--color-text)] group-hover:text-[var(--color-primary)]'
          }`}
        >
          {service.title}
        </h3>

        <p
          className={`mt-2.5 text-sm md:text-base leading-relaxed ${
            isModern
              ? 'font-normal text-[var(--color-text-secondary)] line-clamp-3'
              : 'font-medium text-[var(--color-primary)] leading-snug'
          }`}
        >
          {service.benefitStatement}
        </p>

        {!compact && (
          <>
            <p className="mt-3 text-sm text-[var(--color-text-secondary)] leading-relaxed">
              {service.shortSummary}
            </p>
            <ul className="mt-4 space-y-2">
              {service.activities.map((activity) => (
                <li
                  key={activity}
                  className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--color-border)] min-w-0">
        <Link
          to={target}
          className={`inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent-strong)] transition ${
            isModern ? 'max-w-full min-w-0' : ''
          }`}
        >
          <span className={isModern ? 'truncate min-w-0' : ''}>Explore {service.title}</span>
          <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
