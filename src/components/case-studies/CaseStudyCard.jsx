import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

export function CaseStudyCard({ study }) {
  const { isModern, theme } = useTheme();
  const detailUrl = `/case-studies/${study.slug}?design=${theme}`;

  return (
    <article
      className={`group h-full flex flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-all duration-200 ${
        isModern
          ? 'rounded-2xl hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5'
          : 'rounded-lg hover:border-[var(--color-primary)]'
      }`}
    >
      <Link to={detailUrl} className="block aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface-alt)]">
        <img
          src={study.image}
          alt={study.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex-1 p-6 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                isModern
                  ? 'rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                  : 'rounded bg-[var(--color-surface-alt)] text-[var(--color-primary)] border border-[var(--color-border)]'
              }`}
            >
              {study.sector}
            </span>
          </div>

          <h3 className="text-xl font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
            <Link to={detailUrl} className="hover:underline underline-offset-4">
              {study.title}
            </Link>
          </h3>

          <p className="mt-3 text-sm text-[var(--color-text-secondary)] leading-relaxed">
            <strong className="text-[var(--color-text)] font-semibold">Challenge:</strong>{' '}
            {study.challengeSummary}
          </p>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">
            <strong className="text-[var(--color-text)] font-semibold">Approach:</strong>{' '}
            {study.approachSummary}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[var(--color-border)] flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-[var(--color-muted)]">
            {study.statusLabel}
          </span>
          <Link
            to={detailUrl}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent-strong)]"
          >
            <span>View Case Study</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
