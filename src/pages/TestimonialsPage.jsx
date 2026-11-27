import { Info, Quote } from 'lucide-react';
import { Container } from '../components/common/Container';
import { CTASection } from '../components/common/CTASection';
import { PageHero } from '../components/common/PageHero';
import { TestimonialCard } from '../components/testimonials/TestimonialCard';
import { useTheme } from '../context/ThemeContext';
import { testimonialPlaceholders, testimonialsPageContent } from '../data/testimonials';

export function TestimonialsPage() {
  const { isModern, theme } = useTheme();
  const linkWithTheme = (to) => `${to}?design=${theme}`;
  const featured = testimonialPlaceholders.find((t) => t.featured);
  const others = testimonialPlaceholders.filter((t) => !t.featured);

  if (!isModern) {
    /* =========================================================================
       DESIGN B — STRATEGIC EDITORIAL (Full-Width Quote Masthead + 2-Col Editorial List)
       ========================================================================= */
    return (
      <>
        <PageHero
          eyebrow={testimonialsPageContent.eyebrow}
          title={testimonialsPageContent.headline}
          description={testimonialsPageContent.subheadline}
        />

        <section className="py-12 md:py-16">
          <Container>
            <div
              role="note"
              className="mb-10 p-4 md:p-5 border border-[var(--color-accent)]/50 bg-[var(--color-surface-alt)] rounded-lg flex items-start gap-3"
            >
              <Info className="w-5 h-5 text-[var(--color-accent-strong)] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {testimonialsPageContent.governanceNotice}
              </p>
            </div>

            {featured && (
              <blockquote className="mb-12 p-8 md:p-12 border-l-4 border-[var(--color-primary)] bg-[var(--color-surface)] border-y border-r border-y-[var(--color-border)] border-r-[var(--color-border)] rounded-r-lg shadow-[var(--shadow-card)]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-strong)]">
                    Featured • {featured.sector}
                  </span>
                  <span className="text-xs text-[var(--color-muted)]">{featured.statusLabel}</span>
                </div>
                <Quote className="w-8 h-8 text-[var(--color-accent)] mb-4" aria-hidden="true" />
                <p className="font-[var(--font-heading)] text-2xl md:text-3xl leading-snug text-[var(--color-text)]">
                  “{featured.quote}”
                </p>
                <footer className="mt-6 pt-4 border-t border-[var(--color-border)]">
                  <p className="text-base font-semibold text-[var(--color-text)]">{featured.attributionName}</p>
                  <p className="text-xs text-[var(--color-muted)] mt-0.5">{featured.attributionRole}</p>
                </footer>
              </blockquote>
            )}

            <div className="grid gap-8 md:grid-cols-2">
              {others.map((item) => (
                <TestimonialCard key={item.id} item={item} />
              ))}
            </div>
          </Container>
        </section>

        <CTASection
          headline="Ready to experience a more transparent benefits partnership?"
          body="Start a straightforward conversation with Trainor Benefit Solutions about your Florida workforce."
          primaryLabel="Start a Conversation"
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
        eyebrow={testimonialsPageContent.eyebrow}
        title={testimonialsPageContent.headline}
        description={testimonialsPageContent.subheadline}
      />

      <section className="py-12 md:py-16">
        <Container>
          <div
            role="note"
            className="mb-10 p-4 md:p-5 border border-[var(--color-accent)]/50 bg-[var(--color-surface-alt)] rounded-2xl flex items-start gap-3"
          >
            <Info className="w-5 h-5 text-[var(--color-accent-strong)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              {testimonialsPageContent.governanceNotice}
            </p>
          </div>

          {featured && (
            <div className="mb-10">
              <TestimonialCard item={featured} />
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-3">
            {others.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        headline="Ready to experience a more transparent benefits partnership?"
        body="Start a straightforward conversation with Trainor Benefit Solutions about your Florida workforce."
        primaryLabel="Start a Conversation"
        primaryTo={linkWithTheme('/contact')}
      />
    </>
  );
}
