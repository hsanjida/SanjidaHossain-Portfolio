import { experience } from '../data/experience';
import { SectionHead } from './ui/SectionHead';
import { Timeline } from './ui/Timeline';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="section section-tinted">
      <div className="container-x">
        <SectionHead id="exp-title" eyebrow="Experience" title="Experience & awards" />
        <div className="mt-14">
          <Timeline rows={experience} />
        </div>
      </div>
    </section>
  );
}
