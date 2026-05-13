import { Section } from './Section';
import { data } from '../data';
import { useAlienTypewriter } from '../hooks/useAlienTypewriter';

function AlienItem() {
  const alienRef = useAlienTypewriter(120, 60, 1200);

  return (
    <div
      className="
        grid grid-cols-[80px_160px_1fr] gap-6 py-[22px]
        border-t border-line
        max-[720px]:grid-cols-[60px_1fr] max-[720px]:gap-4
      "
    >
      <span className="num text-[24px] font-bold tracking-tight leading-none text-orange-500">
        2027
        <br />
        <span className="text-orange-400 font-normal">— —</span>
      </span>
      <div>
        <div className="font-normal text-[16px] text-orange-500">ᚠᛇᚻᛒᛈᚱᚷᛋ</div>
        <div className="mt-1 text-orange-400 text-[12px] uppercase tracking-[0.06em]">
          ᛚᚫᛞ · ᚣᛝᚦᛟ
        </div>
      </div>
      <div className="max-w-[60ch] text-[14px] leading-relaxed text-orange-500 font-mono max-[720px]:col-span-2 min-h-[2.5em]">
        <span ref={alienRef} />
        <span className="inline-block w-[2px] h-[1em] bg-orange-500 align-middle ml-[2px] animate-pf-blink" />
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      title="Experience — chronological"
      count={`${data.experience.length + 1} positions · 2017 — present`}
    >
      <AlienItem />
      {data.experience.map((e, i) => (
        <div
          key={i}
          className="
            grid grid-cols-[80px_160px_1fr] gap-6 py-[22px]
            border-t border-line last-of-type:border-b
            max-[720px]:grid-cols-[60px_1fr] max-[720px]:gap-4
          "
        >
          <span className="num text-[24px] font-bold tracking-tight leading-none">
            {e.from}
            <br />
            <span className="text-muted font-normal">— {e.to}</span>
          </span>
          <div>
            <div className="font-bold text-[16px]">{e.org}</div>
            <div className="mt-1 text-muted text-[12px] uppercase tracking-[0.06em]">
              {e.role}
            </div>
          </div>
          <div className="max-w-[60ch] text-[14px] leading-relaxed max-[720px]:col-span-2">
            {e.detail}
          </div>
        </div>
      ))}
    </Section>
  );
}
