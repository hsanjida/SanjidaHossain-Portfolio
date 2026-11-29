import { useEffect } from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';
import { Icon } from './ui/Icon';
import { Reveal } from './ui/Reveal';

const statusClass = {
  Completed: 'bg-[#e3f5ec] text-landed',
  Ongoing: 'bg-surface2 text-ink border border-line',
  'In development': 'bg-[#fdf1dc] text-warn',
} as const;

export function ProjectDetails({ id }: { id: string }) {
  const project = projects.find((item) => item.id === id);

  useEffect(() => {
    document.title = project ? `${project.title} | ${profile.name}` : `Project not found | ${profile.name}`;
  }, [project]);

  if (!project) {
    return (
      <main className="container-x flex min-h-screen flex-col items-start justify-center gap-5">
        <p className="eyebrow">Project</p>
        <h1 className="h2">Project not found.</h1>
        <a href="/#work" className="btn btn-primary">
          Back to portfolio
        </a>
      </main>
    );
  }

  const index = projects.indexOf(project) + 1;

  return (
    <>
      <ScrollProgress />
      <header id="top" className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:px-8">
          <a href="/#top" className="font-serif text-[23px] leading-none tracking-tight text-ink" aria-label={`${profile.name}, back to portfolio`}>
            Sanjida <em className="text-muted">Hossain</em>
          </a>
          <a href={profile.cvPath} download className="btn btn-primary !min-h-[40px] !px-4 !py-2 text-xs uppercase tracking-[0.1em]">
            <Icon name="download" size={15} />
            <span className="hidden sm:inline">Download CV</span>
            <span className="sm:hidden">CV</span>
          </a>
        </div>
      </header>

      <main id="main" className="relative min-h-[80svh] bg-paper pb-20 pt-28 sm:pt-36">
        <div className="container-x">
          <a href="/#work" className="btn btn-ghost">
            <Icon name="arrow" size={16} className="rotate-180" />
            Back to projects
          </a>
          <Reveal>
            <article className="card mt-8 overflow-hidden">
              {project.image ? (
                <div className="border-b border-line bg-surface2">
                  <img {...project.image} decoding="async" className="max-h-[36rem] w-full object-contain" />
                </div>
              ) : (
                <div className="flex min-h-52 items-end justify-between gap-6 border-b border-line bg-surface2 p-7 sm:min-h-64 sm:p-10">
                  <span aria-hidden="true" className="font-serif text-8xl italic leading-none text-ink/25 sm:text-9xl">
                    {String(index).padStart(2, '0')}
                  </span>
                  <ul className="flex max-w-[65%] flex-wrap justify-end gap-2" aria-label="Technologies">
                    {project.stack.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.14em] text-muted">
                  <span>{project.kind}</span>
                  {project.period && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{project.period}</span>
                    </>
                  )}
                  {project.status && <span className={`pill ${statusClass[project.status]}`}>{project.status}</span>}
                </div>
                <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-6xl">
                  {project.title}
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{project.summary}</p>
                <h2 className="mt-10 font-serif text-3xl text-ink">Project details</h2>
                <ul className="mt-5 max-w-3xl space-y-3">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-muted">
                      <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-ink" />
                      {item}
                    </li>
                  ))}
                </ul>
                {project.links.length > 0 && (
                  <div className="mt-9 flex flex-wrap gap-3 border-t border-line pt-6">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn ${link.label === 'Live' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        {link.label}
                        <Icon name="arrow" size={16} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
