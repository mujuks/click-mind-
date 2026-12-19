import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { Logo } from './Logo';
import { navLinks } from '../data/siteConfig';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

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
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = panel?.querySelectorAll<HTMLElement>('a, button');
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

  const close = useCallback(() => setOpen(false), []);

  const handleLinkClick = () => {
    close();
    toggleRef.current?.focus({ preventScroll: true });
  };

  const linkClass = (isActive: boolean) =>
    `rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
      isActive ? 'bg-black/[0.06] text-[#1d1d1f] dark:bg-white/10 dark:text-white' : 'text-[#6e6e73] hover:bg-black/[0.04] hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:bg-white/10 dark:hover:text-white'
    }`;

  const mobileLinkClass = (isActive: boolean) =>
    `relative flex min-h-[48px] items-center justify-between gap-3 rounded-xl px-4 py-3 text-base font-medium transition-colors duration-200 ${
      isActive ? 'bg-[#f5f5f7] text-[#1d1d1f] before:absolute before:left-0 before:top-1/2 before:h-6 before:w-1 before:-translate-y-1/2 before:rounded-full before:bg-action dark:bg-white/10 dark:text-white' : 'text-[#6e6e73] hover:bg-[#f5f5f7] hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:bg-white/10 dark:hover:text-white'
    }`;

  return (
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
              onClick={handleLinkClick}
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
            onClick={handleLinkClick}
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
          className="relative z-50 flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-white/70 text-[#1d1d1f] backdrop-blur transition-all duration-300 hover:bg-white active:scale-95 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15 xl:hidden"
        >
          <span className="relative block h-5 w-5">
            <motion.span
              className="absolute left-0 top-1 block h-0.5 w-5 rounded-full bg-current"
              animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
            />
            <motion.span
              className="absolute left-0 top-[9px] block h-0.5 w-5 rounded-full bg-current"
              animate={open ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="absolute left-0 top-[17px] block h-0.5 w-5 rounded-full bg-current"
              animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-black/10 bg-white/96 backdrop-blur-xl dark:border-white/10 dark:bg-[#111214]/96 xl:hidden"
          >
            <nav aria-label="Mobile" className="container-site flex flex-col gap-1 py-5">
              <p className="eyebrow px-4 pb-2 text-[#6e6e73] dark:text-[#a1a1a6]">Menu</p>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.3 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={handleLinkClick}
                    className={({ isActive }) => mobileLinkClass(isActive)}
                  >
                    {link.label}
                    <ArrowRight size={16} className="text-[#86868b]" aria-hidden />
                  </NavLink>
                </motion.div>
              ))}

                            <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + navLinks.length * 0.04, duration: 0.3 }}
                className="mt-4 space-y-4 border-t border-black/10 pt-4 dark:border-white/10"
              >
                <div className="flex items-center justify-between rounded-xl border border-black/10 bg-[#f5f5f7] px-3 py-2 dark:border-white/10 dark:bg-white/5"><span className="text-sm font-medium text-[#6e6e73] dark:text-[#a1a1a6]">Theme</span><ThemeToggle className="shrink-0" /></div>
                <Link
                  to="/quote"
                  onClick={handleLinkClick}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-action px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-action-dark active:scale-[0.98]"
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
  );
}



