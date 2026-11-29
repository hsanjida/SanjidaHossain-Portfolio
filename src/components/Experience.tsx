import { education } from '../data/education';
import { experience } from '../data/experience';
import { Reveal } from './ui/Reveal';
import { SectionHead } from './ui/SectionHead';

interface Row {
  period: string;
  title: string;
  place: string;
  detail: string;
  tags: string[];
}

function List({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <div>
      <Reveal>
        <h3 className="mb-5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          {label}
        </h3>
      </Reveal>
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
                <h4 className="font-serif text-3xl leading-tight text-ink">{r.title}</h4>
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
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="section section-tinted">
      <div className="container-x">
        <SectionHead id="exp-title" eyebrow="Experience" title="Experience and education" />
        <div className="mt-14 space-y-16">
          <List label="Experience & awards" rows={experience} />
          <List label="Education" rows={education} />
        </div>
      </div>
    </section>
  );
}
