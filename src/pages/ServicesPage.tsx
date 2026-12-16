import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, Code2, Megaphone, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../config/company';
import { SERVICES, type ServiceCategoryId } from '../data/services';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ConsultationBanner } from '../components/common/ConsultationBanner';
import { SectionHeading } from '../components/common/SectionHeading';
import { SeoHead } from '../components/common/SeoHead';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';

const SERVICE_ICONS: Record<ServiceCategoryId, typeof Code2> = {
  software: Code2,
  marketing: Megaphone,
  ai: BrainCircuit,
  security: ShieldCheck,
};

export default function ServicesPage() {
  return (
    <>
      <SeoHead
        title={`Services – ${COMPANY.name}`}
        description="Explore Software Development, Digital Marketing, AI Tools & Solutions, and Cyber Security Support from Aruvixa Tech Solutions."
        path="/services"
      />

      <section className="pt-10 pb-16 sm:pt-14 sm:pb-24">
        <Container>
          <Breadcrumb items={[{ label: 'Services' }]} />

          <div className="max-w-3xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6] mb-3">
              Capabilities
            </p>
            <h1 className="text-[clamp(2.125rem,4.5vw,3.75rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0A1F44] dark:text-[#F8FAFC]">
              Everything You Need to Build, Grow &amp; Protect
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              Every capability is designed to stand on its own or integrate smoothly—giving your business one accountable partner from architecture to growth.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id];
              return (
                <Reveal key={service.id} delay={0.05 * idx}>
                  <article className="group h-full rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.18] p-7 sm:p-9 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1">
                    <div>
                      {service.image && (
                        <div className="mb-6 aspect-[16/9] overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] dark:border-white/[0.08] dark:bg-[#08111F]">
                          <img
                            src={service.image}
                            alt={`${service.title} visual`}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <span
                          className="inline-flex items-center justify-center w-12 h-12 rounded-xl"
                          style={{
                            backgroundColor: `${service.accentHex}18`,
                            color: service.accentHex,
                          }}
                        >
                          <Icon className="w-6 h-6" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-mono text-[#64748B]">
                          0{idx + 1} · Capability
                        </span>
                      </div>

                      <h2 className="text-2xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                        {service.heroDescription}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                        {service.offerings.map((item) => (
                          <li
                            key={item}
                            className="py-1.5 border-b border-[#E2E8F0]/70 dark:border-white/[0.06] truncate"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={`/services/${service.slug}`}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold min-h-[44px]"
                      style={{ color: service.accentHex }}
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 bg-[#F1F5F9]/70 dark:bg-[#08111F] border-t border-[#E2E8F0] dark:border-white/[0.08]">
        <Container>
          <SectionHeading
            kicker="Integrated Delivery"
            title="Start With One Service. Scale Across All Four."
            description="Many clients begin with a single web platform, SEO overhaul, or AI assistant—then expand smoothly as business priorities evolve."
          />
        </Container>
      </section>

      <ConsultationBanner />
    </>
  );
}
