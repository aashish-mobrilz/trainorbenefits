import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { contactDetails, primaryNavigation } from '../../data/navigation';
import { Button } from '../common/Button';
import { MobileNavigation } from './MobileNavigation';

export function Header() {
  const { isModern, theme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkWithTheme = (to) => `${to}?design=${theme}`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b border-[var(--color-border)] transition-colors ${
          isModern
            ? 'bg-white shadow-xs'
            : 'bg-[var(--color-background)]'
        }`}
      >
      <div className="theme-container h-18 md:h-20 flex items-center justify-between gap-4">
        <Link
          to={linkWithTheme('/')}
          className="flex items-center gap-2.5 shrink-0 group"
          aria-label="Trainor Benefit Solutions Home"
        >
          <img
            src={contactDetails.logoSrc}
            alt={contactDetails.logoAlt}
            width="44"
            height="62"
            className="h-11 md:h-12 w-auto object-contain shrink-0"
          />
          <div className="leading-tight">
            <span className="block font-[var(--font-heading)] font-bold text-sm sm:text-base xl:text-lg text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors whitespace-nowrap">
              Trainor Benefit Solutions
            </span>
            <span className="hidden sm:block text-[10px] font-medium uppercase tracking-wider text-[var(--color-muted)] whitespace-nowrap">
              The Florida Benefits Guru
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-1">
          {primaryNavigation.map((item) => (
            <NavLink
              key={item.to}
              to={linkWithTheme(item.to)}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  isModern ? 'rounded-full' : 'rounded-md'
                } ${
                  isActive
                    ? isModern
                      ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)] font-semibold'
                      : 'text-[var(--color-primary)] font-semibold underline decoration-[var(--color-accent)] decoration-2 underline-offset-8'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden xl:flex items-center shrink-0">
          <Button to={linkWithTheme('/contact')} variant="accent" size="sm">
            {contactDetails.primaryCtaLabel}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          className="xl:hidden inline-flex items-center justify-center gap-2 px-3 h-10 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-primary-soft)] transition cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
          <span className="text-xs font-semibold sm:inline hidden">Menu</span>
        </button>
      </div>

      </header>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
