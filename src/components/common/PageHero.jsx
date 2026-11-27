import { useTheme } from '../../context/ThemeContext';
import { Container } from './Container';

export function PageHero({ eyebrow, title, subtitle, description, aside }) {
  const { isEditorial, isModern } = useTheme();

  if (isModern) {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-primary-soft)] via-[var(--color-surface)] to-[var(--color-surface-alt)] border-b border-[var(--color-border)] py-12 md:py-16">
        <Container>
          <div className={`grid gap-8 items-center ${aside ? 'lg:grid-cols-12' : ''}`}>
            <div className={aside ? 'lg:col-span-7' : 'max-w-3xl'}>
              {eyebrow && (
                <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--color-primary)] text-[var(--color-on-primary)] mb-4">
                  {eyebrow}
                </span>
              )}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--color-text)]">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-3 text-lg md:text-xl font-medium text-[var(--color-primary)]">
                  {subtitle}
                </p>
              )}
              {description && (
                <p className="mt-4 text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
                  {description}
                </p>
              )}
            </div>
            {aside && <div className="lg:col-span-5">{aside}</div>}
          </div>
        </Container>
      </section>
    );
  }

  // Design B — Strategic Editorial (Deep Evergreen Masthead)
  return (
    <section
      className={`border-b border-[var(--color-border-strong)] py-14 md:py-20 ${
        isEditorial ? 'bg-[var(--color-primary-strong)] text-white' : ''
      }`}
    >
      <Container>
        <div className={`grid gap-10 items-end ${aside ? 'lg:grid-cols-12' : ''}`}>
          <div className={aside ? 'lg:col-span-8' : 'max-w-3xl'}>
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold)] mb-3">
                {eyebrow}
              </p>
            )}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 text-lg md:text-xl text-[var(--color-gold)] font-[var(--font-heading)] italic">
                {subtitle}
              </p>
            )}
            {description && (
              <p className="mt-4 text-base md:text-lg text-white/85 leading-relaxed max-w-2xl">
                {description}
              </p>
            )}
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}
