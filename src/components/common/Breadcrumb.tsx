import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8]">
        <li>
          <Link
            to="/"
            className="hover:text-[#0A1F44] dark:hover:text-[#F8FAFC] transition-colors"
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="hover:text-[#0A1F44] dark:hover:text-[#F8FAFC] transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium text-[#0A1F44] dark:text-[#F8FAFC]">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
