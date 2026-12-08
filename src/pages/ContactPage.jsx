import { Calendar, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { PageHero } from '../components/common/PageHero';
import { ContactForm } from '../components/contact/ContactForm';
import { useTheme } from '../context/ThemeContext';
import { contactDetails } from '../data/navigation';
import { contactContent } from '../data/siteContent';

export function ContactPage() {
  const { isModern } = useTheme();

  if (isModern) {
    /* =========================================================================
       VERSION 2 — MODERN PEOPLE-FIRST (Quick-Connect Cards + Friendly Split)
       ========================================================================= */
    return (
      <>
        <PageHero
          eyebrow={contactContent.hero.eyebrow}
          title={contactContent.hero.headline}
          subtitle={contactContent.hero.subheadline}
          description={contactContent.intro.body}
          // aside={
          //   <div className="rounded-3xl overflow-hidden border border-[var(--color-border)] bg-white p-3 shadow-[var(--shadow-card)]">
          //     <img
          //       src={contactContent.intro.image}
          //       alt={contactContent.intro.imageAlt}
          //       width="520"
          //       height="420"
          //       className="w-full aspect-[4/3] object-cover rounded-2xl"
          //     />
          //   </div>
          // }
        />

        {/* Quick-Connect 3-Card Strip */}
        <section className="py-10 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <Container>
            <div className="grid gap-5 md:grid-cols-3">
              <a
                href={contactDetails.phoneHref}
                className="group p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]/40 transition flex items-start gap-4"
              >
                <span className="w-11 h-11 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                    Call Directly
                  </span>
                  <span className="mt-1 block text-lg font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">
                    {contactDetails.phoneDisplay}
                  </span>
                  <span className="mt-1 block text-xs text-[var(--color-text-secondary)]">
                    Speak with our Florida team
                  </span>
                </div>
              </a>

              <a
                href={contactDetails.emailHref}
                className="group p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]/40 transition flex items-start gap-4"
              >
                <span className="w-11 h-11 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                    Email Us
                  </span>
                  <span className="mt-1 block text-base font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] break-all">
                    {contactDetails.email}
                  </span>
                  <span className="mt-1 block text-xs text-[var(--color-text-secondary)]">
                    Questions & plan inquiries
                  </span>
                </div>
              </a>

              <div className="p-6 rounded-2xl border border-[var(--color-primary)]/30 bg-[var(--color-primary-soft)]/50 flex items-start gap-4">
                <span className="w-11 h-11 rounded-xl bg-[var(--color-primary)] text-white flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                    Online Booking
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[var(--color-text)]">
                    30-Minute Strategy Call
                  </p>
                  <div className="mt-2.5">
                    <Button href={contactDetails.calendlyUrl} external variant="accent" size="sm">
                      <span>Book via Calendly</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Main Split: Service Area + Form */}
        <section className="py-14 md:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-strong)] mb-2">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>{contactContent.serviceAreaCard.title}</span>
                  </div>
                  <p className="text-lg font-semibold text-[var(--color-text)]">
                    {contactContent.serviceAreaCard.location}
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {contactContent.serviceAreaCard.description}
                  </p>
                  <div className="mt-4 h-40 rounded-xl bg-[var(--color-primary-soft)]/70 border border-[var(--color-border)] flex flex-col items-center justify-center text-center px-4">
                    <MapPin className="w-6 h-6 text-[var(--color-primary)] mb-1" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[var(--color-primary)]">
                      Lake Clarke Shores & Statewide Florida Service Area
                    </span>
                    <span className="text-[11px] text-[var(--color-muted)] mt-0.5">
                      Static map placeholder for prototype review
                    </span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm font-medium text-[var(--color-text)] leading-relaxed">
                    {contactContent.intro.reassurance}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </Container>
        </section>
      </>
    );
  }

  /* =========================================================================
     VERSION 1 — STRATEGIC EDITORIAL (Executive Briefing Desk Concept)
     ========================================================================= */
  return (
    <>
      {/* Consistent Green Editorial Page Header */}
      <PageHero
        eyebrow={contactContent.hero.eyebrow}
        title={contactContent.hero.headline}
        subtitle={contactContent.hero.subheadline}
        description={`${contactContent.intro.body} ${contactContent.intro.reassurance}`}
        aside={
          <div className="p-5 rounded-lg bg-white/10 border border-white/15 space-y-3 text-sm">
            <a
              href={contactDetails.phoneHref}
              className="flex items-center gap-2.5 font-semibold text-white hover:text-[var(--color-gold)] transition"
            >
              <Phone className="w-4 h-4 text-[var(--color-gold)] shrink-0" aria-hidden="true" />
              <span>{contactDetails.phoneDisplay}</span>
            </a>
            <a
              href={contactDetails.emailHref}
              className="flex items-center gap-2.5 font-semibold text-white hover:text-[var(--color-gold)] transition break-all"
            >
              <Mail className="w-4 h-4 text-[var(--color-gold)] shrink-0" aria-hidden="true" />
              <span>{contactDetails.email}</span>
            </a>
          </div>
        }
      />

      {/* Form-First Editorial Split: 7-col Form Left, 5-col Evergreen Briefing Card Right */}
      <section className="py-14 md:py-20 bg-[var(--color-background)] border-b border-[var(--color-border)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 min-w-0">
              <ContactForm />
            </div>

            <aside className="lg:col-span-5 min-w-0 space-y-6">
              {/* Dark Evergreen Executive Scheduling Card */}
              <div className="p-6 sm:p-7 md:p-8 rounded-lg bg-[var(--color-primary-strong)] text-white border border-[var(--color-border-strong)] shadow-[var(--shadow-card)]">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-gold)] mb-2">
                  Direct Strategy Briefing
                </p>
                <h2 className="text-2xl font-semibold text-white">
                  Prefer to Schedule Directly?
                </h2>
                <p className="mt-3 text-sm md:text-base text-white/85 leading-relaxed">
                  Book a 30-minute employer assessment or renewal strategy call on Hamida’s calendar
                  via{' '}
                  <span className="text-[var(--color-gold)] font-medium break-all">
                    {contactDetails.calendlyLabel}
                  </span>
                  .
                </p>

                <div className="mt-6">
                  <Button
                    href={contactDetails.calendlyUrl}
                    external
                    variant="accent"
                    size="md"
                    className="w-full"
                  >
                    <span>Book via Calendly</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Button>
                </div>

                <div className="mt-6 pt-6 border-t border-white/15 space-y-3 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-white/70">Telephone</span>
                    <a href={contactDetails.phoneHref} className="font-semibold text-white hover:text-[var(--color-gold)]">
                      {contactDetails.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-white/70">Email</span>
                    <a href={contactDetails.emailHref} className="font-semibold text-white hover:text-[var(--color-gold)] break-all">
                      {contactDetails.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Restrained Office & Service Area Index */}
              <div className="p-7 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-strong)] mb-2">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{contactContent.serviceAreaCard.title}</span>
                </div>
                <p className="text-lg font-semibold text-[var(--color-text)]">
                  {contactContent.serviceAreaCard.location}
                </p>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {contactContent.serviceAreaCard.description}
                </p>
                <div className="mt-4 pt-4 border-t border-[var(--color-border)] text-xs text-[var(--color-muted)]">
                  Static service-area reference (embedded map optional in final WordPress build).
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* What Happens Next — Editorial 3-Column Strip */}
      <section className="py-14 md:py-16 bg-[var(--color-surface)]">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-strong)] mb-6">
            What to Expect
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="pt-4 border-t border-[var(--color-border-strong)]">
              <span className="font-[var(--font-heading)] text-xl font-semibold text-[var(--color-accent)]">
                01
              </span>
              <h3 className="mt-2 text-lg font-semibold text-[var(--color-text)]">
                Straightforward Conversation
              </h3>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                Discuss your current benefits structure, HR pain points, and upcoming renewal timeline
                without sales pressure.
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--color-border-strong)]">
              <span className="font-[var(--font-heading)] text-xl font-semibold text-[var(--color-accent)]">
                02
              </span>
              <h3 className="mt-2 text-lg font-semibold text-[var(--color-text)]">
                Carrier-Agnostic Perspective
              </h3>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                Receive unbiased feedback on plan design, compliance posture, and cost-control
                alternatives suited to Florida employers.
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--color-border-strong)]">
              <span className="font-[var(--font-heading)] text-xl font-semibold text-[var(--color-accent)]">
                03
              </span>
              <h3 className="mt-2 text-lg font-semibold text-[var(--color-text)]">
                Clear, Practical Next Steps
              </h3>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                Leave with a clear Benefits Reality Check and actionable options for your leadership
                and HR team.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
