import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../config/company';
import { WORKS } from '../data/works';
import type { ServiceCategoryId } from '../data/services';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ConsultationBanner } from '../components/common/ConsultationBanner';
import { SeoHead } from '../components/common/SeoHead';
import { WorkPreviewGraphic } from '../components/common/WorkPreviewGraphic';
import { Container } from '../components/ui/Container';

type FilterValue = 'all' | ServiceCategoryId;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'software', label: 'Software' },
  { value: 'marketing', label: 'Digital Marketing' },
  { value: 'ai', label: 'AI' },
  { value: 'security', label: 'Cyber Security' },
];

export default function WorksPage() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const shouldReduceMotion = useReducedMotion();

  const filteredWorks =
    activeFilter === 'all'
      ? WORKS
      : WORKS.filter((work) => work.category === activeFilter);

  return (
    <>
      <SeoHead
        title={`Our Works – ${COMPANY.name}`}
        description="Browse sample software development, digital marketing, AI automation, and cyber security projects by Aruvixa Tech Solutions."
        path="/works"
      />

      <section className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <Container>
          <Breadcrumb items={[{ label: 'Our Works' }]} />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6] mb-3">
                Portfolio
              </p>
              <h1 className="text-[clamp(2.125rem,4.5vw,3.75rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0A1F44] dark:text-[#F8FAFC]">
                Selected Solutions &amp; Capabilities
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                Representative sample projects showing the architecture, workflows, and digital systems we build.
              </p>
            </div>

            {/* Segmented Filter Control */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F1F5F9] dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08]"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.value;
                return (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => setActiveFilter(filter.value)}
                    aria-pressed={isActive}
                    className={`relative px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-white'
                        : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0A1F44] dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="works-filter-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 rounded-lg bg-[#1664F5] dark:bg-[#3B82F6]"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout={!shouldReduceMotion}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredWorks.map((work, idx) => {
                const isWide = idx === 0 && filteredWorks.length > 2;
                return (
                  <motion.article
                    key={work.id}
                    layout={!shouldReduceMotion}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className={`group rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] hover:border-[#3B82F6]/40 overflow-hidden transition-colors flex flex-col ${
                      isWide ? 'lg:col-span-12 lg:grid lg:grid-cols-12' : 'lg:col-span-6'
                    }`}
                  >
                    <div className={isWide ? 'lg:col-span-7' : ''}>
                      <WorkPreviewGraphic
                        type={work.previewType}
                        accentHex={work.accentHex}
                        image={work.image}
                        aspectClass={isWide ? 'aspect-[16/10] lg:h-full lg:aspect-auto' : 'aspect-[16/10]'}
                      />
                    </div>

                    <div
                      className={`p-6 sm:p-8 flex-1 flex flex-col justify-between ${
                        isWide ? 'lg:col-span-5' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                          <span style={{ color: work.accentHex }} className="font-semibold">
                            {work.categoryLabel}
                          </span>
                          {work.isSample && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>Sample Project</span>
                            </>
                          )}
                        </div>

                        <h2 className="mt-2.5 text-xl sm:text-2xl font-bold text-[#0A1F44] dark:text-[#F8FAFC] leading-snug">
                          {work.title}
                        </h2>
                        <p className="mt-2.5 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                          {work.shortDescription}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {work.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#F1F5F9] dark:bg-white/[0.05] text-[#475569] dark:text-[#94A3B8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-white/[0.08]">
                        <Link
                          to={`/works/${work.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1664F5] dark:text-[#3B82F6] min-h-[44px]"
                        >
                          <span>View case study</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </Container>
      </section>

      <ConsultationBanner />
    </>
  );
}
