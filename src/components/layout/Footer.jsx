import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { contactDetails, primaryNavigation } from '../../data/navigation';
import { serviceCategories } from '../../data/services';

export function Footer() {
  const { theme } = useTheme();
  const linkWithTheme = (to) => `${to}?design=${theme}`;

  return (
    <footer className="mt-auto bg-[#102118] text-white border-t border-white/10">
      <div className="theme-container py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link to={linkWithTheme('/')} className="inline-flex items-center gap-3">
              <img
                src={contactDetails.logoSrc}
                alt={contactDetails.logoAlt}
                width="48"
                height="68"
                className="h-14 w-auto object-contain bg-white/95 rounded-md p-1"
              />
              <div>
                <span className="block font-[var(--font-heading)] font-bold text-lg text-white">
                  {contactDetails.brandName}
                </span>
                <span className="block text-xs text-white/75">
                  The Florida Benefits Guru
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              Independent, carrier-agnostic employee benefits consulting for Florida employers.
              Clear strategy, compliance confidence, and year-round advocacy.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d9b636] mb-4 font-[var(--font-body)]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {primaryNavigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={linkWithTheme(item.to)}
                    className="text-white/80 hover:text-white transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d9b636] mb-4 font-[var(--font-body)]">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {serviceCategories.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`${linkWithTheme('/services')}#${svc.id}`}
                    className="text-white/80 hover:text-white transition"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d9b636] mb-4 font-[var(--font-body)]">
              Contact & Service Area
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li>
                <a
                  href={contactDetails.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-white transition"
                >
                  <Phone className="w-4 h-4 text-[#e99e67] shrink-0" aria-hidden="true" />
                  <span>{contactDetails.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={contactDetails.emailHref}
                  className="inline-flex items-center gap-2 hover:text-white transition"
                >
                  <Mail className="w-4 h-4 text-[#e99e67] shrink-0" aria-hidden="true" />
                  <span>{contactDetails.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#e99e67] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {contactDetails.location}
                  <span className="block text-xs text-white/65">
                    {contactDetails.serviceArea}
                  </span>
                </span>
              </li>
              <li>
                <a
                  href={contactDetails.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#d9b636] hover:text-white font-medium transition"
                >
                  <span>Book a 30-Min Strategy Call</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75">
          <p>© 2026 {contactDetails.brandName}. All rights reserved.</p>
          <p>
            Designed and Developed by{' '}
            <a
              href="https://Mobrilz.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-semibold underline decoration-[#e99e67] underline-offset-4 hover:text-[#d9b636] transition"
            >
              Mobrilz
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
