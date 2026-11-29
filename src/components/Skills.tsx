import { professionalSkills, skillGroups, spokenLanguages } from '../data/skills';
import { Reveal } from './ui/Reveal';
import { SectionHead } from './ui/SectionHead';

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section bg-paper">
      <div className="container-x">
        <SectionHead id="skills-title" eyebrow="Skills & tools" title="Across the stack" />
        <ul className="mt-14 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {skillGroups.map((g, i) => (
            <Reveal as="li" key={g.title} delay={(i % 2) * 0.07}>
              <div className="h-full border-t border-line py-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-3xl text-ink">{g.title}</h3>
                  <span className="font-serif text-sm italic text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={0.1}>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface p-6 sm:p-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                Professional
              </p>
              <p className="mt-3 font-serif text-2xl leading-snug text-ink">
                {professionalSkills.join(' · ')}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-6 sm:p-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                Spoken languages
              </p>
              <p className="mt-3 font-serif text-2xl leading-snug text-ink">
                {spokenLanguages.join(' · ')}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
