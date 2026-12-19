import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { navLinks } from '../data/siteConfig';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus({ preventScroll: true });
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  }, []);

  const linkClass = (isActive: boolean) =>
    `rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-black/[0.06] text-[#1d1d1f] dark:bg-white/10 dark:text-white'
        : 'text-[#6e6e73] hover:bg-black/[0.04] hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:bg-white/10 dark:hover:text-white'
    }`;

  const mobileLinkClass = (isActive: boolean) =>
    `group relative flex min-h-[52px] items-center justify-between gap-3 rounded-2xl px-4 py-3 text-[15px] font-medium transition-all duration-200 ${
      isActive
        ? 'bg-action/[0.08] text-[#1d1d1f] ring-1 ring-action/15 dark:bg-white/10 dark:text-white dark:ring-[#7bb7e6]/20'
        : 'text-[#4b4b50] hover:bg-black/[0.04] hover:text-[#1d1d1f] dark:text-[#c7ccd2] dark:hover:bg-white/[0.06] dark:hover:text-white'
    }`;

  const menuTransition = reduce
    ? { duration: 0.01 }
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 print:hidden ${
          open
            ? 'border-black/10 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#111214]/95'
            : scrolled
              ? 'border-black/10 bg-white/85 shadow-[0_10px_30px_-24px_rgb(0_0_0_/_0.18)] backdrop-blur-xl dark:border-white/10 dark:bg-[#111214]/88 dark:shadow-[0_10px_30px_-24px_rgb(0_0_0_/_0.45)]'
              : 'border-black/5 bg-[#fbfbfd]/82 backdrop-blur-xl dark:border-white/10 dark:bg-[#111214]/82'
        }`}
      >
        <div className="container-site flex h-[72px] items-center justify-between gap-4">
          <Logo tone="dark" />

          <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => linkClass(isActive)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 xl:flex">
            <ThemeToggle className="shrink-0" />
            <Link
              to="/quote"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-action px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-action-dark hover:shadow-[0_12px_28px_-16px_rgb(0_113_227_/_0.55)]"
            >
              Get a Quote
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`group relative z-50 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-action/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:scale-[0.96] xl:hidden ${
              open
                ? 'border-action/20 bg-action/10 text-action shadow-[0_10px_24px_-16px_rgb(0_113_227_/_0.55)] dark:border-[#7bb7e6]/25 dark:bg-[#7bb7e6]/10 dark:text-[#a9d4f5]'
                : 'border-black/10 bg-white/75 text-[#1d1d1f] shadow-[0_8px_20px_-16px_rgb(0_0_0_/_0.28)] hover:border-black/15 hover:bg-white dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15'
            }`}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden className="relative block h-[14px] w-5">
              <motion.span
                className="absolute left-0 top-0 block h-[1.75px] w-5 rounded-full bg-current"
                animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.span
                className="absolute left-0 top-[6px] block h-[1.75px] rounded-full bg-current"
                animate={open ? { opacity: 0, x: 8, width: 8 } : { opacity: 1, x: 0, width: 16 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              />
              <motion.span
                className="absolute left-0 top-[12px] block h-[1.75px] rounded-full bg-current"
                animate={open ? { y: -6, rotate: -45, width: 20 } : { y: 0, rotate: 0, width: 12 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-menu"
              ref={panelRef}
              key="mobile-menu"
              initial={reduce ? { opacity: 1 } : { opacity: 0, height: 0, y: -8 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, height: 'auto', y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0, y: -8 }}
              transition={menuTransition}
              className="overflow-hidden border-t border-black/10 bg-white/96 backdrop-blur-xl dark:border-white/10 dark:bg-[#111214]/96 xl:hidden"
            >
              <nav
                aria-label="Mobile"
                className="container-site max-h-[calc(100dvh-72px)] overflow-y-auto py-5"
              >
                <p className="eyebrow px-1 pb-3 text-[#6e6e73] dark:text-[#a1a1a6]">Navigation</p>

                <div className="flex flex-col gap-1.5">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.label}
                      initial={reduce ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        reduce ? { duration: 0.01 } : { delay: 0.03 + i * 0.025, duration: 0.22, ease: 'easeOut' }
                      }
                    >
                      <NavLink
                        to={link.to}
                        end={link.to === '/'}
                        onClick={close}
                        className={({ isActive }) => mobileLinkClass(isActive)}
                      >
                        {({ isActive }) => (
                          <>
                            <span className="flex items-center gap-3">
                              <span
                                aria-hidden
                                className={`h-1.5 w-1.5 rounded-full transition-all duration-200 ${
                                  isActive ? 'scale-100 bg-action' : 'scale-75 bg-black/15 dark:bg-white/20'
                                }`}
                              />
                              {link.label}
                            </span>
                            <ArrowRight
                              size={16}
                              aria-hidden
                              className={`transition-transform duration-200 ${
                                isActive
                                  ? 'translate-x-0 text-action'
                                  : 'text-[#86868b] group-hover:translate-x-0.5 group-hover:text-[#1d1d1f] dark:group-hover:text-white'
                              }`}
                            />
                          </>
                        )}
                      </NavLink>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reduce
                      ? { duration: 0.01 }
                      : { delay: 0.03 + navLinks.length * 0.025, duration: 0.22, ease: 'easeOut' }
                  }
                  className="mt-5 space-y-4 border-t border-black/10 pt-4 dark:border-white/10"
                >
                  <div className="flex items-center justify-between rounded-2xl border border-black/10 bg-[#f5f5f7]/80 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
                    <div>
                      <p className="text-sm font-medium text-[#1d1d1f] dark:text-white">Appearance</p>
                      <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">Switch light or dark mode</p>
                    </div>
                    <ThemeToggle className="shrink-0" />
                  </div>

                  <Link
                    to="/quote"
                    onClick={close}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-action px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-16px_rgb(0_113_227_/_0.7)] transition-all duration-300 hover:bg-action-dark active:scale-[0.99]"
                  >
                    Get a Quote
                    <ArrowRight size={16} aria-hidden />
                  </Link>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {open && (
          <motion.button
            type="button"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-40 bg-[#1d1d1f]/10 backdrop-blur-[2px] xl:hidden dark:bg-black/35"
          />
        )}
      </AnimatePresence>
    </>
  );
}

