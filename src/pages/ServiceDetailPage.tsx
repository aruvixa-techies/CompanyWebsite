import { useParams } from 'react-router-dom';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Megaphone,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY } from '../config/company';
import { getServiceBySlug, type ServiceCategoryId } from '../data/services';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ContactForm } from '../components/common/ContactForm';
import { SectionHeading } from '../components/common/SectionHeading';
import { SeoHead } from '../components/common/SeoHead';
import { HomeFaq } from '../components/home/HomeFaq';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import NotFoundPage from './NotFoundPage';

const SERVICE_ICONS: Record<ServiceCategoryId, typeof Code2> = {
  software: Code2,
  marketing: Megaphone,
  ai: BrainCircuit,
  security: ShieldCheck,
};

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return <NotFoundPage />;
  }

  const Icon = SERVICE_ICONS[service.id];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.heroDescription,
    provider: {
      '@type': 'Organization',
      name: COMPANY.name,
      url: COMPANY.websiteUrl,
      telephone: COMPANY.phoneDisplay,
      email: COMPANY.email,
    },
  };

  return (
    <>
      <SeoHead
        title={`${service.title} – ${COMPANY.name}`}
        description={service.summary}
        path={`/services/${service.slug}`}
        jsonLd={serviceSchema}
      />

      {/* 1. SERVICE HERO */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[340px] rounded-full blur-3xl opacity-35"
          style={{
            background: `radial-gradient(circle, ${service.accentHex}33, transparent 70%)`,
          }}
          aria-hidden="true"
        />

        <Container className="relative">
          <Breadcrumb
            items={[
              { label: 'Services', to: '/services' },
              { label: service.title },
            ]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-3">
                <span
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl"
                  style={{
                    backgroundColor: `${service.accentHex}1C`,
                    color: service.accentHex,
                  }}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span
                  className="text-xs font-mono font-semibold uppercase tracking-[0.14em]"
                  style={{ color: service.accentHex }}
                >
                  Service Capability
                </span>
              </div>

              <h1 className="text-[clamp(2.125rem,4.5vw,3.75rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0A1F44] dark:text-[#F8FAFC]">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {service.heroDescription}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href="#service-enquiry"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#1664F5] dark:bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors"
                >
                  <span>Book a Free 30-Minute Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Button to="/works" variant="secondary" className="min-h-[48px]">
                  <span>View Related Works</span>
                </Button>
              </div>
            </div>

            {service.image && (
              <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] dark:border-white/[0.08] dark:bg-[#08111F]">
                <img
                  src={service.image}
                  alt={`${service.title} visual`}
                  className="aspect-[16/10] w-full object-contain"
                />
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 2. WHAT WE DO */}
      <section className="py-16 sm:py-24 bg-[#F1F5F9]/70 dark:bg-[#08111F] border-y border-[#E2E8F0] dark:border-white/[0.08]">
        <Container>
          <SectionHeading
            kicker="01. Deliverables"
            title="What We Deliver"
            description={`Structured ${service.title.toLowerCase()} capabilities tailored to your operational stage.`}
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.offerings.map((offering, index) => (
              <Reveal key={offering} delay={0.04 * index}>
                <div className="h-full rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] p-6 flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-5 h-5 mt-0.5 shrink-0"
                    style={{ color: service.accentHex }}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="text-[11px] font-mono text-[#64748B]">
                      0{index + 1}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                      {offering}
                    </h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. BENEFITS */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            kicker="02. Business Impact"
            title={`Why Choose Aruvixa for ${service.shortTitle}`}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.benefits.map((benefit, idx) => (
              <Reveal key={benefit.title} delay={0.05 * idx}>
                <div className="h-full rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] p-7">
                  <span
                    className="text-xs font-mono font-bold"
                    style={{ color: service.accentHex }}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {service.secondaryImage && (
        <section className="pb-16 sm:pb-24">
          <Container>
            <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] dark:border-white/[0.08] dark:bg-[#08111F]">
              <img
                src={service.secondaryImage}
                alt="Digital marketing analytics and social campaign insights"
                loading="lazy"
                className="aspect-[16/9] w-full object-contain"
              />
            </div>
          </Container>
        </section>
      )}

      {/* 4. PROCESS */}
      <section className="py-16 sm:py-24 bg-[#F1F5F9]/70 dark:bg-[#08111F] border-y border-[#E2E8F0] dark:border-white/[0.08]">
        <Container>
          <SectionHeading
            kicker="03. Workflow"
            title="How We Execute"
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl bg-white dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] p-6"
              >
                <span
                  className="text-xs font-mono font-bold"
                  style={{ color: service.accentHex }}
                >
                  {step.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. SERVICE FAQ */}
      <section className="py-16 sm:py-24">
        <Container className="max-w-4xl">
          <SectionHeading
            align="center"
            kicker="04. Questions"
            title={`${service.shortTitle} FAQ`}
          />
          <div className="mt-10">
            <HomeFaq items={service.faqs} />
          </div>
        </Container>
      </section>

      {/* 6. PRE-FILLED ENQUIRY FORM */}
      <section
        id="service-enquiry"
        className="py-16 sm:py-24 bg-[#F1F5F9]/70 dark:bg-[#08111F] border-t border-[#E2E8F0] dark:border-white/[0.08]"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p
                className="text-xs font-mono font-semibold uppercase tracking-[0.14em]"
                style={{ color: service.accentHex }}
              >
                {COMPANY.consultationTitle}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1F44] dark:text-[#F8FAFC]">
                Discuss Your {service.shortTitle} Project
              </h2>
              <p className="text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                Share a quick overview below. Your service selection is pre-filled, and our team responds within 24 hours.
              </p>
              <div className="pt-2 text-sm text-[#475569] dark:text-[#94A3B8] space-y-1">
                <div>
                  Direct phone:{' '}
                  <a href={COMPANY.phoneHref} className="font-semibold text-[#0A1F44] dark:text-white tabular-nums">
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
                <div>
                  Email:{' '}
                  <a href={COMPANY.emailHref} className="font-semibold text-[#0A1F44] dark:text-white">
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] p-6 sm:p-8">
              <ContactForm
                defaultService={service.title}
                sourcePage={`/services/${service.slug}`}
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
