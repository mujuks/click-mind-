import { BadgeCheck } from 'lucide-react';
import type { Commitment } from '../data/commitments';
import { Reveal } from './Reveal';

type CommitmentCardProps = {
  commitment: Commitment;
  index: number;
};

export function CommitmentCard({ commitment, index }: CommitmentCardProps) {
  const Icon = commitment.icon;

  return (
    <Reveal delay={index * 0.08} className="h-full snap-start">
      <article className="flex h-full flex-col rounded-[24px] border border-navy/10 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/40 hover:shadow-card-hover">
        <div className="flex items-start justify-between gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ice text-action">
            <Icon size={22} aria-hidden />
          </span>
          <span className="rounded-full bg-ice px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-navy/65">
            {commitment.category}
          </span>
        </div>

        <h3 className="mt-5 font-display text-lg font-extrabold leading-snug tracking-tight text-navy">
          {commitment.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
          {commitment.description}
        </p>

        <div className="mt-6 flex items-center gap-2 border-t border-navy/10 pt-5 text-xs font-semibold text-navy/75">
          <BadgeCheck size={15} className="shrink-0 text-electric" aria-hidden />
          Click Mind commitment
        </div>
      </article>
    </Reveal>
  );
}
