import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { commitments } from '../data/commitments';
import { SectionHeading } from '../components/SectionHeading';
import { CommitmentCard } from '../components/CommitmentCard';
import { Reveal } from '../components/Reveal';

/** Horizontal, swipeable track of Click Mind commitments — one card on mobile, three on desktop. */
export function Commitments() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>(':scope > *');
    if (!el || !card) return;
    el.scrollBy({
      left: direction * (card.offsetWidth + 24),
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  return (
    <section aria-labelledby="commitments-heading" className="bg-ice py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="commitments-heading"
          eyebrow="Our commitments"
          title="What you can expect"
          highlight="you can expect"
          subtitle="The standards we bring to every project, class and conversation."
        />

        <Reveal>
          <div className="mt-10 flex items-center justify-end gap-4">
            <div className="flex shrink-0 gap-2 print:hidden">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={atStart}
                aria-label="Previous commitment"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-all duration-300 hover:border-electric hover:text-action disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-navy/15 disabled:hover:text-navy"
              >
                <ChevronLeft size={20} aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={atEnd}
                aria-label="Next commitment"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-all duration-300 hover:border-electric hover:text-action disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-navy/15 disabled:hover:text-navy"
              >
                <ChevronRight size={20} aria-hidden />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          onScroll={updateEdges}
          className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
        >
          {commitments.map((commitment, i) => (
            <div
              key={commitment.id}
              className="min-w-[85%] shrink-0 snap-start sm:min-w-[48%] lg:min-w-0 lg:basis-[calc((100%-3rem)/3)]"
            >
              <CommitmentCard commitment={commitment} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
