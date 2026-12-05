import { education } from '../data/education';
import { SectionHead } from './ui/SectionHead';
import { Timeline } from './ui/Timeline';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="container-x">
        <SectionHead id="education-title" eyebrow="Academic background" title="Education" />
        <div className="mt-14">
          <Timeline rows={education} />
        </div>
      </div>
    </section>
  );
}
