import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

type BreadcrumbItem = {
  label: string;
  to?: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-navy/10 bg-white/80 backdrop-blur-sm dark:border-white/10 dark:bg-[#111214]/70"
    >
      <ol className="container-site flex flex-wrap items-center gap-1.5 py-3.5 text-sm">
        <li className="flex items-center gap-1.5">
          <Link
            to="/"
            className="inline-flex min-h-[32px] items-center gap-1.5 font-medium text-muted transition-colors hover:text-action dark:text-[#a1a1a6] dark:hover:text-[#7bb7e6]"
          >
            <Home size={14} aria-hidden />
            Home
          </Link>
        </li>

        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              <ChevronRight
                size={14}
                className="text-muted/60 dark:text-[#7d8793]"
                aria-hidden
              />
              {isLast || !item.to ? (
                <span
                  aria-current="page"
                  className="font-semibold text-navy dark:text-white"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className="inline-flex min-h-[32px] items-center font-medium text-muted transition-colors hover:text-action dark:text-[#a1a1a6] dark:hover:text-[#7bb7e6]"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
