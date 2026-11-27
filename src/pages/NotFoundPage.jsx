import { ArrowLeft, Phone } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { useTheme } from '../context/ThemeContext';

export function NotFoundPage() {
  const { theme } = useTheme();
  const linkWithTheme = (to) => `${to}?design=${theme}`;

  return (
    <section className="py-20 md:py-28">
      <Container className="max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-strong)] mb-3">
          404 — Page Not Found
        </p>
        <h1 className="text-4xl md:text-5xl font-semibold text-[var(--color-text)]">
          We couldn’t find that page.
        </h1>
        <p className="mt-4 text-base md:text-lg text-[var(--color-text-secondary)]">
          The link you followed may have moved or doesn’t exist in this prototype. Let’s get you back
          to clear benefits guidance.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Button to={linkWithTheme('/')} variant="primary" size="lg">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button to={linkWithTheme('/contact')} variant="secondary" size="lg">
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Contact Us</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
