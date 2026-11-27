import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Container } from '../components/common/Container';
import { CTASection } from '../components/common/CTASection';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { useTheme } from '../context/ThemeContext';
import { aboutContent } from '../data/siteContent';

const EDITORIAL_TABS = [
  {
    id: 'snapshot',
    label: 'Professional Snapshot',
    eyebrow: aboutContent.snapshot.eyebrow,
    title: aboutContent.snapshot.headline,
    note: aboutContent.snapshot.note,
    items: aboutContent.snapshot.items,
  },
  {
    id: 'beliefs',
    label: 'Core Beliefs',
    eyebrow: aboutContent.coreBeliefs.eyebrow,
    title: aboutContent.coreBeliefs.headline,
    note: null,
    items: aboutContent.coreBeliefs.items,
  },
  {
    id: 'drives',
    label: 'What Drives the Work',
    eyebrow: aboutContent.drivesWork.eyebrow,
    title: aboutContent.drivesWork.headline,
    note: null,
    items: aboutContent.drivesWork.items,
  },
];

export function AboutPage() {
  const { isModern, theme } = useTheme();
  const [activeTabId, setActiveTabId] = useState('snapshot');
  const linkWithTheme = (to) => `${to}?design=${theme}`;

  const activeTab = EDITORIAL_TABS.find((t) => t.id === activeTabId) || EDITORIAL_TABS[0];

  if (!isModern) {
    /* =========================================================================
       DESIGN B — STRATEGIC EDITORIAL (Consistent PageHero + Monograph & Dossier)
       ========================================================================= */
    return (
      <>
        <PageHero
          eyebrow={aboutContent.hero.eyebrow}
          title={aboutContent.hero.headline}
          subtitle={aboutContent.hero.subheadline}
        />

        {/* 1. Founder Story & Focal Quote */}
        <section className="py-14 md:py-20 border-b border-[var(--color-border)] bg-[var(--color-background)]">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <blockquote className="pb-6 border-b border-[var(--color-border)]">
                  <p className="text-2xl md:text-3xl font-[var(--font-heading)] text-[var(--color-text)] leading-snug">
                    {aboutContent.focalQuote.line1}{' '}
                    <span className="font-bold text-[var(--color-primary)]">
                      {aboutContent.focalQuote.line2}
                    </span>
                  </p>
                </blockquote>

                <p className="mt-6 text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed">
                  {aboutContent.story.body}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center items-center">
                <div className="w-full max-w-sm bg-[var(--color-surface)] p-3 rounded-lg border border-[var(--color-border)] shadow-[var(--shadow-card)]">
                  <img
                    src={aboutContent.story.image}
                    alt={aboutContent.story.imageAlt}
                    width="640"
                    height="640"
                    className="w-full aspect-square object-cover rounded"
                  />
                  <p className="mt-3 text-xs text-[var(--color-muted)] text-center leading-relaxed px-1">
                    {aboutContent.story.imageCaption}
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 2. Evergreen Manifesto Band — The Benefits Guru Promise */}
        <section className="py-14 md:py-16 bg-[var(--color-primary)] text-white border-b border-[var(--color-border)]">
          <Container>
            <div className="max-w-3xl mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-gold)] mb-2">
                Our Promise
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white">
                {aboutContent.story.promiseTitle}
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3 pt-6 border-t border-white/20">
              <div className="space-y-1">
                <span className="text-xs font-semibold tracking-widest text-[var(--color-gold)]">01</span>
                <p className="font-[var(--font-heading)] text-xl md:text-2xl text-white">
                  Clarity over confusion.
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold tracking-widest text-[var(--color-gold)]">02</span>
                <p className="font-[var(--font-heading)] text-xl md:text-2xl text-white">
                  Strategy over noise.
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold tracking-widest text-[var(--color-gold)]">03</span>
                <p className="font-[var(--font-heading)] text-xl md:text-2xl text-white">
                  Education over intimidation.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* 3. Interactive Tabbed Editorial Dossier */}
        <section className="py-14 md:py-20 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4 space-y-2" role="tablist" aria-label="About Hamida dossier sections">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-strong)] mb-4">
                  Advisory Dossier
                </p>
                {EDITORIAL_TABS.map((tab, idx) => {
                  const isSelected = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`w-full text-left px-5 py-4 rounded-lg border transition cursor-pointer flex items-center gap-3 ${
                        isSelected
                          ? 'bg-[var(--color-primary-strong)] text-white border-[var(--color-primary-strong)]'
                          : 'bg-[var(--color-background)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
                      }`}
                    >
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          isSelected ? 'text-[var(--color-gold)]' : 'text-[var(--color-muted)]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-semibold text-base">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                className="lg:col-span-8 p-7 md:p-10 border border-[var(--color-border)] bg-[var(--color-background)] rounded-lg"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-strong)] mb-2">
                  {activeTab.eyebrow}
                </p>
                <h2 className="text-2xl md:text-3xl font-semibold text-[var(--color-text)]">
                  {activeTab.title}
                </h2>
                {activeTab.note && (
                  <p className="mt-2 text-xs text-[var(--color-muted)]">{activeTab.note}</p>
                )}

                <ul className="mt-6 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                  {activeTab.items.map((item, idx) => (
                    <li key={item} className="py-4 flex items-baseline gap-4 text-base text-[var(--color-text)]">
                      <span className="font-[var(--font-heading)] text-sm font-semibold text-[var(--color-accent-strong)] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* 4. Who We Serve — Editorial Feature */}
        <section className="py-14 md:py-20 bg-[var(--color-surface-alt)]">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="p-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg shadow-[var(--shadow-card)]">
                  <img
                    src={aboutContent.whoWeServe.image}
                    alt={aboutContent.whoWeServe.imageAlt}
                    loading="lazy"
                    width="800"
                    height="600"
                    className="w-full aspect-[4/3] object-cover rounded"
                  />
                </div>
              </div>
              <div className="lg:col-span-6">
                <SectionHeading
                  eyebrow={aboutContent.whoWeServe.eyebrow}
                  title={aboutContent.whoWeServe.headline}
                />
                <ul className="mt-6 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                  {aboutContent.whoWeServe.items.map((item) => (
                    <li key={item} className="py-3.5 flex items-center gap-3 text-base font-medium text-[var(--color-text)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        <CTASection
          headline={aboutContent.cta.headline}
          body={aboutContent.cta.body}
          primaryLabel={aboutContent.cta.secondaryLabel}
          primaryTo={linkWithTheme('/contact')}
          secondaryLabel={aboutContent.cta.primaryLabel}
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
        eyebrow={aboutContent.hero.eyebrow}
        title={aboutContent.hero.headline}
        subtitle={aboutContent.hero.subheadline}
      />

      {/* Focal Quote & Founder Story */}
      <section className="py-14 md:py-20 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 md:p-8 border-l-4 border-[var(--color-accent)] bg-[var(--color-surface-alt)] rounded-r-2xl">
                <p className="text-xl md:text-2xl font-[var(--font-heading)] font-semibold text-[var(--color-text)]">
                  {aboutContent.focalQuote.line1}
                </p>
                <p className="text-2xl md:text-3xl font-[var(--font-heading)] font-bold text-[var(--color-primary)] mt-1">
                  {aboutContent.focalQuote.line2}
                </p>
              </div>

              <p className="text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed">
                {aboutContent.story.body}
              </p>

              <div className="pt-2">
                <h2 className="text-xl md:text-2xl font-semibold text-[var(--color-text)]">
                  {aboutContent.story.promiseTitle}
                </h2>
                <p className="mt-2 text-base md:text-lg font-medium text-[var(--color-primary)]">
                  {aboutContent.story.promiseLine}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3 shadow-[var(--shadow-card)] rounded-3xl">
                <img
                  src={aboutContent.story.image}
                  alt={aboutContent.story.imageAlt}
                  width="640"
                  height="640"
                  className="w-full aspect-square object-cover rounded-2xl"
                />
                <p className="mt-3 text-xs text-[var(--color-muted)] px-1">
                  {aboutContent.story.imageCaption}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Professional Snapshot */}
      <section className="py-14 md:py-20">
        <Container>
          <SectionHeading
            eyebrow={aboutContent.snapshot.eyebrow}
            title={aboutContent.snapshot.headline}
            description={aboutContent.snapshot.note}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aboutContent.snapshot.items.map((item) => (
              <div
                key={item}
                className="p-5 border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] rounded-2xl"
              >
                <CheckCircle2 className="w-5 h-5 text-[var(--color-accent)] mb-3" aria-hidden="true" />
                <p className="text-sm md:text-base font-medium text-[var(--color-text)]">{item}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* What Drives the Work & Core Beliefs */}
      <section className="py-14 md:py-20 bg-[var(--color-surface-alt)] border-y border-[var(--color-border)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="p-7 md:p-9 border border-[var(--color-border)] bg-[var(--color-surface)] rounded-2xl shadow-[var(--shadow-card)]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-strong)] mb-2">
                {aboutContent.drivesWork.eyebrow}
              </p>
              <h2 className="text-2xl font-semibold text-[var(--color-text)]">
                {aboutContent.drivesWork.headline}
              </h2>
              <ul className="mt-5 space-y-3">
                {aboutContent.drivesWork.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm md:text-base text-[var(--color-text-secondary)]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 md:p-9 border border-[var(--color-border)] bg-[var(--color-surface)] rounded-2xl shadow-[var(--shadow-card)]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-strong)] mb-2">
                {aboutContent.coreBeliefs.eyebrow}
              </p>
              <h2 className="text-2xl font-semibold text-[var(--color-text)]">
                {aboutContent.coreBeliefs.headline}
              </h2>
              <ul className="mt-5 space-y-3">
                {aboutContent.coreBeliefs.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm md:text-base text-[var(--color-text-secondary)]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Who We Serve */}
      <section className="py-14 md:py-20 bg-[var(--color-surface)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[var(--color-border)] shadow-[var(--shadow-card)] rounded-3xl">
                <img
                  src={aboutContent.whoWeServe.image}
                  alt={aboutContent.whoWeServe.imageAlt}
                  loading="lazy"
                  width="800"
                  height="600"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={aboutContent.whoWeServe.eyebrow}
                title={aboutContent.whoWeServe.headline}
              />
              <ul className="mt-6 space-y-3">
                {aboutContent.whoWeServe.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 p-3.5 border border-[var(--color-border)] bg-[var(--color-background)] rounded-xl"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
                    <span className="text-base font-medium text-[var(--color-text)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        headline={aboutContent.cta.headline}
        body={aboutContent.cta.body}
        primaryLabel={aboutContent.cta.secondaryLabel}
        primaryTo={linkWithTheme('/contact')}
        secondaryLabel={aboutContent.cta.primaryLabel}
      />
    </>
  );
}
