import { ArrowRight, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CaseStudyCard } from '../components/case-studies/CaseStudyCard';
import { Container } from '../components/common/Container';
import { CTASection } from '../components/common/CTASection';
import { PageHero } from '../components/common/PageHero';
import { useTheme } from '../context/ThemeContext';
import { caseStudies, caseStudiesPageContent } from '../data/caseStudies';

export function CaseStudiesPage() {
  const { isModern, theme } = useTheme();
  const linkWithTheme = (to) => `${to}?design=${theme}`;

  if (!isModern) {
    /* =========================================================================
       DESIGN B — STRATEGIC EDITORIAL (Horizontal Editorial Rows)
       ========================================================================= */
    return (
      <>
        <PageHero
          eyebrow={caseStudiesPageContent.eyebrow}
          title={caseStudiesPageContent.headline}
          description={caseStudiesPageContent.subheadline}
        />

        <section className="py-12 md:py-16">
          <Container>
            <div
              role="note"
              className="mb-10 p-4 md:p-5 border border-[var(--color-accent)]/50 bg-[var(--color-surface-alt)] rounded-lg flex items-start gap-3"
            >
              <Info className="w-5 h-5 text-[var(--color-accent-strong)] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {caseStudiesPageContent.governanceNotice}
              </p>
            </div>

            <div className="space-y-8">
              {caseStudies.map((study) => {
                const detailUrl = `/case-studies/${study.slug}?design=${theme}`;
                return (
                  <article
                    key={study.slug}
                    className="group grid lg:grid-cols-12 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] rounded-lg shadow-[var(--shadow-card)] hover:border-[var(--color-primary)] transition-colors"
                  >
                    <Link
                      to={detailUrl}
                      className="lg:col-span-5 aspect-[16/10] lg:aspect-auto overflow-hidden bg-[var(--color-surface-alt)]"
                    >
                      <img
                        src={study.image}
                        alt={study.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>

                    <div className="lg:col-span-7 p-7 md:p-9 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-[var(--color-surface-alt)] text-[var(--color-primary)] border border-[var(--color-border)] text-[11px] font-semibold uppercase tracking-wider">
                            {study.sector}
                          </span>
                          <span className="text-xs text-[var(--color-muted)]">{study.statusLabel}</span>
                        </div>

                        <h2 className="text-2xl md:text-3xl font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                          <Link to={detailUrl} className="hover:underline underline-offset-4">
                            {study.title}
                          </Link>
                        </h2>

                        <p className="mt-3 text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                          <strong className="text-[var(--color-text)]">Challenge:</strong>{' '}
                          {study.challengeSummary}
                        </p>
                        <p className="mt-2 text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                          <strong className="text-[var(--color-text)]">Approach:</strong>{' '}
                          {study.approachSummary}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[var(--color-border)] flex items-center justify-between">
                        <span className="text-xs text-[var(--color-muted)]">{study.clientDescriptor}</span>
                        <Link
                          to={detailUrl}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent-strong)]"
                        >
                          <span>Read Case Study</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </Container>
        </section>

        <CTASection
          headline="Facing a similar benefits challenge?"
          body="Let’s review your current plan design, renewal outlook, and compliance posture together."
          primaryLabel="Discuss Your Benefits Program"
          primaryTo={linkWithTheme('/contact')}
        />
      </>
    );
  }

  /* =========================================================================
     DESIGN A — MODERN PEOPLE-FIRST
     ========================================================================= */
  return (
    <>
      <PageHero
        eyebrow={caseStudiesPageContent.eyebrow}
        title={caseStudiesPageContent.headline}
        description={caseStudiesPageContent.subheadline}
      />

      <section className="py-12 md:py-16">
        <Container>
          <div
            role="note"
            className="mb-10 p-4 md:p-5 border border-[var(--color-accent)]/50 bg-[var(--color-surface-alt)] rounded-2xl flex items-start gap-3"
          >
            <Info className="w-5 h-5 text-[var(--color-accent-strong)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              {caseStudiesPageContent.governanceNotice}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        headline="Facing a similar benefits challenge?"
        body="Let’s review your current plan design, renewal outlook, and compliance posture together."
        primaryLabel="Discuss Your Benefits Program"
        primaryTo={linkWithTheme('/contact')}
      />
    </>
  );
}
