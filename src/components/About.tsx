import { profile } from '../data/profile';
import { stats } from '../data/stats';
import { Counter } from './ui/Counter';
import { Icon } from './ui/Icon';
import { Reveal } from './ui/Reveal';
import { SectionHead } from './ui/SectionHead';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-paper">
      <div className="container-x">
        <Reveal>
          <dl className="grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-surface lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`p-6 sm:p-8 ${i % 2 === 1 ? 'border-l border-line' : ''} ${
                  i > 1 ? 'border-t border-line lg:border-t-0' : ''
                } ${i === 2 ? 'lg:border-l' : ''}`}
              >
                <dd className="font-serif leading-none tracking-tight text-ink">
                  {typeof s.value === 'number' ? (
                    <span className="text-5xl sm:text-6xl">
                      <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                    </span>
                  ) : (
                    <span className="text-3xl sm:text-5xl">{s.value}</span>
                  )}
                </dd>
                <dt className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="flex flex-col justify-between gap-8">
            <SectionHead id="about-title" eyebrow="About" title="Building for accessibility and community." />

            <Reveal delay={0.12}>
              <div className="flex items-center gap-4 rounded-xl border border-line bg-surface p-4">
                {profile.photo ? (
                  <img
                    src={profile.photo}
                    alt={profile.photoAlt}
                    className="h-14 w-14 shrink-0 rounded-full border border-line object-cover object-top"
                  />
                ) : (
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line bg-surface2 font-serif text-xl text-ink">
                    {profile.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-serif text-xl leading-tight text-ink">{profile.name}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-muted">
                    {profile.title} · {profile.location}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col justify-between gap-8 pt-2 lg:pt-8">
            <div className="space-y-5 text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
              {profile.about.map((p, i) => (
                <Reveal key={i} delay={0.08 + i * 0.06}>
                  <p className={i === 0 ? 'text-ink' : ''}>{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.22}>
              <div className="flex flex-wrap gap-3 border-t border-line pt-6">
                <a href="#work" className="btn btn-primary">
                  View selected work
                  <Icon name="arrow" size={16} />
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Get in touch
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
