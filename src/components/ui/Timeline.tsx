import { Reveal } from './Reveal';

interface Row {
  period: string;
  title: string;
  place: string;
  detail: string;
  tags: string[];
}

export function Timeline({ rows }: { rows: Row[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {rows.map((r, i) => (
        <Reveal as="li" key={r.title + r.place} delay={i * 0.06}>
          <article className="-mx-4 grid gap-3 rounded-xl px-4 py-6 transition-colors hover:bg-paper sm:grid-cols-[12rem_1fr] sm:gap-8 sm:py-8">
            <div className="flex items-baseline gap-3 sm:block">
              <span className="font-serif text-sm italic text-muted">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="font-serif text-2xl italic text-ink sm:mt-1">{r.period}</p>
            </div>
            <div>
              <h3 className="font-serif text-3xl leading-tight text-ink">{r.title}</h3>
              <p className="mt-1 text-sm font-medium uppercase tracking-[0.1em] text-muted">
                {r.place}
              </p>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{r.detail}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
                {r.tags.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      ))}
    </ol>
  );
}
