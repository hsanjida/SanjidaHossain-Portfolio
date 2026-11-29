import { useRef, useState, type PointerEvent } from 'react';
import { useReducedMotion } from 'framer-motion';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { useFinePointer } from '../hooks/useFinePointer';
import { Icon } from './ui/Icon';

const socials = [
  { label: 'GitHub', href: profile.links.github, icon: 'github', external: true },
  { label: 'LinkedIn', href: profile.links.linkedin, icon: 'linkedin', external: true },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'mail', external: false },
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const titleRef = useRef<HTMLSpanElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();

  function resetTitle() {
    for (const glyph of titleRef.current?.querySelectorAll<HTMLElement>('.hero-letter') ?? []) {
      glyph.style.removeProperty('--scatter-x');
      glyph.style.removeProperty('--scatter-y');
      glyph.style.removeProperty('--scatter-angle');
    }
  }

  function scatterTitle(event: PointerEvent<HTMLHeadingElement>) {
    if (!finePointer || reducedMotion || event.pointerType === 'touch') return;

    const letters = titleRef.current?.querySelectorAll<HTMLElement>('.hero-letter');
    if (!letters) return;

    letters.forEach((letter, idx) => {
      const bounds = letter.getBoundingClientRect();
      const dx = bounds.left + bounds.width / 2 - event.clientX;
      const dy = bounds.top + bounds.height / 2 - event.clientY;
      const radius = Math.min(160, bounds.height * 0.85);
      const proximity = Math.max(0, 1 - Math.hypot(dx, dy * 0.5) / radius);
      const force = proximity ** 2;
      const direction = dx < 0 ? -1 : 1;
      const lift = idx % 2 === 0 ? -1 : 1;

      letter.style.setProperty('--scatter-x', `${direction * force * 0.22}em`);
      letter.style.setProperty('--scatter-y', `${lift * force * 0.29}em`);
      letter.style.setProperty('--scatter-angle', `${lift * force * 19}deg`);
    });
  }

  const project = projects[index];
  const move = (step: number) =>
    setIndex((current) => (current + step + projects.length) % projects.length);

  return (
    <section id="top" aria-labelledby="hero-title" className="hero">
      <div className="hero-portrait">
        {profile.photo ? (
          <img src={profile.photo} alt={profile.photoAlt} fetchPriority="high" />
        ) : (
          <div role="img" aria-label={`${profile.name} monogram`} className="hero-monogram">
            {profile.initials}
          </div>
        )}
      </div>
      <div className="noise-overlay" aria-hidden="true" />

      <div className="hero-inner relative z-10">
        <div className="hero-enter flex flex-wrap items-center justify-between gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white/75">
          <p>Portfolio &amp; Resume</p>
          <p>{profile.location}</p>
        </div>

        <h1
          id="hero-title"
          className="hero-title mt-2"
          onPointerMove={scatterTitle}
          onPointerLeave={resetTitle}
          onPointerCancel={resetTitle}
        >
          <span className="sr-only">{profile.name}</span>
          <span ref={titleRef} aria-hidden="true" className="hero-title-line">
            {Array.from(profile.name, (letter, idx) =>
              letter === ' ' ? (
                ' '
              ) : (
                <span key={idx} className="hero-letter">
                  <span>{letter}</span>
                </span>
              ),
            )}
          </span>
        </h1>

        <div className="hero-bottom">
          <div className="hero-enter hero-bio">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/60">
                React, Next.js &amp; Node.js
              </p>
              <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                {profile.availability}
              </span>
            </div>
            <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,4.25rem)] leading-[0.95] tracking-tight text-white">
              {profile.title}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
              {profile.tagline}
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 border-t border-white/15 pt-4" aria-label="Links">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...(social.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="inline-flex min-h-10 items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-white/85 transition-colors hover:text-white"
                  >
                    <Icon name={social.icon} size={15} />
                    {social.label}
                    {social.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-enter hero-projects" role="group" aria-label="Selected projects">
            <div className="hero-project-track" aria-hidden="true">
              <span style={{ transform: `scaleX(${(index + 1) / projects.length})` }} />
            </div>
            <div className="mt-3 flex items-center gap-1">
              <button type="button" onClick={() => move(-1)} aria-label="Previous project" className="hero-arrow">
                ←
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Next project" className="hero-arrow">
                →
              </button>
              <span className="ml-auto text-[11px] font-medium uppercase tracking-[0.16em] text-white/60 tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
            </div>
            <div aria-live="polite" aria-atomic="true" className="mt-3">
              <div key={project.id} className="hero-project-copy">
                <a
                  href={`/projects/${project.id}`}
                  className="inline-flex items-start gap-2 font-serif text-2xl leading-tight text-white underline-offset-4 hover:underline"
                >
                  {project.title}
                  <Icon name="arrow" size={16} className="mt-1 shrink-0 text-white/70" />
                </a>
                <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-white/60">{project.kind}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
