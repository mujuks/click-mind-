import { Layers } from 'lucide-react';
import { projectSpotlight } from '../data/projectSpotlight';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

/**
 * Featured project spotlight — walks through how a typical website project
 * runs, using the same four process steps shown on the site.
 */
export function Spotlight() {
  return (
    <section
      aria-labelledby="spotlight-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="container-site">
        <SectionHeading
          id="spotlight-heading"
          eyebrow={projectSpotlight.eyebrow}
          title="What a website project looks like"
          highlight="looks like"
        />

        <Reveal delay={0.1}>
          <article className="relative mt-12 overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#1D1D1F_0%,#2F3A45_50%,#5E9ED6_120%)] p-8 sm:p-10 lg:p-12">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_90%_10%,rgb(94_158_214_/_0.35),transparent_70%)]"
            />
            <div
              aria-hidden
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber text-navy">
                    <Layers size={22} aria-hidden />
                  </span>
                  <span className="eyebrow text-amber">From brief to launch</span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {projectSpotlight.title}
                </h3>

                <p className="mt-5 text-base leading-relaxed text-ice/85 sm:text-lg">
                  {projectSpotlight.summary}
                </p>

                <footer className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-electric font-display text-sm font-extrabold text-white">
                    {projectSpotlight.name
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{projectSpotlight.name}</p>
                    <p className="text-xs text-ice/65">{projectSpotlight.role}</p>
                  </div>
                  <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-ice/90">
                    {projectSpotlight.service}
                  </span>
                </footer>
              </div>

              <div className="grid gap-4 self-center">
                {projectSpotlight.metrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="rounded-2xl border border-white/15 bg-white/8 px-5 py-5 backdrop-blur-md"
                  >
                    <p className="font-display text-2xl font-extrabold text-amber sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-sm text-ice/75">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
