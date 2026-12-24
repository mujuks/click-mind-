import { audiences } from '../data/audiences';
import { Reveal } from '../components/Reveal';

/**
 * Infinite marquee of the sectors and audiences we design and build for.
 * Tiles are not links and do not represent client logos.
 */
export function Partners() {
  const row = (hidden: boolean) => (
    <div className="flex gap-4 pr-4" aria-hidden={hidden || undefined}>
      {audiences.map((audience) => (
        <div
          key={audience.id}
          className="flex h-[72px] min-w-[180px] shrink-0 items-center justify-center whitespace-nowrap rounded-2xl border border-navy/10 bg-white px-6 shadow-sm"
        >
          <span className="text-sm font-bold uppercase tracking-wide text-navy/55">
            {audience.name}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <section aria-labelledby="audiences-heading" className="bg-white py-16 sm:py-20">
      <div className="container-site">
        <Reveal className="max-w-3xl mx-auto text-center">
          <p className="eyebrow text-amber-dark">Who we build for</p>
          <h2
            id="audiences-heading"
            className="heading-fluid mt-4 text-balance font-display font-extrabold leading-[1.1] tracking-[-0.02em] text-navy"
          >
            Digital solutions for businesses{' '}
            <span className="text-action">across Kenya</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            From retail and hospitality to education, health and professional services.
          </p>
        </Reveal>
      </div>

      <div className="marquee-mask group mt-10 overflow-hidden">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
