import type { ReactNode } from 'react';

export interface SectionProps {
  id: string;
  index: string;
  title: string;
  count?: ReactNode;
  children: ReactNode;
}

export function Section({ id, index, title, count, children }: SectionProps) {
  return (
    <section
      id={id}
      className="py-[var(--sec-pad,96px)]"
    >
      <div className="grid grid-cols-[80px_1fr_auto] sm:grid-cols-[60px_1fr_auto] gap-8 items-baseline mb-12 pb-3 border-b border-line max-sm:grid-cols-[60px_1fr] max-sm:gap-4">
        <div className="text-[11px] text-muted tracking-[0.08em] num">{index}</div>
        <h2 className="text-[16px] m-0 uppercase tracking-widest font-extrabold">
          {title}
        </h2>
        {count !== undefined && (
          <div className="text-[11px] text-muted tracking-[0.04em] num max-sm:col-start-2">
            {count}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}
