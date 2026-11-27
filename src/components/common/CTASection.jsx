import { ArrowRight, ExternalLink } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { contactDetails } from '../../data/navigation';
import { Button } from './Button';
import { Container } from './Container';

export function CTASection({
  eyebrow = 'Take the Next Step',
  headline,
  body,
  primaryLabel = contactDetails.primaryCtaLabel,
  primaryTo = '/contact',
  secondaryLabel = 'Schedule via Calendly',
  secondaryHref = contactDetails.calendlyUrl,
}) {
  const { isModern } = useTheme();

  return (
    <section className="py-14 md:py-20">
      <Container>
        <div
          className={`relative overflow-hidden p-6 sm:p-10 md:p-12 lg:p-14 ${
            isModern
              ? 'rounded-3xl bg-[var(--color-primary)] text-white shadow-xl'
              : 'rounded-lg bg-[var(--color-primary-strong)] text-[var(--color-on-primary)] border border-[var(--color-border-strong)]'
          }`}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              {eyebrow && (
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-gold)] mb-3">
                  {eyebrow}
                </p>
              )}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white">
                {headline}
              </h2>
              {body && (
                <p className="mt-3 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
                  {body}
                </p>
              )}
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Button to={primaryTo} variant="accent" size="lg" className="w-full sm:w-auto lg:w-full">
                {primaryLabel}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              {secondaryHref && (
                <Button
                  href={secondaryHref}
                  external
                  variant="outlineLight"
                  size="md"
                  className="w-full sm:w-auto lg:w-full"
                >
                  {secondaryLabel}
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
