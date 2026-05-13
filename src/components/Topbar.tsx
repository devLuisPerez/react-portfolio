import { useClock } from '../hooks/useClock';
import type { SectionId, Theme } from '../types';

interface TopbarProps {
  active: SectionId | string;
  onJump: (id: SectionId) => void;
  onToggleTheme: () => void;
  theme: Theme;
}

const NAV: Array<[string, string, SectionId]> = [
  ['00', 'index', 'hero'],
  ['01', 'about', 'about'],
  ['02', 'work', 'work'],
  ['03', 'stack', 'stack'],
  ['04', 'experience', 'experience'],
  ['05', 'blog', 'notes'],
  ['06', 'contact', 'contact'],
];

export function Topbar({ active, onJump, onToggleTheme, theme }: TopbarProps) {
  const clock = useClock('Europe/Madrid');

  return (
    <header
      className="
        sticky top-0 z-30
        grid grid-cols-[240px_1fr_240px] gap-6 items-center
        max-[880px]:grid-cols-1 max-[880px]:gap-2
        px-14 py-3.5 max-[880px]:px-6 max-[880px]:py-3
        border-b-2 border-line bg-bg
        text-[11px] uppercase tracking-[0.06em]
      "
    >
      <div>
        <strong className="tracking-[0.02em]">L. PÉREZ DURAN</strong>{' '}
        <span className="text-muted">— full-stack</span>
      </div>

      <nav className="flex gap-[22px] justify-center flex-wrap max-[880px]:justify-start">
        {NAV.map(([n, name, id]) => {
          const isActive = active === id;
          return (
            <a
              key={id}
              href={'#' + id}
              onClick={(e) => {
                e.preventDefault();
                onJump(id);
              }}
              className={
                'pb-0.5 border-b transition-colors duration-150 ' +
                (isActive
                  ? 'text-fg border-fg'
                  : 'text-muted border-transparent hover:text-fg')
              }
            >
              {n}/{name}
            </a>
          );
        })}
      </nav>

      <div className="flex gap-[18px] justify-end items-center text-muted max-[880px]:justify-start">
        <span className="num">{clock || '—'}</span>
        <button
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="kbd cursor-pointer hover:bg-fg hover:text-bg transition-colors duration-150"
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </div>
    </header>
  );
}
