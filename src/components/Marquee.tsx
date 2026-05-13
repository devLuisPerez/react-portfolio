const ITEMS = [
  'available for new work — q3 2026',
  'based in madrid · gmt+1',
  'hello@luismpd.dev',
  'full-stack · typescript · postgres · go',
  'replies within 48 hours',
];

function Track() {
  return (
    <span className="inline-flex gap-12 pr-12">
      {ITEMS.map((t, i) => (
        <span key={i} className="before:content-['✦'] before:mr-12">
          {t}
        </span>
      ))}
    </span>
  );
}

export function Marquee() {
  return (
    <div
      className="
        bg-fg text-bg overflow-hidden whitespace-nowrap
        py-3.5 border-t border-line
        text-[14px] uppercase tracking-[0.04em]
      "
    >
      <div className="inline-flex gap-12 animate-pf-marquee will-change-transform">
        <Track />
        <Track />
      </div>
    </div>
  );
}
