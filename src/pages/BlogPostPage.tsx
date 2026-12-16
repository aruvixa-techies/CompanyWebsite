import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { COMPANY } from '../config/company';
import { getBlogPostBySlug } from '../data/blog';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ConsultationBanner } from '../components/common/ConsultationBanner';
import { SeoHead } from '../components/common/SeoHead';
import { Container } from '../components/ui/Container';
import NotFoundPage from './NotFoundPage';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SeoHead
        title={`${post.title} – ${COMPANY.name}`}
        description={post.excerpt}
        path={`/insights/${post.slug}`}
        type="article"
      />

      <article className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <Container className="max-w-4xl">
          <Breadcrumb
            items={[
              { label: 'Insights', to: '/insights' },
              { label: post.category },
            ]}
          />

          <header className="space-y-4 pb-10 border-b border-[#E2E8F0] dark:border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#64748B] dark:text-[#94A3B8]">
              <span style={{ color: post.accentHex }} className="font-semibold">
                {post.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{post.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="text-[clamp(1.85rem,4vw,3.1rem)] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#0A1F44] dark:text-[#F8FAFC]">
              {post.title}
            </h1>

            <p className="text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed max-w-2xl">
              {post.excerpt}
            </p>
          </header>

          <div className="mt-10 space-y-10 max-w-[68ch]">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-2xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                  {section.heading}
                </h2>
                <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-[1.75]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-[#E2E8F0] dark:border-white/[0.08]">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1664F5] dark:text-[#3B82F6] min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to all insights</span>
            </Link>
          </div>
        </Container>
      </article>

      <ConsultationBanner />
    </>
  );
}
