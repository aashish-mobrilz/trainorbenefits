import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

export function Accordion({ items, defaultOpenId = null }) {
  const { isModern } = useTheme();
  const [openId, setOpenId] = useState(defaultOpenId);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const btnId = `faq-btn-${item.id}`;

        return (
          <div
            key={item.id}
            className={`border transition-colors bg-[var(--color-surface)] ${
              isModern ? 'rounded-2xl' : 'rounded-lg'
            } ${
              isOpen
                ? 'border-[var(--color-primary)] shadow-[var(--shadow-card)]'
                : 'border-[var(--color-border)]'
            }`}
          >
            <h3 className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 md:px-6 md:py-5 text-left cursor-pointer"
              >
                <span className="text-base md:text-lg font-semibold text-[var(--color-text)]">
                  {item.question}
                </span>
                <span
                  className={`shrink-0 w-8 h-8 flex items-center justify-center transition-transform duration-200 ${
                    isModern
                      ? 'rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                      : 'rounded-md bg-[var(--color-surface-alt)] text-[var(--color-primary)]'
                  } ${isOpen ? 'rotate-180' : ''}`}
                >
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="px-5 pb-5 md:px-6 md:pb-6 border-t border-[var(--color-border)]/70 pt-4"
            >
              <p className="text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                {item.answer}
              </p>
              {item.bullets && item.bullets.length > 0 && (
                <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-2">
                  {item.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-sm text-[var(--color-text)]"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
