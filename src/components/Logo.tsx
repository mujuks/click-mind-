import { Link } from 'react-router-dom';

type LogoProps = {
  tone?: 'dark' | 'light';
  className?: string;
};

export function Logo({ tone = 'dark', className = '' }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label="Click Mind — home"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <img
        src="/logo.jpeg"
        alt="Click Mind logo"
        className="h-10 w-10 rounded-full object-cover ring-2 ring-electric/40 shadow-[0_0_16px_2px_rgb(94_158_214_/_0.25)] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11"
      />
      <span
        className={`font-display text-xl font-extrabold tracking-tight ${
          tone === 'dark' ? 'text-navy dark:text-white' : 'text-white'
        }`}
      >
        Click <span className="text-electric">Mind</span>
      </span>
    </Link>
  );
}





