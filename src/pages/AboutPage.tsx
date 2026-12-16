import { COMPANY } from '../config/company';
import { WHY_ARUVIXA } from '../data/home';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ConsultationBanner } from '../components/common/ConsultationBanner';
import { SectionHeading } from '../components/common/SectionHeading';
import { SeoHead } from '../components/common/SeoHead';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';

const VALUES = [
  {
    title: 'Clarity Over Complexity',
    detail: 'We explain technical trade-offs in plain business language and ship maintainable architectures.',
  },
  {
    title: 'Craft & Accountability',
    detail: 'Every interface, API, campaign, and security control is built to hold up under real daily usage.',
  },
  {
    title: 'Honest Partnership',
    detail: 'No fabricated metrics or lock-in—your source code, accounts, and data remain yours.',
  },
  {
    title: 'Continuous Progress',
    detail: 'Technology evolves quickly; we help our clients adopt practical automation and security at the right pace.',
  },
];

const JOURNEY = [
  {
    phase: 'Foundation',
    title: 'Uniting Engineering & Growth',
    detail: 'Aruvixa Tech Solutions started with a straightforward goal: help businesses access reliable software, digital growth, AI automation, and cyber security without coordinating four separate vendors.',
  },
  {
    phase: 'Practice Expansion',
    title: 'Practical AI & Security Discipline',
    detail: 'Expanded into grounded AI assistants, automated document workflows, and proactive infrastructure hardening tailored for growing companies.',
  },
  {
    phase: 'Today',
    title: 'Building Together',
    detail: 'Partnering with founders and teams across India and beyond to turn operational challenges into dependable digital systems.',
  },
];

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title={`About Us – ${COMPANY.name}`}
        description="Learn about Aruvixa Tech Solutions, our story, mission, vision, values, and integrated technology approach."
        path="/about"
      />

      {/* Hero */}
      <section className="pt-10 pb-16 sm:pt-14 sm:pb-24">
        <Container>
          <Breadcrumb items={[{ label: 'About Us' }]} />

          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6]">
              About {COMPANY.name}
            </p>
            <h1 className="text-[clamp(2.125rem,4.5vw,3.75rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0A1F44] dark:text-[#F8FAFC]">
              {COMPANY.tagline}.
            </h1>
            <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              {COMPANY.name} is an Indian technology company bringing Software Development, Digital Marketing, AI Tools &amp; Solutions, and Cyber Security Support together under one roof.
            </p>
          </div>
        </Container>
      </section>

      {/* Our Story + Mission & Vision */}
      <section className="py-16 sm:py-24 bg-[#F1F5F9]/70 dark:bg-[#08111F] border-y border-[#E2E8F0] dark:border-white/[0.08]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6]">
                01. Our Story
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                Built to bridge software, growth, and security.
              </h2>
              <p className="text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                Growing businesses rarely have isolated problems. A great product still needs search visibility; an expanding team needs workflow automation; and every digital asset needs resilient security.
              </p>
              <p className="text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                We structured {COMPANY.name} so engineering, marketing, AI, and security teams collaborate directly—delivering cohesive solutions instead of fragmented handoffs.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-6">
              <div className="rounded-2xl bg-white dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] p-7">
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#3B82F6] mb-2">
                  Mission
                </p>
                <h3 className="text-lg font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                  Make modern technology practical and dependable for growing businesses.
                </h3>
                <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  Deliver clean software, honest marketing, useful AI automation, and proactive security that create measurable business momentum.
                </p>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] p-7">
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#10B981] mb-2">
                  Vision
                </p>
                <h3 className="text-lg font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                  {COMPANY.footerLine}.
                </h3>
                <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  Become the trusted long-term technology partner for ambitious organizations building resilient digital operations.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Internship */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] p-7 sm:p-9">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6]">
              Internship Opportunities
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
              Learn by contributing to real-world projects.
            </h2>
            <p className="mt-4 text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              We welcome students who are genuinely interested in building their skills. We learn about each intern&apos;s interests and requirements, then match them with suitable practical project work and guidance from our team.
            </p>
            <Button to="/contact" variant="secondary" className="mt-6">
              Ask about internships
            </Button>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            kicker="02. Core Values"
            title="Principles That Guide Every Engagement"
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={0.04 * idx}>
                <div className="rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] p-7">
                  <span className="text-xs font-mono font-bold text-[#3B82F6]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    {val.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Choose Us & Journey */}
      <section className="py-16 sm:py-24 bg-[#F1F5F9]/70 dark:bg-[#08111F] border-t border-[#E2E8F0] dark:border-white/[0.08]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                kicker="03. Why Choose Us"
                title="Built for Long-Term Trust"
              />
              <div className="space-y-4">
                {WHY_ARUVIXA.map((item) => (
                  <div
                    key={item.number}
                    className="pt-4 border-t border-[#E2E8F0] dark:border-white/[0.08]"
                  >
                    <h3 className="text-base font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                      {item.number}. {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                kicker="04. Our Journey"
                title="How We Evolve"
              />
              <div className="relative pl-6 border-l border-[#E2E8F0] dark:border-white/[0.1] space-y-6">
                {JOURNEY.map((step) => (
                  <div
                    key={step.phase}
                    className="relative rounded-2xl bg-white dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] p-6"
                  >
                    <span
                      className="absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full bg-[#3B82F6]"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-mono font-semibold text-[#3B82F6]">
                      {step.phase}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ConsultationBanner />
    </>
  );
}
