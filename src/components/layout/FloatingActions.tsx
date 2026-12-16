import { ArrowUpRight, MessageCircle, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../../config/company';

/**
 * Conversion triggers on every page:
 * - Desktop / Tablet: Floating bottom-right WhatsApp button with "Chat with us" tooltip.
 * - Mobile: Compact fixed bottom action bar (Call | WhatsApp | Get Started) with iOS safe-area padding.
 */
export function FloatingActions() {
  const whatsappLink = `${COMPANY.whatsappUrl}?text=${encodeURIComponent(
    COMPANY.whatsappDefaultMessage
  )}`;

  return (
    <>
      {/* Desktop / Tablet Floating WhatsApp Button */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-30 items-center group">
        <span
          role="tooltip"
          className="mr-3 px-3 py-1.5 rounded-lg bg-[#0D1728] border border-white/[0.1] text-[#F8FAFC] text-xs font-semibold shadow-xl opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200 whitespace-nowrap"
        >
          Chat with us
        </span>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="inline-flex items-center justify-center h-13 w-13 group-hover:w-auto group-hover:px-4 gap-2 rounded-full bg-[#10B981] hover:bg-[#059669] text-white shadow-lg shadow-[#10B981]/25 transition-all duration-200"
        >
          <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className="hidden group-hover:inline text-xs font-semibold whitespace-nowrap">
            WhatsApp
          </span>
        </a>
      </div>

      {/* Mobile Fixed Bottom Action Bar (Call | WhatsApp | Get Started) */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#08111F]/95 backdrop-blur-lg border-t border-[#E2E8F0] dark:border-white/[0.08] pb-[env(safe-area-inset-bottom)]"
        role="region"
        aria-label="Mobile Quick Actions"
      >
        <div className="grid grid-cols-3 h-12">
          <a
            href={COMPANY.phoneHref}
            className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0A1F44] dark:text-[#F8FAFC] border-r border-[#E2E8F0] dark:border-white/[0.08] active:bg-slate-100 dark:active:bg-white/[0.06]"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0A1F44] dark:text-[#F8FAFC] border-r border-[#E2E8F0] dark:border-white/[0.08] active:bg-slate-100 dark:active:bg-white/[0.06]"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <Link
            to="/contact"
            className="flex items-center justify-center gap-1 text-xs font-semibold text-white bg-[#1664F5] dark:bg-[#3B82F6] active:opacity-90"
          >
            <span>Get Started</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
