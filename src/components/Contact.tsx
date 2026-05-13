import { Section } from "./Section";
import { data } from "../data";

export function Contact() {
  return (
    <Section
      id="contact"
      index="06"
      title="Contact — say hi"
      count="replies within 48h"
    >
      <div className="flex flex-col items-center text-center">
        <div className="w-full max-w-[700px]">
          <div className="text-[clamp(24px,3.5vw,42px)] font-bold tracking-tightest leading-[1.05] mb-8 pf-balance">
            Tienes algo interesante?
            <br />
            Escribeme{" "}
            <a
              href={`mailto:${data.email}`}
              className="border-b-[4px] border-line transition-colors duration-150 hover:border-muted"
            >
              {data.email}
            </a>
            .
          </div>
          <div
            className="
              grid grid-cols-2 gap-0 border-t border-line w-full
              max-[720px]:grid-cols-1
            "
          >
            {data.social.map((s, i) => (
              <a
                key={s.label}
                href={s.url}
                target={s.url.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer noopener"
                className={
                  "group flex items-baseline justify-between py-[18px] " +
                  "border-b border-line " +
                  (i % 2 === 0
                    ? "pr-6 max-[720px]:pr-0 border-r border-line max-[720px]:border-r-0"
                    : "pl-6 max-[720px]:pl-0")
                }
              >
                <span className="text-[11px] uppercase tracking-[0.08em] text-muted">
                  {s.label}
                </span>
                <span className="font-bold group-hover:underline underline-offset-4">
                  {s.handle}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
