import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { Icon } from './ui/Icon';

const ids = profile.nav.filter((n) => !('href' in n)).map((n) => n.id);

export function Navbar({ page }: { page?: 'certifications' }) {
  const section = useActiveSection(ids);
  const active = page || section || 'top';
  const home = page ? '/' : '';
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-line bg-paper/90 text-ink backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-8"
        >
          <a
            href={`${home}#top`}
            className="font-serif text-[23px] leading-none tracking-tight text-ink"
            aria-label="Sanjida Hossain, back to top"
          >
            Sanjida <em className="text-muted">Hossain</em>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {profile.nav.map((n) => (
              <li key={n.id}>
                <a
                  href={'href' in n ? n.href : `${home}#${n.id}`}
                  aria-current={active === n.id ? (page ? 'page' : 'location') : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                    active === n.id
                      ? 'bg-ink text-paper'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href={profile.cvPath} download className="btn btn-primary !min-h-[40px] !px-4 !py-2 text-xs uppercase tracking-[0.1em]">
              <Icon name="download" size={15} />
              <span className="hidden sm:inline">Download CV</span>
              <span className="sm:hidden">CV</span>
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name={open ? 'close' : 'menu'} size={19} />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <m.div
              id="mobile-menu"
              className="overflow-hidden border-t border-line bg-paper lg:hidden"
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <ul className="flex flex-col gap-1 p-3">
                {profile.nav.map((n) => (
                  <li key={n.id}>
                    <a
                      href={'href' in n ? n.href : `${home}#${n.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === n.id ? (page ? 'page' : 'location') : undefined}
                      className={`flex min-h-[46px] items-center gap-3 rounded-xl px-4 text-xs font-medium uppercase tracking-[0.15em] ${
                        active === n.id ? 'bg-ink text-paper' : 'text-ink hover:bg-surface2'
                      }`}
                    >
                      <Icon name={n.icon} size={16} />
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
