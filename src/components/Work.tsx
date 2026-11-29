import { projects } from '../data/projects';
import { Icon } from './ui/Icon';
import { Reveal } from './ui/Reveal';
import { SectionHead } from './ui/SectionHead';
import { TiltCard } from './ui/TiltCard';

const statusClass = {
  Completed: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25',
  Ongoing: 'bg-white/10 text-white/90 border border-white/20',
  'In development': 'bg-amber-500/15 text-amber-300 border border-amber-500/25',
} as const;

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-dark overflow-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      <div className="container-x relative z-10">
        <SectionHead
          id="work-title"
          eyebrow="Work"
          title="Selected projects."
          intro="Projects in web development, color vision accessibility, and community organizing."
          dark
        />
        <ul className="work-grid mt-14 grid gap-x-6 gap-y-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 2) * 0.08}>
              <TiltCard className="card-dark group h-full overflow-hidden transition-colors hover:border-white/25">
                <article className="flex h-full flex-col">
                  {p.image ? (
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-white/15 bg-[#1a1a1a]">
                      <img
                        {...p.image}
                        loading="lazy"
                        decoding="async"
                        className={`absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          p.id === 'dval' ? 'object-cover' : 'object-contain p-3'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-4 rounded-full border border-white/15 bg-obsidian/80 px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] text-white/80 backdrop-blur-sm"
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                  ) : (
                    <div className="relative flex aspect-[16/10] items-end justify-between overflow-hidden border-b border-white/15 bg-gradient-to-br from-[#1f1f1f] to-[#111111] p-6">
                      <span aria-hidden="true" className="font-serif text-7xl italic leading-none text-white/25">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <ul className="flex max-w-[60%] flex-wrap justify-end gap-1.5" aria-label="Technologies">
                        {p.stack.map((t) => (
                          <li key={t} className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-white/80">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">
                        {p.kind}
                      </span>
                      {p.status && <span className={`pill ${statusClass[p.status]}`}>{p.status}</span>}
                    </div>
                    <h3 className="mt-3 font-serif text-3xl leading-tight text-white sm:text-4xl">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                      {p.summary}
                    </p>
                    <ul className="mb-7 mt-4 space-y-2 text-sm text-white/65">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/50" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-5">
                      <a href={`/projects/${p.id}`} className="btn btn-dark-ghost">
                        Project details
                        <Icon name="arrow" size={15} />
                      </a>
                      {p.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`btn ${l.label === 'Live' ? 'btn-dark-primary' : 'btn-dark-ghost'}`}
                        >
                          {l.label}
                          <span className="sr-only">
                            {' '}
                            for {p.title.split(':')[0]} (opens in a new tab)
                          </span>
                          <Icon name="arrow" size={15} />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
