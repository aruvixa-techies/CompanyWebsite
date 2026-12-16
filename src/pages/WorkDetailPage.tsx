import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COMPANY } from '../config/company';
import { getWorkBySlug } from '../data/works';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ConsultationBanner } from '../components/common/ConsultationBanner';
import { SeoHead } from '../components/common/SeoHead';
import { WorkPreviewGraphic } from '../components/common/WorkPreviewGraphic';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import NotFoundPage from './NotFoundPage';

export default function WorkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const work = slug ? getWorkBySlug(slug) : undefined;

  if (!work) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SeoHead
        title={`${work.title} – ${COMPANY.name}`}
        description={work.shortDescription}
        path={`/works/${work.slug}`}
      />

      <article className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <Container>
          <Breadcrumb
            items={[
              { label: 'Our Works', to: '/works' },
              { label: work.title },
            ]}
          />

          {/* Top Editorial Header */}
          <div className="max-w-4xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#64748B]">
              <span style={{ color: work.accentHex }}>{work.categoryLabel}</span>
              {work.isSample && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Sample Project</span>
                </>
              )}
            </div>

            <h1 className="text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0A1F44] dark:text-[#F8FAFC]">
              {work.title}
            </h1>

            <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed max-w-3xl">
              {work.shortDescription}
            </p>
          </div>

          {work.contributors && work.contributors.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8]">
                Project team
              </span>
              {work.contributors.map((contributor) => (
                <span
                  key={contributor}
                  className="rounded-full border border-[#DCE6F5] bg-white px-3.5 py-1.5 text-sm font-semibold text-[#0A1F44] dark:border-white/[0.1] dark:bg-[#101C30] dark:text-[#F8FAFC]"
                >
                  {contributor}
                </span>
              ))}
            </div>
          )}

          {/* Large Visual Preview */}
          <div className="mt-10 rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-white/[0.08]">
            <WorkPreviewGraphic
              type={work.previewType}
              accentHex={work.accentHex}
              image={work.image}
              aspectClass="aspect-[16/9] sm:aspect-[21/9]"
            />
          </div>

          {/* Case Study Sections: 01 Problem, 02 Approach, 03 Solution, 04 Technology, 05 Results */}
          <div className="mt-14 max-w-4xl space-y-10">
            <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 pt-6 border-t border-[#E2E8F0] dark:border-white/[0.08]">
              <div className="md:col-span-4 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#1664F5] dark:text-[#3B82F6]">
                01. Problem
              </div>
              <p className="md:col-span-8 text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {work.problem}
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 pt-6 border-t border-[#E2E8F0] dark:border-white/[0.08]">
              <div className="md:col-span-4 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#1664F5] dark:text-[#3B82F6]">
                02. Approach
              </div>
              <p className="md:col-span-8 text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {work.approach}
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 pt-6 border-t border-[#E2E8F0] dark:border-white/[0.08]">
              <div className="md:col-span-4 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#1664F5] dark:text-[#3B82F6]">
                03. Solution
              </div>
              <p className="md:col-span-8 text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {work.solution}
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 pt-6 border-t border-[#E2E8F0] dark:border-white/[0.08]">
              <div className="md:col-span-4 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#1664F5] dark:text-[#3B82F6]">
                04. Technology
              </div>
              <div className="md:col-span-8 flex flex-wrap gap-2">
                {work.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#F1F5F9] dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] text-[#0A1F44] dark:text-[#F8FAFC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 pt-6 border-t border-[#E2E8F0] dark:border-white/[0.08]">
              <div className="md:col-span-4 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#1664F5] dark:text-[#3B82F6]">
                05. Results
              </div>
              <ul className="md:col-span-8 space-y-2.5 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
                {work.results.map((result, idx) => (
                  <li key={idx} className="font-mono text-sm">
                    {result}
                  </li>
                ))}
              </ul>
              {work.resultNote && (
                <p className="md:col-start-5 md:col-span-8 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                  {work.resultNote}
                </p>
              )}
            </section>
          </div>

          {/* 06. Gallery */}
          {work.screenshots.length > 0 && (
            <section className="mt-16 pt-10 border-t border-[#E2E8F0] dark:border-white/[0.08]">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#1664F5] dark:text-[#3B82F6] mb-6">
                06. Interface Views
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {work.screenshots.map((shot) => (
                  <div
                    key={shot.title}
                    className="rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] overflow-hidden"
                  >
                    <WorkPreviewGraphic
                      type={work.previewType}
                      accentHex={work.accentHex}
                      image={shot.image}
                    />
                    <div className="p-5">
                      <h2 className="text-base font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                        {shot.title}
                      </h2>
                      <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                        {shot.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/works"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#475569] dark:text-[#94A3B8] hover:text-[#0A1F44] dark:hover:text-white min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Our Works</span>
            </Link>

            <Button to="/contact" variant="primary">
              <span>Build a Similar Solution</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </article>

      <ConsultationBanner />
    </>
  );
}
