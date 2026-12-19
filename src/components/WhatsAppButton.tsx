import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../data/siteConfig';

type WhatsAppButtonProps = {
  message?: string;
  label?: string;
  full?: boolean;
  variant?: 'amber' | 'green';
  floating?: boolean;
  className?: string;
};

export function WhatsAppButton({
  message = 'Hello Click Mind, I would like to discuss a project.',
  label = 'Chat on WhatsApp',
  full = false,
  variant = 'green',
  floating = false,
  className = '',
}: WhatsAppButtonProps) {
  const styles =
    variant === 'green'
      ? 'bg-[#25D366] text-white shadow-[0_14px_36px_-14px_rgb(37_211_102_/_0.85)] hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-14px_rgb(37_211_102_/_0.9)]'
      : 'bg-amber text-navy shadow-[0_14px_36px_-14px_rgb(255_138_61_/_0.85)] hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-14px_rgb(255_138_61_/_0.95)]';

  if (floating) {
    return (
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className={`group fixed bottom-24 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full ${styles} transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric sm:bottom-6 sm:right-6 print:hidden ${className}`}
      >
        <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
        <MessageCircle size={26} aria-hidden className="relative" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-black/10 bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1d1d1f] shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#162235]/95 dark:text-white md:block opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
          {label}
        </span>
      </a>
    );
  }

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric ${
        full ? 'w-full' : ''
      } ${styles} ${className}`}
    >
      <MessageCircle size={17} aria-hidden />
      {label}
    </a>
  );
}
