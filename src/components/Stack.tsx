import { Section } from './Section';
import { data } from '../data';

export function Stack() {
  const tools = Object.values(data.stack).flat().length;
  const areas = Object.keys(data.stack).length;
  return (
    <Section
      id="stack"
      index="03"
      title="Stack — daily drivers"
      count={`${tools} tools across ${areas} areas`}
    >
      {Object.entries(data.stack).map(([k, v], i) => (
        <div
          key={k}
          className="
            grid grid-cols-[80px_160px_1fr] gap-6 items-baseline
            py-3.5 border-t border-line last-of-type:border-b
            max-[720px]:grid-cols-[60px_1fr]
          "
        >
          <span className="num text-[11px] text-muted">3.{i + 1}</span>
          <span className="text-[12px] uppercase tracking-[0.1em] font-bold">
            {k}
          </span>
          <div className="flex flex-wrap text-[13px] max-[720px]:col-span-2">
            {v.map((item, j) => (
              <span
                key={item}
                className={
                  'py-0.5 pr-2.5 mr-2.5 transition-colors hover:text-muted ' +
                  (j === v.length - 1
                    ? 'border-r-0 mr-0'
                    : 'border-r border-line-soft')
                }
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
