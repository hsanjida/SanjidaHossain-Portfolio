import { Reveal } from './Reveal';

export function SectionHead({
  id,
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className={`section-heading border-t pt-5 ${dark ? 'border-white/15' : 'border-line'}`}>
      <Reveal><p className={`eyebrow ${dark ? '!text-white/60' : ''}`}>{eyebrow}</p></Reveal>
      <Reveal delay={0.05}><h2 id={id} className={`h2 mt-5 max-w-4xl ${dark ? '!text-paper' : ''}`}>{title}</h2></Reveal>
      {intro && <Reveal delay={0.1}><p className={`mt-4 max-w-xl text-base leading-relaxed sm:text-lg ${dark ? 'text-white/70' : 'text-muted'}`}>{intro}</p></Reveal>}
    </div>
  );
}
