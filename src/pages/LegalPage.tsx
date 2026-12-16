import { COMPANY } from '../config/company';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { SeoHead } from '../components/common/SeoHead';
import { Container } from '../components/ui/Container';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export default function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service';
  const path = isPrivacy ? '/privacy' : '/terms';

  return (
    <>
      <SeoHead
        title={`${title} – ${COMPANY.name}`}
        description={`Read the ${title.toLowerCase()} for ${COMPANY.name}.`}
        path={path}
      />
      <section className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <Container className="max-w-3xl">
          <Breadcrumb items={[{ label: title }]} />

          <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6] mb-3">
            Legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A1F44] dark:text-[#F8FAFC]">
            {title}
          </h1>

          <div className="mt-8 space-y-6 text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            {isPrivacy ? (
              <>
                <p>
                  {COMPANY.name} respects your privacy. Contact details submitted through our enquiry forms (including name, email address, phone number, and project summary) are used strictly to respond to your enquiry and provide requested consulting or engineering services.
                </p>
                <p>
                  We do not sell, rent, or trade client contact information with third parties. Campaign attribution parameters (such as UTM source tags) may be stored temporarily in your browser session to help us understand how visitors find our services.
                </p>
                <p>
                  To request removal or review of any submitted information, email{' '}
                  <a href={COMPANY.emailHref} className="text-[#3B82F6] underline">
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </>
            ) : (
              <>
                <p>
                  By accessing {COMPANY.website}, you agree to use this website lawfully. All project scopes, deliverables, timelines, intellectual property transfers, and payment milestones are governed by the written service agreement executed between {COMPANY.name} and the client.
                </p>
                <p>
                  Sample projects marked as &ldquo;Sample Project&rdquo; on our portfolio illustrate architectural and technical capabilities and should not be interpreted as endorsements.
                </p>
                <p>
                  For questions regarding these terms, contact{' '}
                  <a href={COMPANY.emailHref} className="text-[#3B82F6] underline">
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
