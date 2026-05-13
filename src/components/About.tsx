import { Section } from "./Section";
import { data } from "../data";

export function About() {
  return (
    <Section
      id="about"
      index="01"
      title="Sobre mi"
      count="3 Parrafos · Menos de 1 minuto de lectura"
    >
      <div className="grid grid-cols-[80px_1fr_1fr] gap-8 max-[880px]:grid-cols-[60px_1fr]">
        <div className="max-[880px]:hidden" />
        <div>
          {data.bio_long.map((p, i) => (
            <p
              key={i}
              className="m-0 mb-3.5 max-w-prosem text-[14px] leading-[1.65]"
            >
              {p}
            </p>
          ))}
        </div>
        <div className="border border-line p-5 self-start max-[880px]:col-start-2">
          <div className="text-2xs uppercase tracking-[0.1em] text-muted mb-3.5">
            currently / 2026
          </div>
          {data.currently.map((line, i) => (
            <div
              key={i}
              className="
                relative pl-5 py-2 text-[13px]
                border-t border-dashed border-line-soft first:border-t-0
                before:content-['→'] before:absolute before:left-0 before:top-2
                before:text-muted
              "
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
