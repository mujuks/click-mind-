import { ArrowUpRight } from 'lucide-react';
import { credentials } from '../data/credentials';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

/**
 * Trust & standards band — data protection, quality delivery and
 * professional practice. Certificate links appear only when a real URL is set.
 */
export function Credentials() {
  return (
    <section
      aria-labelledby="credentials-heading"
      className="relative overflow-hidden bg-[linear-gradient(160deg,#1D1D1F_0%,#2F3A45_55%,#5E9ED6_130%)] py-20 sm:py-24"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_85%_10%,rgb(94_158_214_/_0.3),transparent_65%)]"
      />
      <div
        aria-hidden
        className="absolute -left-24 top-1/2 h-72 w-72 rounded-full border border-white/10"
      />

      <div className="container-site relative">
        <SectionHeading
          id="credentials-heading"
          tone="dark"
          eyebrow="Our standards"
          title="Trust & standards"
          highlight="standards"
          subtitle="The standards we hold ourselves to in data protection, quality delivery and professional practice."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((cred, i) => {
            const Icon = cred.icon;
            const hasLink = cred.certificateUrl.length > 0;

            return (
              <Reveal key={cred.id} delay={i * 0.08} className="h-full">
                <article className="group flex h-full flex-col rounded-[24px] border border-white/15 bg-white/8 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/50 hover:bg-white/12">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-electric/20 text-electric-soft transition-colors duration-300 group-hover:bg-electric group-hover:text-white">
                    <Icon size={26} aria-hidden />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-extrabold tracking-tight text-white">
                    {cred.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ice/70">
                    {cred.description}
                  </p>

                  {hasLink && (
                    <a
                      href={cred.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-semibold text-electric-soft transition-colors hover:text-amber"
                    >
                      View certificate
                      <ArrowUpRight size={15} aria-hidden />
                    </a>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
