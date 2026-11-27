import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { TestimonialCard } from './TestimonialCard';

export function TestimonialCarousel({ items }) {
  const { isModern } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);

  const total = items.length;
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  if (isModern) {
    // Version 2: 2-up responsive card carousel on desktop, 1-up on mobile
    const firstItem = items[activeIndex];
    const secondItem = items[(activeIndex + 1) % total];

    return (
      <div aria-roledescription="carousel" aria-label="Client Reviews Carousel">
        <div className="grid gap-6 md:grid-cols-2">
          <TestimonialCard item={firstItem} />
          <div className="hidden md:block">
            <TestimonialCard item={secondItem} />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial slide">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show testimonial ${idx + 1} of ${total}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-8 bg-[var(--color-primary)]'
                    : 'w-2.5 bg-[var(--color-border-strong)] hover:bg-[var(--color-primary)]/50'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] inline-flex items-center justify-center transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] inline-flex items-center justify-center transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Version 1: Strategic Editorial — single wide spotlight quote carousel
  const current = items[activeIndex];

  return (
    <div
      aria-roledescription="carousel"
      aria-label="Client Reviews Editorial Carousel"
      className="border border-[var(--color-border)] bg-[var(--color-surface-alt)]/70 rounded-lg p-7 sm:p-10 md:p-12"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center px-3 py-1 rounded bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            {current.sector}
          </span>
          <span className="text-xs text-[var(--color-muted)]">{current.statusLabel}</span>
        </div>

        <span className="text-sm font-semibold tabular-nums text-[var(--color-text-secondary)]">
          {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      <div className="py-8 md:py-10 max-w-4xl">
        <Quote className="w-8 h-8 text-[var(--color-accent)] mb-4" aria-hidden="true" />
        <blockquote className="font-[var(--font-heading)] text-xl sm:text-2xl md:text-[1.75rem] leading-snug text-[var(--color-text)]">
          “{current.quote}”
        </blockquote>
      </div>

      <div className="pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-base font-semibold text-[var(--color-text)]">
            {current.attributionName}
          </p>
          <p className="text-xs text-[var(--color-muted)] mt-0.5">{current.attributionRole}</p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] inline-flex items-center justify-center transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] inline-flex items-center justify-center transition cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
