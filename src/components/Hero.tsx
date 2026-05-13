import { data } from "../data";
import { useTypewriter } from "../hooks/useTypewriter";

const FULL_NAME = "Luis María\nPérez/Durán";

const META = [
  ["role", data.role],
  ["based", data.location],
  ["tz", data.timezone],
  ["status", data.status],
  ["site", "luismpd.dev"],
];

export function Hero() {
  const { displayed } = useTypewriter(FULL_NAME, 90);
  const [line1, line2 = ""] = displayed.split("\n");

  const slashIdx = line2.indexOf("/");
  const before = slashIdx >= 0 ? line2.slice(0, slashIdx) : line2;
  const after = slashIdx >= 0 ? line2.slice(slashIdx + 1) : "";
  const hasSlash = slashIdx >= 0;

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col border-b border-line"
    >
      {/* Label row */}
      <div className="pt-8 grid grid-cols-[80px_1fr] gap-8 text-[11px] uppercase tracking-[0.08em] text-muted">
        <div>00 / index</div>
        <div>portfolio · v1.2 · last updated 2026-05-09 · Zaragoza</div>
      </div>

      {/* Main content — vertically centered */}
      <div className="flex-1 flex items-center py-10">
        <div className="w-full grid grid-cols-[80px_1fr] gap-8">
          <div />

          <div className="flex flex-col">
            {/* Name + photo */}
            <div className="flex gap-10 items-start">
              <div className="flex-1">
                <div className="relative m-0 font-bold leading-[0.95] tracking-tightest text-[clamp(52px,7vw,99px)] [font-feature-settings:'ss01'_1]">
                  {/* Ghost — reserves full height, invisible */}
                  <h1 className="m-0 invisible font-bold leading-[0.95] tracking-tightest whitespace-pre-wrap" aria-hidden>
                    {"Luis María\n"}
                    {"Pérez"}
                    <span className="text-muted font-normal px-[0.08em]">/</span>
                    {"Durán"}
                  </h1>
                  {/* Typewriter — absolutely positioned on top */}
                  <h1 className="absolute inset-0 m-0 font-bold leading-[0.95] tracking-tightest" aria-live="polite">
                    {line1}
                    {displayed.includes("\n") && <br />}
                    {before}
                    {hasSlash && (
                      <span className="text-muted font-normal px-[0.08em]">
                        /
                      </span>
                    )}
                    {after}
                    <span className="inline-block w-[2px] h-[0.85em] bg-fg align-middle ml-[0.05em] animate-pf-blink" />
                  </h1>
                </div>
                <p className="mt-6 text-[14px] max-w-[52ch] leading-relaxed text-muted">
                  Desarrollador full-stack. Creo productos web pequeños y
                  fiables de principio a fin: desde el esquema hasta el script
                  de despliegue y la página de destino. Actualmente...
                </p>
              </div>

              {/* Photo */}
              <div className="shrink-0 w-[200px] max-[820px]:hidden">
                <div className="w-full aspect-[3/4] border border-line overflow-hidden bg-line-soft flex items-end justify-center relative">
                  <img
                    src="/photo.jpg"
                    alt="Luis María Pérez Duran"
                    className="absolute inset-0 w-full h-full object-cover object-top"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <span className="relative z-10 text-[10px] uppercase tracking-[0.08em] text-muted pb-3 select-none">
                    photo
                  </span>
                </div>
              </div>
            </div>

            {/* Metadata — centered items */}
            <div className="mt-10 grid grid-cols-5 border-t border-line max-[640px]:grid-cols-2">
              {META.map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-col items-center text-center gap-1.5 pt-4 pb-2 border-r border-line-soft last:border-r-0"
                >
                  <span className="text-muted text-[10px] uppercase tracking-[0.08em]">
                    {k}
                  </span>
                  <span className="font-semibold text-[12px]">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer row */}
      <div className="pb-7 grid grid-cols-[80px_1fr_auto] gap-8 items-center text-[11px] uppercase tracking-[0.08em] text-muted">
        <div />
        <div>
          scroll, or press <span className="kbd">⌘K</span> for commands
        </div>
        <div className="inline-flex items-center gap-2 text-fg">
          <span className="inline-block w-[22px] h-px bg-fg" /> scroll ↓
        </div>
      </div>
    </section>
  );
}
