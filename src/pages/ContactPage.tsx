import { useSearchParams } from 'react-router-dom';
import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../config/company';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ContactForm } from '../components/common/ContactForm';
import { SeoHead } from '../components/common/SeoHead';
import { Container } from '../components/ui/Container';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') ?? undefined;

  const whatsappLink = `${COMPANY.whatsappUrl}?text=${encodeURIComponent(
    COMPANY.whatsappDefaultMessage
  )}`;

  return (
    <>
      <SeoHead
        title={`Contact – ${COMPANY.name}`}
        description={`Contact ${COMPANY.name} at ${COMPANY.phoneDisplay} or ${COMPANY.email} to schedule a free 30-minute consultation.`}
        path="/contact"
      />

      <section className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <Container>
          <Breadcrumb items={[{ label: 'Contact' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Direct Channels & Availability */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6] mb-3">
                  Contact {COMPANY.name}
                </p>
                <h1 className="text-[clamp(2.125rem,4.2vw,3.35rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0A1F44] dark:text-[#F8FAFC]">
                  Let&apos;s build something useful.
                </h1>
                <p className="mt-4 text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  Share your project goals, automation bottlenecks, or security questions. Every enquiry includes an optional free 30-minute consultation.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#E2E8F0] dark:border-white/[0.08]">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3.5 text-sm font-semibold text-[#0A1F44] dark:text-[#F8FAFC] hover:text-[#3B82F6] transition-colors tabular-nums"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#3B82F6]/12 text-[#3B82F6] shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-normal text-[#64748B]">Phone</div>
                    <div>{COMPANY.phoneDisplay}</div>
                  </div>
                </a>

                <a
                  href={COMPANY.emailHref}
                  className="flex items-center gap-3.5 text-sm font-semibold text-[#0A1F44] dark:text-[#F8FAFC] hover:text-[#3B82F6] transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#3B82F6]/12 text-[#3B82F6] shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-normal text-[#64748B]">Email</div>
                    <div>{COMPANY.email}</div>
                  </div>
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-sm font-semibold text-[#0A1F44] dark:text-[#F8FAFC] hover:text-[#10B981] transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#10B981]/12 text-[#10B981] shrink-0">
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-normal text-[#64748B]">WhatsApp</div>
                    <div>Chat directly on WhatsApp</div>
                  </div>
                </a>

                <a
                  href={COMPANY.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-sm font-semibold text-[#0A1F44] dark:text-[#F8FAFC] hover:text-[#3B82F6] transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#8B5CF6]/12 text-[#8B5CF6] shrink-0">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-normal text-[#64748B]">Website</div>
                    <div>{COMPANY.website}</div>
                  </div>
                </a>
              </div>

              {/* Availability & Location Block */}
              <div className="rounded-2xl bg-[#F1F5F9] dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] p-5 space-y-3">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[#0A1F44] dark:text-[#F8FAFC]">
                  <Clock className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                  <span>Response within 24 hours (Mon – Sat)</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                  <MapPin className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
                  <span>India · Serving remote &amp; global clients</span>
                </div>
              </div>
            </div>

            {/* Right Column: Validated Lead Form */}
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] p-6 sm:p-9">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                  Send an Enquiry
                </h2>
                <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">
                  Tell us what you need—we will follow up with practical next steps.
                </p>
              </div>
              <ContactForm
                defaultService={preselectedService}
                sourcePage="/contact"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
