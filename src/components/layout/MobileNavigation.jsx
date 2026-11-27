import { ExternalLink, Mail, Phone, X } from 'lucide-react';
import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { contactDetails, primaryNavigation } from '../../data/navigation';
import { Button } from '../common/Button';

export function MobileNavigation({ open, onClose }) {
  const { theme } = useTheme();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const linkWithTheme = (to) => `${to}?design=${theme}`;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 xl:hidden flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-[var(--color-surface)] text-[var(--color-text)] h-full overflow-y-auto shadow-2xl p-6 flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[var(--color-border)]">
            <div className="flex items-center gap-2.5">
              <img
                src={contactDetails.logoSrc}
                alt={contactDetails.logoAlt}
                width="36"
                height="50"
                className="h-10 w-auto object-contain"
              />
              <span className="font-[var(--font-heading)] font-bold text-base">
                Trainor Benefit Solutions
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-primary-soft)] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Primary Navigation" className="mt-5 flex flex-col gap-1">
            {primaryNavigation.map((item) => (
              <NavLink
                key={item.to}
                to={linkWithTheme(item.to)}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg text-base font-medium transition ${
                    isActive
                      ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)] font-semibold'
                      : 'text-[var(--color-text)] hover:bg-[var(--color-surface-alt)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-6 pt-6 border-t border-[var(--color-border)] flex flex-col gap-3">
            <Button
              to={linkWithTheme('/contact')}
              onClick={onClose}
              variant="accent"
              className="w-full"
            >
              {contactDetails.primaryCtaLabel}
            </Button>
            <Button
              href={contactDetails.calendlyUrl}
              external
              variant="secondary"
              className="w-full"
            >
              <span>Schedule via Calendly</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-[var(--color-border)] space-y-2 text-sm text-[var(--color-text-secondary)]">
          <a
            href={contactDetails.phoneHref}
            className="flex items-center gap-2 hover:text-[var(--color-primary)]"
          >
            <Phone className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
            <span>{contactDetails.phoneDisplay}</span>
          </a>
          <a
            href={contactDetails.emailHref}
            className="flex items-center gap-2 hover:text-[var(--color-primary)]"
          >
            <Mail className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
            <span>{contactDetails.email}</span>
          </a>
          <p className="text-xs text-[var(--color-muted)]">{contactDetails.location}</p>
        </div>
      </div>
    </div>
  );
}
