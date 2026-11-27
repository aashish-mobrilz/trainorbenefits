import { LayoutTemplate, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export function PrototypeToolbar() {
  const { theme, setTheme } = useTheme();

  return (
    <aside
      aria-label="Prototype design version switcher"
      className="bg-[#101c16] text-white border-b border-white/15 text-xs"
    >
      <div className="theme-container py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-white/85">
          <span className="inline-flex items-center px-2 py-0.5 rounded bg-white/10 font-semibold uppercase tracking-wider text-[10px] text-[#e99e67] whitespace-nowrap">
            Design Prototype
          </span>
          <span className="hidden md:inline">
            Switch between the two distinct UI/UX design concepts:
          </span>
        </div>

        <div
          role="group"
          aria-label="Select design version"
          className="inline-flex rounded-md bg-white/10 p-0.5"
        >
          <button
            type="button"
            onClick={() => setTheme('modern')}
            aria-pressed={theme === 'modern'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap transition cursor-pointer ${
              theme === 'modern'
                ? 'bg-[#e87a24] text-white shadow-sm'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Design A</span>
          </button>
          <button
            type="button"
            onClick={() => setTheme('editorial')}
            aria-pressed={theme === 'editorial'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap transition cursor-pointer ${
              theme === 'editorial'
                ? 'bg-[#faf7f0] text-[#14221a] shadow-sm'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <LayoutTemplate className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Design B</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
