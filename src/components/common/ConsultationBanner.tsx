import { ArrowRight, MessageCircle } from 'lucide-react';
import { COMPANY } from '../../config/company';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

interface ConsultationBannerProps {
  title?: string;
  subtitle?: string;
}

export function ConsultationBanner({
  title = 'Turn Your Ideas Into Real Solutions.',
  subtitle = "Let's discuss what you're building, what you're trying to improve, and where technology can help.",
}: ConsultationBannerProps) {
  const whatsappLink = `${COMPANY.whatsappUrl}?text=${encodeURIComponent(
    COMPANY.whatsappDefaultMessage
  )}`;

  return (
    <section className="relative overflow-hidden border-y border-[#DCE6F4] bg-[#EDF4FF] text-[#0A1F44]">
      <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-white/70 blur-3xl" aria-hidden="true" />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1664F5] mb-4">
            {COMPANY.consultationTitle}
          </p>
          <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A1F44]">
            {title}
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#475569] max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <Button to="/contact" variant="primary" className="min-h-[48px] px-7 text-base">
              <span>Get in Touch</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-white hover:bg-[#F8FAFC] border border-[#DCE6F4] text-[#0A1F44] font-semibold text-base transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
