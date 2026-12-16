import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from './SeoHead';

interface StarterPageShellProps {
  title: string;
  seoTitle: string;
  seoDescription: string;
  path: string;
  kicker: string;
  description: string;
  children?: React.ReactNode;
}

export function StarterPageShell({
  title,
  seoTitle,
  seoDescription,
  path,
  kicker,
  description,
  children,
}: StarterPageShellProps) {
  return (
    <>
      <SeoHead title={seoTitle} description={seoDescription} path={path} />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#1664F5] dark:text-[#60A5FA] mb-2">
              {kicker}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0A1F44] dark:text-white leading-tight">
              {title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {description}
            </p>
          </div>

          {children ? (
            <div className="mt-10">{children}</div>
          ) : (
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-[#1664F5] hover:bg-[#1254D4] text-white font-semibold text-sm transition-colors"
              >
                <span>Book a Free Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-white dark:bg-[#0D1E3D] border border-slate-200 dark:border-slate-800 text-[#0A1F44] dark:text-white font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
