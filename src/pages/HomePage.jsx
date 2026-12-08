import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CaseStudyCard } from '../components/case-studies/CaseStudyCard';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { CTASection } from '../components/common/CTASection';
import { IconByName } from '../components/common/IconByName';
import { SectionHeading } from '../components/common/SectionHeading';
import { ServiceCard } from '../components/services/ServiceCard';
import { TestimonialCarousel } from '../components/testimonials/TestimonialCarousel';
import { useTheme } from '../context/ThemeContext';
import { caseStudies } from '../data/caseStudies';
import { serviceCategories } from '../data/services';
import { homeContent } from '../data/siteContent';
import { testimonialPlaceholders } from '../data/testimonials';

export function HomePage() {
  const { isModern, theme } = useTheme();
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  const linkWithTheme = (to) => `${to}?design=${theme}`;
  const featuredCaseStudies = caseStudies.slice(0, 3);
  const activeService = serviceCategories[activeServiceIdx];

  if (isModern) {
    /* =========================================================================
       VERSION 2 — MODERN PEOPLE-FIRST (Modular, Interactive, Card & Pill Driven)
       ========================================================================= */
    return (
      <>
        {/* 1. COMPACT SPLIT HERO */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-primary-soft)] via-white to-[var(--color-surface-alt)] border-b border-[var(--color-border)] py-12 md:py-16 lg:py-20">
          {homeContent.hero.bgImage && (
            <img
              src={homeContent.hero.bgImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.1]"
            />
          )}
          <Container className="relative z-10">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--color-primary)] text-white mb-5">
                  {homeContent.hero.eyebrow}
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--color-text)] leading-[1.12]">
                  {homeContent.hero.headline}
                </h1>
                <p className="mt-5 text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-xl">
                  {homeContent.hero.subheadline}
                </p>
                <div className="mt-7 flex flex-wrap gap-3.5">
                  <Button to={linkWithTheme('/contact')} variant="accent" size="lg">
                    <span>{homeContent.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Button>
                  <Button to={linkWithTheme('/services')} variant="secondary" size="lg">
                    {homeContent.hero.secondaryCta}
                  </Button>
                </div>
                <p className="mt-5 text-xs font-medium text-[var(--color-muted)]">
                  Serving Florida employers (10–1,000 employees) • 100% Carrier-Agnostic
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-3xl overflow-hidden shadow-[var(--shadow-elevated)] border border-[var(--color-border)] bg-white">
                  <img
                    src={homeContent.hero.image}
                    alt={homeContent.hero.imageAlt}
                    width="1200"
                    height="800"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="p-4 sm:p-5 bg-white/95 border-t border-[var(--color-border)] flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                        The Florida Benefits Guru
                      </p>
                      <p className="text-sm font-medium text-[var(--color-text)]">
                        Clarity over confusion. Strategy over noise.
                      </p>
                    </div>
                    <img
                      src="/assets/brand/trainor-logo.png"
                      alt=""
                      width="36"
                      height="50"
                      className="h-10 w-auto shrink-0"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 2. WHO WE HELP + VALUE HIGHLIGHTS (PEOPLE-FIRST BENTO) */}
        <section className="py-14 md:py-20 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6 space-y-6">
                <SectionHeading
                  eyebrow={homeContent.problemSolution.eyebrow}
                  title={homeContent.problemSolution.headline}
                  description={homeContent.problemSolution.body}
                />
                <div className="p-5 rounded-2xl bg-[var(--color-primary-soft)]/70 border border-[var(--color-primary)]/20">
                  <p className="text-base font-semibold text-[var(--color-primary)]">
                    {homeContent.problemSolution.lead}
                  </p>
                  <p className="mt-1 text-sm md:text-base text-[var(--color-text)]">
                    {homeContent.problemSolution.closingStatement}
                  </p>
                </div>
                <ul className="space-y-2.5 pt-1">
                  {homeContent.valueHighlights.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm md:text-base text-[var(--color-text)]">
                      <CheckCircle2 className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 p-6 md:p-8 rounded-3xl bg-[var(--color-surface-alt)] border border-[var(--color-border)]">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)] mb-2">
                  {homeContent.industries.eyebrow}
                </p>
                <h2 className="text-2xl font-bold text-[var(--color-text)]">
                  {homeContent.industries.headline}
                </h2>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  {homeContent.industries.description}
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {homeContent.industries.list.map((ind) => (
                    <div
                      key={ind.name}
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[var(--color-border)] shadow-2xs"
                    >
                      <span className="w-8 h-8 rounded-lg bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                        <IconByName name={ind.icon} className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-medium text-[var(--color-text)]">{ind.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 3. SERVICES CARD GRID */}
        <section className="py-14 md:py-20 bg-[var(--color-surface-alt)] border-b border-[var(--color-border)]">
          <Container>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Core Capabilities"
                title="Comprehensive, Carrier-Independent Consulting"
                description="Five integrated service areas designed to protect your budget, support HR, and help employees value their benefits."
              />
              <Button to={linkWithTheme('/services')} variant="secondary">
                View All Services
              </Button>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {serviceCategories.map((svc) => (
                <ServiceCard key={svc.id} service={svc} compact />
              ))}
            </div>
          </Container>
        </section>

        {/* 4. KEY DIFFERENTIATORS (MODULAR CARDS) */}
        <section className="py-14 md:py-20">
          <Container>
            <SectionHeading
              eyebrow={homeContent.differentiators.eyebrow}
              title={homeContent.differentiators.headline}
              align="center"
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {homeContent.differentiators.items.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-shadow"
                >
                  <div className="w-11 h-11 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mb-4">
                    <IconByName name={item.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--color-text)]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 5. MEET HAMIDA + 3-STEP PROCESS */}
        <section className="py-14 md:py-20 bg-[var(--color-surface-alt)] border-y border-[var(--color-border)]">
          <Container>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center p-7 md:p-10 rounded-3xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-card)]">
              <div className="lg:col-span-5">
                <img
                  src={homeContent.whyTrainor.illustration}
                  alt={homeContent.whyTrainor.illustrationAlt}
                  loading="lazy"
                  width="600"
                  height="600"
                  className="w-full aspect-square object-cover rounded-2xl border border-[var(--color-border)]"
                />
                <p className="mt-2 text-[11px] text-[var(--color-muted)]">
                  {homeContent.whyTrainor.illustrationNote}
                </p>
              </div>
              <div className="lg:col-span-7">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--color-primary-soft)] text-[var(--color-primary)] mb-3">
                  {homeContent.whyTrainor.eyebrow}
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--color-text)]">
                  {homeContent.whyTrainor.headline}
                </h2>
                <p className="mt-3 text-lg font-semibold text-[var(--color-primary)]">
                  {homeContent.whyTrainor.subheadline}
                </p>
                <p className="mt-4 text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {homeContent.whyTrainor.body}
                </p>
                <div className="mt-6">
                  <Button to={linkWithTheme('/about')} variant="secondary">
                    <span>About Hamida & Our Philosophy</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-14">
              <SectionHeading
                eyebrow={homeContent.process.eyebrow}
                title={homeContent.process.headline}
                description={homeContent.process.note}
              />
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {homeContent.process.steps.map((s) => (
                  <div
                    key={s.step}
                    className="p-6 md:p-7 rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-card)]"
                  >
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-accent)] text-white font-bold text-sm">
                      {s.step}
                    </span>
                    <h3 className="mt-4 text-xl font-semibold text-[var(--color-text)]">{s.title}</h3>
                    <p className="mt-2 text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* 6. CLIENT REVIEWS CAROUSEL (2-UP MODERN CAROUSEL) */}
        <section className="py-14 md:py-20 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <Container>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <SectionHeading
                eyebrow="Client Reviews • Preview"
                title="Trusted Perspectives from Florida Employers"
                description="Dedicated client review section added per SOW. Sample cards below illustrate the layout while verified client quotes are being finalized."
              />
              <Button to={linkWithTheme('/testimonials')} variant="secondary">
                <span>View All Reviews</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Button>
            </div>

            <TestimonialCarousel items={testimonialPlaceholders} />
          </Container>
        </section>

        {/* 7. CASE STUDIES (3-COLUMN UNIFORM GRID) */}
        <section className="py-14 md:py-20">
          <Container>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <SectionHeading
                eyebrow="Portfolio & Case Studies • Preview"
                title="Practical Strategy in Action"
                description="Reusable case-study templates demonstrating how we approach plan design, compliance, and cost control for Florida employers."
              />
              <Button to={linkWithTheme('/case-studies')} variant="secondary">
                <span>Explore Case Studies</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredCaseStudies.map((study) => (
                <CaseStudyCard key={study.slug} study={study} />
              ))}
            </div>
          </Container>
        </section>

        {/* 8. FLORIDA CTA BANNER */}
        <CTASection
          eyebrow={homeContent.floridaBanner.eyebrow}
          headline={homeContent.floridaBanner.headline}
          body={homeContent.floridaBanner.body}
          primaryLabel={homeContent.floridaBanner.ctaLabel}
          primaryTo={linkWithTheme('/contact')}
        />
      </>
    );
  }

  /* =========================================================================
     VERSION 1 — STRATEGIC EDITORIAL (Magazine / Executive Advisory Concept)
     ========================================================================= */
  return (
    <>
      {/* 1. DEEP EVERGREEN EDITORIAL HERO */}
      <section className="relative overflow-hidden bg-[var(--color-primary-strong)] text-white border-b border-[var(--color-border-strong)] py-14 md:py-20 lg:py-24">
        {homeContent.hero.bgImage && (
          <img
            src={homeContent.hero.bgImage}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
          />
        )}
        <Container className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)] mb-4">
                {homeContent.hero.eyebrow}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-white leading-[1.08]">
                {homeContent.hero.headline}
              </h1>
              <p className="mt-6 text-base md:text-lg text-white/85 leading-relaxed max-w-2xl">
                {homeContent.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Button to={linkWithTheme('/contact')} variant="accent" size="lg">
                  <span>{homeContent.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Button>
                <Button to={linkWithTheme('/services')} variant="outlineLight" size="lg">
                  {homeContent.hero.secondaryCta}
                </Button>
              </div>

              <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="block text-[var(--color-gold)] font-semibold uppercase tracking-wider">
                    Independence
                  </span>
                  <span className="mt-0.5 block text-white/85">100% Carrier-Agnostic</span>
                </div>
                <div>
                  <span className="block text-[var(--color-gold)] font-semibold uppercase tracking-wider">
                    Employer Focus
                  </span>
                  <span className="mt-0.5 block text-white/85">10–1,000 Employees</span>
                </div>
                <div>
                  <span className="block text-[var(--color-gold)] font-semibold uppercase tracking-wider">
                    Footprint
                  </span>
                  <span className="mt-0.5 block text-white/85">Lake Clarke Shores & Statewide FL</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-3 bg-white/10 border border-white/20 rounded-lg shadow-2xl">
                <img
                  src={homeContent.hero.image}
                  alt={homeContent.hero.imageAlt}
                  width="1000"
                  height="800"
                  className="w-full aspect-[4/4.3] object-cover object-center rounded"
                />
                <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between text-xs text-white/75">
                  <span>Trainor Benefit Solutions</span>
                  <span className="text-[var(--color-gold)] font-medium">The Florida Benefits Guru</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. EDITORIAL ESSAY: PROBLEM / SOLUTION */}
      <section className="py-14 md:py-20 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-strong)] mb-3">
                {homeContent.problemSolution.eyebrow}
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text)]">
                {homeContent.problemSolution.headline}
              </h2>
              <p className="mt-4 text-xl font-semibold text-[var(--color-primary)] italic font-[var(--font-heading)]">
                {homeContent.problemSolution.lead}
              </p>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <p className="text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed">
                {homeContent.problemSolution.body}
              </p>
              <blockquote className="p-6 border-l-4 border-[var(--color-accent)] bg-[var(--color-surface-alt)] rounded-r-lg text-lg font-medium text-[var(--color-text)] font-[var(--font-heading)]">
                {homeContent.problemSolution.closingStatement}
              </blockquote>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. NUMBERED EDITORIAL INDEX: WHAT MAKES THIS DIFFERENT */}
      <section className="py-14 md:py-20 border-b border-[var(--color-border)]">
        <Container>
          <SectionHeading
            eyebrow={homeContent.differentiators.eyebrow}
            title={homeContent.differentiators.headline}
          />

          <div className="mt-10 grid gap-x-12 gap-y-2 md:grid-cols-2">
            {homeContent.differentiators.items.map((item, idx) => (
              <div
                key={item.title}
                className="py-6 border-b border-[var(--color-border)] flex items-start gap-5"
              >
                <span className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--color-accent)] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--color-text)]">{item.title}</h3>
                  <p className="mt-1.5 text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. INTERACTIVE SPLIT-TAB SERVICES EXPLORER */}
      <section className="py-14 md:py-20 bg-[var(--color-surface-alt)] border-b border-[var(--color-border)]">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Advisory Scope"
              title="Five Pillars of Benefits Strategy"
              description="Select a service pillar below to inspect how we support Florida employers year-round."
            />
            <Button to={linkWithTheme('/services')} variant="secondary">
              Full Services Breakdown
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-2" role="tablist" aria-label="Service categories">
              {serviceCategories.map((svc, idx) => {
                const isSelected = idx === activeServiceIdx;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`w-full text-left px-5 py-4 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-[var(--color-primary-strong)] text-white border-[var(--color-primary-strong)] shadow-sm'
                        : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          isSelected ? 'text-[var(--color-gold)]' : 'text-[var(--color-muted)]'
                        }`}
                      >
                        {svc.number}
                      </span>
                      <span className="font-semibold text-base">{svc.title}</span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[var(--color-gold)]' : 'text-[var(--color-muted)]'}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="lg:col-span-7 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-7 md:p-9 shadow-[var(--shadow-card)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-md bg-[var(--color-surface-alt)] border border-[var(--color-border)] text-[var(--color-primary)] flex items-center justify-center">
                    <IconByName name={activeService.icon} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-strong)]">
                    Pillar {activeService.number}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-semibold text-[var(--color-text)]">
                  {activeService.title}
                </h3>
                <p className="mt-3 text-base md:text-lg font-medium text-[var(--color-primary)]">
                  {activeService.benefitStatement}
                </p>
                <p className="mt-3 text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {activeService.shortSummary}
                </p>

                <ul className="mt-6 pt-5 border-t border-[var(--color-border)] grid sm:grid-cols-2 gap-3">
                  {activeService.activities.map((act) => (
                    <li key={act} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-4">
                <Link
                  to={`${linkWithTheme('/services')}#${activeService.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent-strong)]"
                >
                  <span>Read full details for {activeService.title}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Button to={linkWithTheme('/contact')} variant="accent" size="sm">
                  Request a Strategy Call
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. WHY TRAINOR (HAMIDA EDITORIAL SPOTLIGHT) + VALUE HIGHLIGHTS */}
      <section className="py-14 md:py-20 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="p-3 bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg">
                <img
                  src={homeContent.whyTrainor.illustration}
                  alt={homeContent.whyTrainor.illustrationAlt}
                  loading="lazy"
                  width="600"
                  height="600"
                  className="w-full aspect-square object-cover rounded"
                />
                <p className="mt-2.5 text-[11px] text-[var(--color-muted)]">
                  {homeContent.whyTrainor.illustrationNote}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-strong)] mb-2">
                  {homeContent.whyTrainor.eyebrow}
                </p>
                <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text)]">
                  {homeContent.whyTrainor.headline}
                </h2>
                <p className="mt-3 text-xl font-medium text-[var(--color-primary)] font-[var(--font-heading)] italic">
                  {homeContent.whyTrainor.subheadline}
                </p>
                <p className="mt-4 text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {homeContent.whyTrainor.body}
                </p>
              </div>

              <div className="pt-5 border-t border-[var(--color-border)]">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)] mb-3 font-[var(--font-body)]">
                  {homeContent.valueHighlights.eyebrow}
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {homeContent.valueHighlights.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Button to={linkWithTheme('/about')} variant="secondary">
                  <span>Read Hamida’s Story</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. PROCESS & FLORIDA INDUSTRIES */}
      <section className="py-14 md:py-20 border-b border-[var(--color-border)]">
        <Container>
          <SectionHeading
            eyebrow={homeContent.process.eyebrow}
            title={homeContent.process.headline}
            description={homeContent.process.note}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {homeContent.process.steps.map((s) => (
              <div
                key={s.step}
                className="p-7 border-t-2 border-[var(--color-primary)] bg-[var(--color-surface)] border-x border-b border-x-[var(--color-border)] border-b-[var(--color-border)] rounded-b-lg"
              >
                <span className="text-sm font-semibold tracking-widest text-[var(--color-accent-strong)]">
                  STEP {s.step}
                </span>
                <h3 className="mt-2 text-2xl font-semibold text-[var(--color-text)]">{s.title}</h3>
                <p className="mt-2.5 text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-[var(--color-border)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-strong)]">
                  {homeContent.industries.eyebrow}
                </p>
                <h3 className="text-2xl font-semibold text-[var(--color-text)] mt-1">
                  {homeContent.industries.headline}
                </h3>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] max-w-md">
                {homeContent.industries.description}
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {homeContent.industries.list.map((ind) => (
                <div
                  key={ind.name}
                  className="flex items-center gap-2.5 p-3.5 border border-[var(--color-border)] bg-[var(--color-surface)] rounded-md"
                >
                  <IconByName name={ind.icon} className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                  <span className="text-sm font-medium text-[var(--color-text)]">{ind.name}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 7. CLIENT REVIEWS CAROUSEL (EDITORIAL SPOTLIGHT CAROUSEL) */}
      <section className="py-14 md:py-20 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Client Reviews • Preview"
              title="Trusted Perspectives from Florida Employers"
              description="Dedicated client review section added per SOW. Use the carousel controls to preview sample testimonial layouts."
            />
            <Button to={linkWithTheme('/testimonials')} variant="secondary">
              <span>View All Reviews</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
          </div>

          <TestimonialCarousel items={testimonialPlaceholders} />
        </Container>
      </section>

      {/* 8. CASE STUDIES (ASYMMETRIC EDITORIAL LAYOUT: 1 FEATURED + 2 BELOW) */}
      <section className="py-14 md:py-20">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Portfolio & Case Studies • Preview"
              title="Practical Strategy in Action"
              description="Reusable case-study templates demonstrating how we approach plan design, compliance, and cost control for Florida employers."
            />
            <Button to={linkWithTheme('/case-studies')} variant="secondary">
              <span>Explore Case Studies</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
          </div>

          <div className="space-y-6">
            {/* Featured Wide Horizontal Case Study */}
            <article className="group grid lg:grid-cols-12 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] rounded-lg shadow-[var(--shadow-card)] hover:border-[var(--color-primary)] transition-colors">
              <Link
                to={`/case-studies/${featuredCaseStudies[0].slug}?design=${theme}`}
                className="lg:col-span-6 aspect-[16/10] lg:aspect-auto overflow-hidden bg-[var(--color-surface-alt)]"
              >
                <img
                  src={featuredCaseStudies[0].image}
                  alt={featuredCaseStudies[0].imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
              <div className="lg:col-span-6 p-7 md:p-9 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-[var(--color-surface-alt)] text-[var(--color-primary)] border border-[var(--color-border)] text-[11px] font-semibold uppercase tracking-wider mb-3">
                    {featuredCaseStudies[0].sector}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                    <Link
                      to={`/case-studies/${featuredCaseStudies[0].slug}?design=${theme}`}
                      className="hover:underline underline-offset-4"
                    >
                      {featuredCaseStudies[0].title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                    <strong className="text-[var(--color-text)]">Challenge:</strong>{' '}
                    {featuredCaseStudies[0].challengeSummary}
                  </p>
                  <p className="mt-2 text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                    <strong className="text-[var(--color-text)]">Approach:</strong>{' '}
                    {featuredCaseStudies[0].approachSummary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[var(--color-border)] flex items-center justify-between">
                  <span className="text-xs text-[var(--color-muted)]">
                    {featuredCaseStudies[0].statusLabel}
                  </span>
                  <Link
                    to={`/case-studies/${featuredCaseStudies[0].slug}?design=${theme}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent-strong)]"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Remaining 2 Case Studies in 2-Column Grid */}
            <div className="grid gap-6 md:grid-cols-2">
              {featuredCaseStudies.slice(1).map((study) => (
                <CaseStudyCard key={study.slug} study={study} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 9. FLORIDA CTA BANNER */}
      <CTASection
        eyebrow={homeContent.floridaBanner.eyebrow}
        headline={homeContent.floridaBanner.headline}
        body={homeContent.floridaBanner.body}
        primaryLabel={homeContent.floridaBanner.ctaLabel}
        primaryTo={linkWithTheme('/contact')}
      />
    </>
  );
}
