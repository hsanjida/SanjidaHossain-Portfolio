import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { useId, useState } from 'react';
import { faqs } from '../data/faq';
import { Icon } from './ui/Icon';
import { Reveal } from './ui/Reveal';
import { SectionHead } from './ui/SectionHead';

export function Faq() {
  const base = useId();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="section section-tinted">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
        <div>
          <SectionHead id="faq-title" eyebrow="FAQ" title="Frequently asked questions" />
          <Reveal delay={0.15}>
            <p className="mt-6 text-muted">
              Something else?{' '}
              <a href="#contact" className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink">
                Send me a message.
              </a>
            </p>
          </Reveal>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={f.q} delay={i * 0.04}>
                <div className="py-1">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${base}-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-serif text-2xl text-ink transition-colors hover:text-muted sm:text-[26px]"
                    >
                      {f.q}
                      <span
                        aria-hidden="true"
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-ink bg-ink text-paper'
                            : 'border-line bg-paper text-ink'
                        }`}
                      >
                        <Icon name="plus" size={15} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        id={`${base}-${i}`}
                        role="region"
                        aria-label={f.q}
                        className="overflow-hidden"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="max-w-prose pb-6 pr-10 leading-relaxed text-muted">{f.a}</p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
