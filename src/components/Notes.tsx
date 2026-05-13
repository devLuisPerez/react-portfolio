import { Link } from 'react-router-dom';
import { Section } from './Section';
import { data } from '../data';

export function Notes() {
  const totalMins = data.notes.reduce((sum, n) => sum + n.mins, 0);
  const [featured, ...rest] = data.notes;

  return (
    <Section
      id="notes"
      index="05"
      title="Blog — recent"
      count={`${data.notes.length} pieces · ~${totalMins} min total`}
    >
      <div className="flex flex-col gap-4">
        {/* Featured card — full width */}
        <Link
          to={`/blog/${featured.slug}`}
          className="
            group relative flex flex-col justify-between
            border border-line rounded-sm p-8
            transition-all duration-200
            hover:bg-fg hover:text-bg hover:-translate-y-1.5 hover:shadow-[0_16px_40px_-8px_rgba(0,0,0,0.35)] hover:border-fg
            min-h-[220px]
          "
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] uppercase tracking-[0.1em] text-muted group-hover:text-bg/60 border border-line group-hover:border-bg/30 px-1.5 py-px transition-colors">
                {featured.tag}
              </span>
              <span className="text-[11px] text-muted group-hover:text-bg/60 num transition-colors">{featured.date}</span>
              <span className="text-[11px] text-muted group-hover:text-bg/60 num ml-auto transition-colors">{featured.mins} min read</span>
            </div>
            <h3 className="font-bold text-[clamp(20px,2.5vw,28px)] tracking-tight leading-[1.15] mb-3">
              {featured.title}
            </h3>
            <p className="text-[14px] text-muted group-hover:text-bg/70 leading-relaxed max-w-[65ch] transition-colors">
              {featured.blurb}
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2 text-[12px] uppercase tracking-[0.08em] font-bold">
            Read
            <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
          </div>
        </Link>

        {/* Rest — 3-column grid */}
        <div className="grid grid-cols-3 gap-4 max-[880px]:grid-cols-1 max-[1100px]:grid-cols-2">
          {rest.map((n, i) => (
            <Link
              key={i}
              to={`/blog/${n.slug}`}
              className="
                group flex flex-col justify-between
                border border-line rounded-sm p-6
                transition-all duration-200
                hover:bg-fg hover:text-bg hover:-translate-y-1.5 hover:shadow-[0_16px_40px_-8px_rgba(0,0,0,0.35)] hover:border-fg
                min-h-[180px]
              "
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] uppercase tracking-[0.1em] text-muted group-hover:text-bg/60 border border-line group-hover:border-bg/30 px-1.5 py-px transition-colors">
                    {n.tag}
                  </span>
                  <span className="text-[11px] text-muted group-hover:text-bg/60 num ml-auto transition-colors">{n.mins} min</span>
                </div>
                <h3 className="font-bold text-[16px] tracking-tight leading-[1.2] mb-2">
                  {n.title}
                </h3>
                <p className="text-[13px] text-muted group-hover:text-bg/70 leading-relaxed transition-colors">
                  {n.blurb}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.08em] font-bold text-muted group-hover:text-bg/80 transition-colors">
                Read
                <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
