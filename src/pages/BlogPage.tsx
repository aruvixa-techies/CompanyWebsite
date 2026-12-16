import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../config/company';
import { BLOG_POSTS } from '../data/blog';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ConsultationBanner } from '../components/common/ConsultationBanner';
import { SeoHead } from '../components/common/SeoHead';
import { Container } from '../components/ui/Container';

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <>
      <SeoHead
        title={`Insights – ${COMPANY.name}`}
        description="Practical engineering, AI automation, digital marketing, and cyber security guides from Aruvixa Tech Solutions."
        path="/insights"
      />

      <section className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <Container>
          <Breadcrumb items={[{ label: 'Insights' }]} />

          <div className="max-w-3xl mb-14">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6] mb-3">
              Editorial Insights
            </p>
            <h1 className="text-[clamp(2.125rem,4.5vw,3.75rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0A1F44] dark:text-[#F8FAFC]">
              Notes on Software, AI &amp; Growth
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              Practical perspectives for founders and business leaders modernizing their digital systems.
            </p>
          </div>

          {/* Featured Article */}
          {featured && (
            <article className="group rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] hover:border-[#3B82F6]/40 p-7 sm:p-10 mb-8 transition-colors">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                <span style={{ color: featured.accentHex }} className="font-semibold">
                  Featured · {featured.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{featured.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.readTime}</span>
              </div>

              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#0A1F44] dark:text-[#F8FAFC] max-w-3xl leading-snug">
                {featured.title}
              </h2>
              <p className="mt-3 text-base text-[#475569] dark:text-[#94A3B8] max-w-3xl leading-relaxed">
                {featured.excerpt}
              </p>

              <Link
                to={`/insights/${featured.slug}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1664F5] dark:text-[#3B82F6] min-h-[44px]"
              >
                <span>Read featured article</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </article>
          )}

          {/* Supporting Articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rest.map((post) => (
              <article
                key={post.id}
                className="group rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] hover:border-[#3B82F6]/40 p-7 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    <span style={{ color: post.accentHex }} className="font-semibold">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-[#0A1F44] dark:text-[#F8FAFC] leading-snug">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <Link
                  to={`/insights/${post.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1664F5] dark:text-[#3B82F6] min-h-[44px]"
                >
                  <span>Read article</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ConsultationBanner />
    </>
  );
}
