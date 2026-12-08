import { CheckCircle2 } from 'lucide-react';
import { Container } from '../components/common/Container';
import { CTASection } from '../components/common/CTASection';
import { IconByName } from '../components/common/IconByName';
import { PageHero } from '../components/common/PageHero';
import { useTheme } from '../context/ThemeContext';
import { serviceCategories, servicesOverview } from '../data/services';

export function ServicesPage() {
  const { isModern, theme } = useTheme();
  const linkWithTheme = (to) => `${to}?design=${theme}`;

  if (!isModern) {
    /* =========================================================================
       DESIGN B — STRATEGIC EDITORIAL (Structured Numbered Advisory Dossier)
       ========================================================================= */
    return (
      <>
        <PageHero
          eyebrow={servicesOverview.eyebrow}
          title={servicesOverview.headline}
          subtitle={servicesOverview.subheadline}
          description={servicesOverview.intro}
        />

        <section className="py-14 md:py-20">
          <Container>
            <div className="max-w-5xl mx-auto divide-y divide-[var(--color-border-strong)]">
              {serviceCategories.map((svc, idx) => (
                <article
                  key={svc.id}
                  id={svc.id}
                  className={idx === 0 ? 'pb-12' : 'py-12'}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--color-accent)] tabular-nums">
                      {svc.number}
                    </span>
                    <span className="h-px flex-1 bg-[var(--color-border)]" aria-hidden="true" />
                    <IconByName name={svc.icon} className="w-5 h-5 text-[var(--color-primary)]" />
                  </div>

                  <div className="grid gap-8 lg:grid-cols-12 items-center">
                    <div className="lg:col-span-7">
                      <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--color-text)]">
                        {svc.title}
                      </h2>
                      <p className="mt-3 text-lg font-medium text-[var(--color-primary)] font-[var(--font-heading)] italic">
                        {svc.benefitStatement}
                      </p>
                      <p className="mt-3 text-base text-[var(--color-text-secondary)] leading-relaxed">
                        {svc.shortSummary}
                      </p>

                      <ul className="mt-6 pt-5 border-t border-[var(--color-border)] grid sm:grid-cols-2 gap-2.5">
                        {svc.activities.map((act) => (
                          <li key={act} className="flex items-start gap-2.5 text-sm md:text-base text-[var(--color-text)]">
                            <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-1" aria-hidden="true" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-5 p-2.5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg shadow-[var(--shadow-card)]">
                      <img
                        src={svc.image}
                        alt={svc.imageAlt}
                        loading="lazy"
                        width="480"
                        height="360"
                        className="w-full aspect-[4/3] object-contain rounded"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <CTASection
          headline={servicesOverview.ctaHeadline}
          body={servicesOverview.ctaBody}
          primaryLabel={servicesOverview.ctaLabel}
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
        eyebrow={servicesOverview.eyebrow}
        title={servicesOverview.headline}
        subtitle={servicesOverview.subheadline}
        description={servicesOverview.intro}
      />

      {/* Detailed 5 Service Categories */}
      <section className="py-14 md:py-20">
        <Container>
          <div className="space-y-12 md:space-y-16">
            {serviceCategories.map((svc, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={svc.id}
                  id={svc.id}
                  className="grid gap-8 lg:grid-cols-12 lg:items-center p-6 md:p-10 border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] rounded-3xl"
                >
                  <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                        <IconByName name={svc.icon} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-strong)]">
                        Service {svc.number}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--color-text)]">
                      {svc.title}
                    </h2>
                    <p className="mt-3 text-base md:text-lg font-medium text-[var(--color-primary)]">
                      {svc.benefitStatement}
                    </p>
                    <p className="mt-3 text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                      {svc.shortSummary}
                    </p>

                    <div className="mt-6 pt-5 border-t border-[var(--color-border)]">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)] mb-3 font-[var(--font-body)]">
                        Included Activities
                      </h3>
                      <ul className="grid sm:grid-cols-2 gap-2.5">
                        {svc.activities.map((act) => (
                          <li
                            key={act}
                            className="flex items-start gap-2 text-sm md:text-base text-[var(--color-text)]"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                    <div className="overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface-alt)] rounded-2xl">
                      <img
                        src={svc.image}
                        alt={svc.imageAlt}
                        loading="lazy"
                        width="640"
                        height="480"
                        className="w-full aspect-[4/3] object-contain"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <CTASection
        headline={servicesOverview.ctaHeadline}
        body={servicesOverview.ctaBody}
        primaryLabel={servicesOverview.ctaLabel}
        primaryTo={linkWithTheme('/contact')}
      />
    </>
  );
}
