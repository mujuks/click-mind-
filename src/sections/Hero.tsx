import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Palette, Boxes, Star, Check, ArrowRight } from 'lucide-react';
import { ButtonLink } from '../components/Button';
import { Reveal } from '../components/Reveal';

type HeroCard = {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Code2;
  rotate: number;
  x: number;
  y: number;
  z: number;
  mx: number;
};

const heroCards: HeroCard[] = [
  { id: 'website-development', title: 'Website Development', subtitle: 'Modern, responsive and professional websites.', icon: Code2, rotate: -8, x: 0, y: 320, z: 1, mx: 0 },
  { id: 'graphic-design', title: 'Graphic Design', subtitle: 'Creative designs that make your brand stand out.', icon: Palette, rotate: 5, x: 100, y: 160, z: 2, mx: 55 },
  { id: 'digital-solutions', title: 'Digital Solutions', subtitle: 'Innovative technology for business growth.', icon: Boxes, rotate: -3, x: 200, y: 0, z: 3, mx: 110 },
];

export function Hero() {
  const reduce = useReducedMotion();
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [isNarrow, setIsNarrow] = useState(() => window.matchMedia('(max-width: 639px)').matches);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const onChange = () => setIsNarrow(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden bg-[linear-gradient(180deg,#f5f5f7_0%,#eef4fa_55%,#ffffff_100%)] pt-28 pb-20 sm:pt-32 lg:pb-28 dark:bg-[linear-gradient(180deg,#111214_0%,#171a1f_55%,#111214_100%)]">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgb(255_255_255_/_0.95),transparent_72%)] dark:bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgb(60_90_130_/_0.18),transparent_72%)]" />
      <div aria-hidden className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#d7eaf8]/70 blur-[90px] dark:bg-[#2a4f73]/25" />
      <div aria-hidden className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#fde7d8]/60 blur-[100px] dark:bg-[#7a4a2a]/18" />

      <div className="container-site relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-8">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/80 px-3 py-2 pr-4 text-xs font-semibold text-ink shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 sm:text-sm">
                <img src="/logo.jpeg" alt="" aria-hidden className="h-8 w-8 rounded-full object-cover ring-1 ring-black/10 dark:ring-white/15" />
                <span className="inline-flex items-center gap-2">
                  <Star size={14} className="fill-amber text-amber" aria-hidden />
                  Click Mind <span aria-hidden className="text-ink/35">|</span> Your Digital Solutions Partner
                </span>
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="hero-fluid mt-6 font-display font-extrabold uppercase leading-[1.02] tracking-[-0.02em] text-[#1d1d1f] dark:text-[#f5f5f7]">
                Build. Design. <span className="text-action">Grow.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6] sm:text-lg">
                We help businesses and individuals establish a powerful digital presence through creative designs, professional websites and innovative digital solutions.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href="/contact" variant="blue" className="w-full sm:w-auto">
                  Get Started
                  <ArrowRight size={16} aria-hidden />
                </ButtonLink>
                <ButtonLink href="/services" variant="glass" className="w-full !border-black/15 !bg-white/70 !text-[#1d1d1f] hover:!bg-white dark:!border-white/15 dark:!bg-white/5 dark:!text-[#f5f5f7] dark:hover:!bg-white/10 sm:w-auto">
                  Explore Our Services
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative h-[460px] sm:h-[540px] lg:h-[640px]">
              <div className="absolute inset-0 origin-top-left scale-[0.74] sm:scale-80 lg:scale-100">
              {heroCards.map((card, i) => {
                const Icon = card.icon;
                const isActive = activeCard === card.id;
                const offsetX = isNarrow ? card.mx : card.x;
                return (
                  <motion.div
                    key={card.id}
                    initial={reduce ? false : { opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : 0.35 + card.z * 0.12 }}
                    style={{ position: 'absolute', left: 0, top: 0, width: 'min(100%, 340px)', zIndex: isActive ? 30 : card.z }}
                  >
                    <motion.div animate={reduce || isActive ? { y: 0 } : { y: [0, -10, 0] }} transition={reduce || isActive ? { duration: 0.2 } : { duration: 5 + i * 0.8, repeat: Infinity, ease: 'easeInOut' }}>
                    <div
                      role="group"
                      aria-label={card.title}
                      tabIndex={0}
                      onMouseEnter={() => setActiveCard(card.id)}
                      onMouseLeave={() => setActiveCard(null)}
                      onFocus={() => setActiveCard(card.id)}
                      onBlur={() => setActiveCard(null)}
                      onClick={() => setActiveCard((current) => current === card.id ? null : card.id)}
                      style={{ transform: `translate(${offsetX}px, ${card.y}px) rotate(${isActive ? 0 : card.rotate}deg) scale(${isActive ? 1.05 : 1})`, transformOrigin: 'center' }}
                      className={`cursor-pointer rounded-[24px] border bg-white/90 p-6 text-[#1d1d1f] shadow-[0_20px_50px_-28px_rgb(0_0_0_/_0.28)] backdrop-blur transition-[transform,box-shadow,border-color] duration-[350ms] ease-out dark:bg-[#1c1f26]/92 dark:text-[#f5f5f7] dark:shadow-[0_20px_50px_-28px_rgb(0_0_0_/_0.55)] ${isActive ? 'border-[#0071e3]/30 shadow-[0_24px_60px_-28px_rgb(0_113_227_/_0.25)] dark:border-[#7bb7e6]/30' : 'border-black/10 dark:border-white/10'}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf3fb] text-[#0071e3] dark:bg-[#243244] dark:text-[#7bb7e6]">
                          <Icon size={24} aria-hidden />
                        </div>
                        <span className="rounded-full border border-black/10 bg-[#f5f5f7] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6e6e73] dark:border-white/10 dark:bg-white/5 dark:text-[#a1a1a6]">Service</span>
                      </div>
                      <h2 className="mt-4 font-display text-lg font-extrabold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">{card.title}</h2>
                      <p className="mt-1.5 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">{card.subtitle}</p>
                      <Link to="/services" className="mt-4 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-black/10 px-4 py-2 text-xs font-semibold text-[#1d1d1f] transition-colors hover:border-[#0071e3]/30 hover:bg-[#f5f9ff] hover:text-[#0071e3] dark:border-white/10 dark:text-[#f5f5f7] dark:hover:bg-white/5 dark:hover:text-[#7bb7e6]">
                        Learn more
                        <ArrowRight size={13} aria-hidden />
                      </Link>
                    </div>
                    </motion.div>
                  </motion.div>
                );
              })}
              </div>
            </div>

            <motion.div initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: reduce ? 0 : 0.9, duration: 0.5 }} className={`absolute -bottom-2 left-0 z-40 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-3 text-xs font-semibold text-[#1d1d1f] shadow-[0_16px_40px_-24px_rgb(0_0_0_/_0.25)] sm:text-sm dark:border-white/10 dark:bg-[#1c1f26] dark:text-[#f5f5f7] ${reduce ? '' : 'animate-float'}`}>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0071e3] text-white">
                <Check size={13} aria-hidden strokeWidth={3} />
              </span>
              Creative Solutions. Professional Results.
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
