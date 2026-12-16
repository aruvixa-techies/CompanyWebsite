import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Compass,
  Layers,
  Megaphone,
  ShieldCheck,
  Search,
  MessagesSquare,
  Zap,
} from 'lucide-react';
import { COMPANY } from '../config/company';
import { HOME_FAQS, WHY_ARUVIXA } from '../data/home';
import { SERVICES } from '../data/services';
import { TESTIMONIALS } from '../data/testimonials';
import { WORKS } from '../data/works';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { ConsultationBanner } from '../components/common/ConsultationBanner';
import { SectionHeading } from '../components/common/SectionHeading';
import { SeoHead } from '../components/common/SeoHead';
import { WorkPreviewGraphic } from '../components/common/WorkPreviewGraphic';
import { CyberSecuritySection } from '../components/home/CyberSecuritySection';
import { HeroVisual } from '../components/home/HeroVisual';
import { HomeFaq } from '../components/home/HomeFaq';
import { ProcessTimeline } from '../components/home/ProcessTimeline';

const CAPABILITY_PILLARS = [
  { label: 'Software development', detail: 'Web, mobile & business systems' },
  { label: 'Digital marketing', detail: 'Content, search & campaigns' },
  { label: 'AI solutions', detail: 'Useful tools & automation' },
  { label: 'Cyber security', detail: 'Assessment & ongoing support' },
];

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const featuredWorks = WORKS.slice(0, 3);
  const [software, marketing, ai, security] = SERVICES;

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    url: COMPANY.websiteUrl,
    email: COMPANY.email,
    telephone: COMPANY.phoneDisplay,
    description:
      'Indian technology company offering Software Development, Digital Marketing, AI Tools & Solutions, and Cyber Security Support.',
    sameAs: [
      COMPANY.social.linkedin,
      COMPANY.social.instagram,
      COMPANY.social.youtube,
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const headlineLine = (text: string, delay: number) =>
    shouldReduceMotion ? (
      <span className="block">{text}</span>
    ) : (
      <motion.span
        className="block"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {text}
      </motion.span>
    );

  return (
    <>
      <SeoHead
        title={`${COMPANY.name} – ${COMPANY.tagline}`}
        description="Aruvixa Tech Solutions builds custom software, digital marketing growth systems, practical AI tools, and cyber security support for growing businesses."
        path="/"
        jsonLd={[organizationSchema, faqSchema]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        {/* Restrained ambient glow */}
        <div
          className="pointer-events-none absolute -top-28 left-1/4 w-[620px] h-[360px] rounded-full blur-3xl opacity-45"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.14), transparent 70%)',
          }}
          aria-hidden="true"
        />

        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold tracking-wide text-[#1664F5]">
                Digital solutions built around your business
              </p>

              <h1 className="text-[clamp(2.375rem,4.9vw,4.65rem)] font-extrabold tracking-[-0.035em] leading-[1.05] text-[#0A1F44] dark:text-[#F8FAFC]">
                {headlineLine('Technology That', 0)}
                {headlineLine('Moves Your', 0.08)}
                <span className="block text-[#1664F5] dark:text-[#3B82F6]">
                  {shouldReduceMotion ? (
                    'Business Forward.'
                  ) : (
                    <motion.span
                      className="inline-block"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    >
                      Business Forward.
                    </motion.span>
                  )}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed max-w-xl">
                We help growing businesses solve everyday challenges with thoughtful software,
                practical AI, stronger digital marketing and dependable security.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Button to="/contact" variant="primary" className="min-h-[48px] px-6 text-sm sm:text-base">
                  <span>Talk through your project</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>

                <Button to="/services" variant="secondary" className="min-h-[48px] px-6 text-sm sm:text-base">
                  <span>Explore our services</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
                <span>Free 30-minute consultation</span>
                <span aria-hidden="true">·</span>
                <a
                  href={COMPANY.phoneHref}
                  className="hover:text-[#0A1F44] dark:hover:text-white transition-colors tabular-nums"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </Container>
      </section>

      {/* Services at a glance */}
      <section
        aria-label="Capabilities built for modern businesses"
        className="border-y border-[#E2E8F0] dark:border-white/[0.08] bg-[#F1F5F9]/70 dark:bg-[#08111F]"
      >
        <Container className="py-8 sm:py-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <p className="text-sm font-semibold text-[#475569] shrink-0">
              One partner for your digital journey
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 lg:gap-8 flex-1 lg:max-w-4xl">
              {CAPABILITY_PILLARS.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <div className="text-sm font-semibold text-[#0A1F44] dark:text-[#F8FAFC]">
                    {item.label}
                  </div>
                  <div className="text-xs text-[#64748B]">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-28 lg:py-32">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              kicker="What we do"
              title="Practical digital solutions for the next stage of your business"
              description="Get focused help with the challenge in front of you—or bring the right capabilities together as your needs grow."
            />
            <Button to="/services" variant="ghost">
              <span>View all services</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Card 1: Software Development (7 cols) */}
            <Reveal className="lg:col-span-7">
              <Link
                to={`/services/${software.slug}`}
                className="group relative h-full flex flex-col justify-between rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] hover:border-[#3B82F6]/45 p-7 sm:p-8 transition-all duration-200 hover:-translate-y-1 overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-3xl"
                  style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.16), transparent 70%)' }}
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#3B82F6]/12 text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white transition-colors">
                      <Code2 className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">Web · Mobile · Business systems</span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                    {software.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed max-w-xl">
                    {software.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                    {software.offerings.map((item) => (
                      <div key={item} className="py-1.5 border-b border-[#E2E8F0]/70 dark:border-white/[0.06] truncate">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#1664F5] dark:text-[#3B82F6]">
                  <span>Explore Software Development</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            </Reveal>

            {/* Card 2: Digital Marketing (5 cols) */}
            <Reveal delay={0.06} className="lg:col-span-5">
              <Link
                to={`/services/${marketing.slug}`}
                className="group relative h-full flex flex-col justify-between rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] hover:border-[#8B5CF6]/45 p-7 sm:p-8 transition-all duration-200 hover:-translate-y-1 overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-3xl"
                  style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.16), transparent 70%)' }}
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#8B5CF6]/12 text-[#8B5CF6] group-hover:bg-[#8B5CF6] group-hover:text-white transition-colors">
                      <Megaphone className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">Reach the right audience</span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                    {marketing.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    {marketing.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-2" aria-hidden="true">
                    {[
                      { label: 'Search', icon: Search },
                      { label: 'Content', icon: MessagesSquare },
                      { label: 'Campaigns', icon: Megaphone },
                    ].map(({ label, icon: Icon }) => (
                      <div key={label} className="flex min-w-0 flex-col items-center gap-2 rounded-xl border border-[#E8E2F5] bg-[#FAF8FF] px-2 py-3 text-center">
                        <Icon className="h-4 w-4 text-[#7C3AED]" aria-hidden="true" />
                        <span className="text-[11px] font-medium text-[#5B4B75]">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                  <span>Explore Digital Marketing</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            </Reveal>

            {/* Card 3: AI Tools & Solutions (5 cols) */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <Link
                to={`/services/${ai.slug}`}
                className="group relative h-full flex flex-col justify-between rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] hover:border-[#10B981]/45 p-7 sm:p-8 transition-all duration-200 hover:-translate-y-1 overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-3xl"
                  style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.16), transparent 70%)' }}
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#10B981]/12 text-[#10B981] group-hover:bg-[#10B981] group-hover:text-white transition-colors">
                      <BrainCircuit className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">Make everyday work easier</span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                    {ai.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    {ai.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-2" aria-hidden="true">
                    {[
                      { label: 'Assistants', icon: MessagesSquare },
                      { label: 'Automation', icon: Zap },
                      { label: 'Insights', icon: Search },
                    ].map(({ label, icon: Icon }) => (
                      <div key={label} className="flex min-w-0 flex-col items-center gap-2 rounded-xl border border-[#DDEFE7] bg-[#F5FBF7] px-2 py-3 text-center">
                        <Icon className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                        <span className="text-[11px] font-medium text-[#365C49]">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#059669] dark:text-[#10B981]">
                  <span>Explore AI Solutions</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            </Reveal>

            {/* Card 4: Cyber Security Support (7 cols) */}
            <Reveal delay={0.14} className="lg:col-span-7">
              <Link
                to={`/services/${security.slug}`}
                className="group relative h-full flex flex-col justify-between rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] hover:border-[#F97316]/45 p-7 sm:p-8 transition-all duration-200 hover:-translate-y-1 overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-3xl"
                  style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.16), transparent 70%)' }}
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#F97316]/12 text-[#F97316] group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                      <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">Protect your business</span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                    {security.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed max-w-xl">
                    {security.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                    {security.offerings.map((item) => (
                      <div key={item} className="py-1.5 border-b border-[#E2E8F0]/70 dark:border-white/[0.06] truncate">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#EA580C] dark:text-[#F97316]">
                  <span>Explore Cyber Security</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4. WHY ARUVIXA — ASYMMETRIC BENTO */}
      <section className="py-20 sm:py-28 bg-[#F1F5F9]/70 dark:bg-[#08111F] border-y border-[#E2E8F0] dark:border-white/[0.08]">
        <Container>
          <SectionHeading
            kicker="Why Aruvixa"
            title="Good technology should make business simpler"
            description="We listen first, explain the options clearly and build around what will make a difference to your team."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Large Primary Feature Card */}
            <Reveal className="lg:col-span-6">
              <div className="h-full rounded-2xl bg-white dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
                <div
                  className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-45"
                  style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.16), transparent 70%)' }}
                  aria-hidden="true"
                />
                <div className="relative space-y-5">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#3B82F6]/12 text-[#3B82F6]">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0A1F44] dark:text-[#F8FAFC]">
                    Built around your business.
                  </h3>
                  <p className="text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    {WHY_ARUVIXA[0].description}
                  </p>
                </div>

                <div className="relative mt-8 pt-6 border-t border-[#E2E8F0] dark:border-white/[0.08] flex items-center justify-between text-xs font-mono text-[#64748B]">
                  <span>{WHY_ARUVIXA[0].title}</span>
                  <Layers className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                </div>
              </div>
            </Reveal>

            {/* 3 Supporting Editorial Blocks */}
            <div className="lg:col-span-6 grid grid-cols-1 gap-5">
              {WHY_ARUVIXA.slice(1).map((block, index) => (
                <Reveal key={block.number} delay={0.05 * (index + 1)}>
                  <div className="rounded-2xl bg-white dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
                    <span className="text-sm font-mono font-bold text-[#1664F5] dark:text-[#3B82F6] tabular-nums shrink-0 pt-0.5">
                      {block.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                        {block.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                        {block.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Selected work */}
      <section className="py-20 sm:py-28 lg:py-32">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              kicker="Selected work"
              title="Selected Case Studies & Projects"
              description="Explore delivered work alongside illustrative sample concepts."
            />
            <Button to="/works" variant="ghost">
              <span>Explore all work</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Project 01 — Featured Wide Showcase */}
            {featuredWorks[0] && (
              <Reveal className="lg:col-span-12">
                <article className="group rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] hover:border-[#3B82F6]/40 overflow-hidden transition-all duration-200">
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-7">
                      <WorkPreviewGraphic
                        type={featuredWorks[0].previewType}
                        accentHex={featuredWorks[0].accentHex}
                        image={featuredWorks[0].image}
                        aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto"
                      />
                    </div>
                    <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                          <span style={{ color: featuredWorks[0].accentHex }} className="font-semibold">
                            {featuredWorks[0].categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{featuredWorks[0].isSample ? 'Sample Project' : 'Case Study'}</span>
                        </div>
                        <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-[#0A1F44] dark:text-[#F8FAFC] leading-snug">
                          {featuredWorks[0].title}
                        </h3>
                        <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                          {featuredWorks[0].shortDescription}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {featuredWorks[0].technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#F1F5F9] dark:bg-white/[0.05] text-[#475569] dark:text-[#94A3B8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 pt-5 border-t border-[#E2E8F0] dark:border-white/[0.08]">
                        <Link
                          to={`/works/${featuredWorks[0].slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1664F5] dark:text-[#3B82F6]"
                        >
                          <span>View case study</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Projects 02 & 03 — Asymmetric 6/6 Pair */}
            {featuredWorks.slice(1).map((work, index) => (
              <Reveal key={work.id} delay={0.06 * (index + 1)} className="lg:col-span-6">
                <article className="group h-full rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] hover:border-[#3B82F6]/40 overflow-hidden transition-all duration-200 hover:-translate-y-1 flex flex-col">
                  <WorkPreviewGraphic
                    type={work.previewType}
                    accentHex={work.accentHex}
                    image={work.image}
                  />
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                        <span style={{ color: work.accentHex }} className="font-semibold">
                          {work.categoryLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{work.isSample ? 'Sample Project' : 'Case Study'}</span>
                      </div>
                      <h3 className="mt-2.5 text-xl font-bold text-[#0A1F44] dark:text-[#F8FAFC] leading-snug">
                        {work.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                        {work.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-white/[0.08] flex items-center justify-between gap-3">
                      <span className="text-xs font-mono text-[#64748B] truncate">
                        {work.technologies.slice(0, 3).join(' · ')}
                      </span>
                      <Link
                        to={`/works/${work.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1664F5] dark:text-[#3B82F6] whitespace-nowrap shrink-0"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* How we work */}
      <section className="py-20 sm:py-28 bg-[#F1F5F9]/70 dark:bg-[#08111F] border-t border-[#E2E8F0] dark:border-white/[0.08]">
        <Container>
          <SectionHeading
            kicker="How we work"
            title="A clear process, from first conversation to ongoing support"
            description="You stay involved at every step, with clear priorities and regular updates."
          />
          <ProcessTimeline />
        </Container>
      </section>

      {/* Cyber security */}
      <CyberSecuritySection />

      {/* Client stories */}
      <section className="py-16 sm:py-20 border-t border-[#E2E8F0] dark:border-white/[0.08] bg-[#F1F5F9]/50 dark:bg-[#08111F]">
        <Container>
          {TESTIMONIALS.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6] mb-2">
                  Real client stories, shared with permission
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                  We keep our work honest and our promises clear.
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
                  We’ll share client feedback here when it is available to publish. In the meantime, tell us what you’re working on.
                </p>
              </div>
              <Button to="/contact" variant="secondary">
                <span>Start a conversation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-2xl bg-white dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] p-6 space-y-4"
                >
                  <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    “{t.quote}”
                  </p>
                  <footer className="text-xs font-semibold text-[#0A1F44] dark:text-white">
                    {t.name} · {t.role}, {t.company}
                  </footer>
                </blockquote>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Frequently asked questions */}
      <section className="py-20 sm:py-28">
        <Container className="max-w-4xl">
          <SectionHeading
            align="center"
            kicker="Common questions"
            title="Frequently Asked Questions"
            description="Straightforward answers on engagement scope, timelines, and ongoing support."
          />

          <div className="mt-12">
            <HomeFaq items={HOME_FAQS} />
          </div>
        </Container>
      </section>

      {/* 11. FINAL CTA BANNER */}
      <ConsultationBanner />
    </>
  );
}
