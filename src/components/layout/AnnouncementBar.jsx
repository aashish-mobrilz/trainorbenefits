import { Mail, MapPin, Phone } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { contactDetails } from '../../data/navigation';

export function AnnouncementBar() {
  const { isModern } = useTheme();

  return (
    <div
      className={`border-b text-xs ${
        isModern
          ? 'bg-[var(--color-primary)] text-white border-transparent'
          : 'bg-[var(--color-primary-strong)] text-[var(--color-on-primary)] border-[var(--color-border)]'
      }`}
    >
      <div className="theme-container py-2 flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-white/90">
          <MapPin className="w-3.5 h-3.5 text-[var(--color-gold)] shrink-0" aria-hidden="true" />
          <span>{contactDetails.serviceArea}</span>
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={contactDetails.phoneHref}
            className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition"
          >
            <Phone className="w-3.5 h-3.5 text-[var(--color-gold)]" aria-hidden="true" />
            <span>{contactDetails.phoneDisplay}</span>
          </a>
          <a
            href={contactDetails.emailHref}
            className="hidden sm:inline-flex items-center gap-1.5 text-white/90 hover:text-white transition"
          >
            <Mail className="w-3.5 h-3.5 text-[var(--color-gold)]" aria-hidden="true" />
            <span>{contactDetails.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
