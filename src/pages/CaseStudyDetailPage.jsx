import { ArrowLeft, CheckCircle2, Info } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CaseStudyCard } from '../components/case-studies/CaseStudyCard';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { CTASection } from '../components/common/CTASection';
import { useTheme } from '../context/ThemeContext';
import { caseStudies } from '../data/caseStudies';

export function CaseStudyDetailPage() {
  const { slug } = useParams();
  const { isModern, theme } = useTheme();
  const linkWithTheme = (to) => `${to}?design=${theme}`;

  const study = caseStudies.find((c) => c.slug === slug);

  if (!study) {
    return (
      <section className="py-20">
        <Container className="text-center max-w-xl">
          <h1 className="text-3xl font-semibold text-[var(--color-text)]">Case Study Not Found</h1>
          <p className="mt-3 text-[var(--color-text-secondary)]">
            The requested case study template could not be found.
          </p>
          <div className="mt-6">
            <Button to={linkWithTheme('/case-studies')} variant="primary">
              Back to Case Studies
            </Button>
          </div>
        </Container>
      </section>
    );
  }

  const related = caseStudies.filter((c) => c.slug !== study.slug).slice(0, 2);

  return (
    <>
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface-alt)] py-12 md:py-16">
        <Container>
          <Link
            to={linkWithTheme('/case-studies')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent-strong)] mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Case Studies</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span
              className={`inline-flex items-center px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                isModern
                  ? 'rounded-full bg-[var(--color-primary)] text-white'
                  : 'rounded bg-[var(--color-surface)] text-[var(--color-primary)] border border-[var(--color-border)]'
              }`}
            >
              {study.sector}
            </span>
            <span className="text-xs font-medium text-[var(--color-muted)]">{study.statusLabel}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[var(--color-text)] max-w-4xl">
            {study.title}
          </h1>
          <p className="mt-3 text-base md:text-lg text-[var(--color-text-secondary)]">
            {study.clientDescriptor}
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-8">
              <div
                className={`overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] ${
                  isModern ? 'rounded-2xl' : 'rounded-lg'
                }`}
              >
                <img
                  src={study.image}
                  alt={study.imageAlt}
                  width="1000"
                  height="625"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>

              <div
                role="note"
                className={`p-4 border border-[var(--color-accent)]/50 bg-[var(--color-surface-alt)] flex items-start gap-3 ${
                  isModern ? 'rounded-2xl' : 'rounded-lg'
                }`}
              >
                <Info className="w-5 h-5 text-[var(--color-accent-strong)] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-[var(--color-text-secondary)]">
                  This reusable template demonstrates the case-study detail structure. All client-specific
                  metrics and outcomes remain neutral placeholders until approved by the client.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold text-[var(--color-text)]">Client Context</h2>
                  <p className="mt-2 text-base text-[var(--color-text-secondary)] leading-relaxed">
                    {study.context}
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-[var(--color-text)]">The Challenge</h2>
                  <p className="mt-2 text-base text-[var(--color-text-secondary)] leading-relaxed">
                    {study.challenge}
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-[var(--color-text)]">Strategy & Approach</h2>
                  <p className="mt-2 text-base text-[var(--color-text-secondary)] leading-relaxed">
                    {study.strategy}
                  </p>
                </div>

                <div
                  className={`p-6 border border-[var(--color-primary)]/40 bg-[var(--color-primary-soft)]/40 ${
                    isModern ? 'rounded-2xl' : 'rounded-lg'
                  }`}
                >
                  <h2 className="text-xl font-semibold text-[var(--color-text)]">Outcome / Impact</h2>
                  <p className="mt-2 text-base text-[var(--color-text-secondary)] leading-relaxed">
                    {study.outcome}
                  </p>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div
                className={`p-6 border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] ${
                  isModern ? 'rounded-2xl' : 'rounded-lg'
                }`}
              >
                <h2 className="text-lg font-semibold text-[var(--color-text)]">Services Involved</h2>
                <ul className="mt-4 space-y-2.5">
                  {study.servicesInvolved.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-[var(--color-border)]">
                  <Button to={linkWithTheme('/contact')} variant="accent" className="w-full">
                    Discuss Your Benefits Program
                  </Button>
                </div>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-16 pt-12 border-t border-[var(--color-border)]">
              <h2 className="text-2xl font-semibold text-[var(--color-text)] mb-6">
                More Case Study Templates
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {related.map((item) => (
                  <CaseStudyCard key={item.slug} study={item} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      <CTASection
        headline="Ready to build a clearer strategy for your team?"
        body="Request a Benefits Reality Check to explore carrier-agnostic options for your Florida organization."
        primaryTo={linkWithTheme('/contact')}
      />
    </>
  );
}
