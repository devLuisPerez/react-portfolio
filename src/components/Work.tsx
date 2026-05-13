import { Section } from './Section';
import { data } from '../data';

export function Work() {
  return (
    <Section
      id="work"
      index="02"
      title={`Selected work — ${data.projects.length} of many`}
      count="2023 — 2025"
    >
      {/* Header row */}
      <div
        className="
          grid grid-cols-[60px_1fr_200px_140px_88px_28px] gap-[18px]
          items-baseline px-4 py-2.5
          text-2xs uppercase tracking-[0.08em] text-muted
          max-[880px]:hidden
        "
      >
        <span>idx</span>
        <span>name · blurb</span>
        <span>stack</span>
        <span>year / role</span>
        <span>status</span>
        <span />
      </div>

      {data.projects.map((p) => (
        <a
          key={p.n}
          href={`https://${p.url.replace(/^https?:\/\//, '')}`}
          target="_blank"
          rel="noreferrer noopener"
          className="
            group grid items-baseline gap-[18px]
            grid-cols-[60px_1fr_200px_140px_88px_28px]
            max-[880px]:grid-cols-[40px_1fr] max-[880px]:gap-x-4
            px-4 py-[22px]
            border-t border-line last-of-type:border-b
            cursor-pointer
            transition-colors duration-150 ease-out
            hover:bg-fg hover:text-bg
          "
        >
          <span className="num text-[11px] text-muted group-hover:text-bg/70">
            {p.n}
          </span>
          <div className="max-[880px]:col-start-2">
            <div className="font-bold text-[22px] tracking-tight">
              {p.name}
              <span className="ml-3 font-normal text-[11px] text-muted normal-case tracking-normal group-hover:text-bg/60 transition-colors">
                {p.url}
              </span>
            </div>
            <div className="mt-1.5 text-[13px] max-w-[52ch]">{p.blurb}</div>
          </div>
          <span className="text-[11px] text-muted group-hover:text-bg/70 max-[880px]:col-start-2">
            {p.stack}
          </span>
          <span className="text-[11px] text-muted group-hover:text-bg/70 max-[880px]:col-start-2">
            {p.year} · {p.role}
          </span>
          <span
            className="
              inline-block self-start max-[880px]:col-start-2
              text-2xs uppercase tracking-[0.06em]
              border border-line px-1.5 py-0.5
              group-hover:border-bg group-hover:text-bg
              transition-colors duration-150
            "
          >
            {p.status}
          </span>
          <span
            className="
              text-right text-[18px]
              opacity-0 -translate-x-1.5
              transition-[opacity,transform] duration-150
              group-hover:opacity-100 group-hover:translate-x-0
              max-[880px]:hidden
            "
          >
            →
          </span>
        </a>
      ))}
    </Section>
  );
}
