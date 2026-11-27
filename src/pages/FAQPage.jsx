import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { CTASection } from '../components/common/CTASection';
import { PageHero } from '../components/common/PageHero';
import { Accordion } from '../components/faq/Accordion';
import { useTheme } from '../context/ThemeContext';
import { faqGroups, faqHero } from '../data/faqs';

export function FAQPage() {
  const { isModern, theme } = useTheme();
  const linkWithTheme = (to) => `${to}?design=${theme}`;

  if (!isModern) {
    /* =========================================================================
       DESIGN B — STRATEGIC EDITORIAL (2-Column Numbered Editorial FAQ Layout)
       ========================================================================= */
    return (
      <>
        <PageHero
          eyebrow={faqHero.eyebrow}
          title={faqHero.headline}
          subtitle={faqHero.subheadline}
          description={faqHero.intro}
        />

        <section className="py-14 md:py-20">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <aside className="lg:col-span-4 space-y-6">
                <div className="p-6 border border-[var(--color-border)] bg-[var(--color-surface)] rounded-lg">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-strong)] mb-3">
                    FAQ Coverage
                  </p>
                  <ul className="divide-y divide-[var(--color-border)]">
                    {faqGroups.map((group, idx) => (
                      <li
                        key={group.id}
                        className="py-3 flex items-center gap-2.5 text-sm font-medium text-[var(--color-text)]"
                      >
                        <span className="text-xs font-semibold text-[var(--color-accent-strong)] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{group.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 border border-[var(--color-border)] bg-[var(--color-surface-alt)] rounded-lg">
                  <h2 className="text-lg font-semibold text-[var(--color-text)]">
                    Need tailored guidance?
                  </h2>
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    Every Florida employer has unique workforce and renewal needs. Speak directly with our team.
                  </p>
                  <div className="mt-4">
                    <Button to={linkWithTheme('/contact')} variant="primary" size="sm">
                      Contact Us
                    </Button>
                  </div>
                </div>
              </aside>

              <div className="lg:col-span-8 space-y-12">
                {faqGroups.map((group, index) => (
                  <div key={group.id}>
                    <div className="flex items-baseline gap-3 mb-4 pb-2 border-b border-[var(--color-border)]">
                      <span className="font-[var(--font-heading)] text-lg font-semibold text-[var(--color-accent)] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h2 className="text-xl md:text-2xl font-semibold text-[var(--color-text)]">
                        {group.title}
                      </h2>
                    </div>
                    <Accordion
                      items={group.items}
                      defaultOpenId={index === 0 ? group.items[0].id : null}
                    />
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <CTASection
          eyebrow="Still Have Questions?"
          headline="Have more questions about your benefits program?"
          body="If you didn’t find the answer you were looking for, we’re happy to help. Our team can walk you through your specific situation and provide guidance tailored to your organization."
          primaryLabel="Contact Us"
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
        eyebrow={faqHero.eyebrow}
        title={faqHero.headline}
        subtitle={faqHero.subheadline}
        description={faqHero.intro}
      />

      <section className="py-14 md:py-20">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            {faqGroups.map((group, index) => (
              <div key={group.id}>
                <h2 className="text-xl md:text-2xl font-semibold text-[var(--color-text)] mb-4">
                  {group.title}
                </h2>
                <Accordion
                  items={group.items}
                  defaultOpenId={index === 0 ? group.items[0].id : null}
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Still Have Questions?"
        headline="Have more questions about your benefits program?"
        body="If you didn’t find the answer you were looking for, we’re happy to help. Our team can walk you through your specific situation and provide guidance tailored to your organization."
        primaryLabel="Contact Us"
        primaryTo={linkWithTheme('/contact')}
      />
    </>
  );
}
