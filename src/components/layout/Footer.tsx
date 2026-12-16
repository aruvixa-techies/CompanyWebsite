import { Link } from 'react-router-dom';
import {
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Youtube,
} from 'lucide-react';
import { COMPANY } from '../../config/company';
import { SERVICES } from '../../data/services';
import { Logo } from '../common/Logo';
import { Container } from '../ui/Container';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-[#475569] border-t border-[#E2E8F0] pb-16 md:pb-0 dark:bg-[#0D1728] dark:text-[#94A3B8] dark:border-white/[0.08]">
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Column 1: Full Company Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block focus-visible:rounded-lg">
              <Logo variant="footer" />
            </Link>
            <p className="text-base font-semibold text-[#0A1F44] dark:text-[#F8FAFC]">
              {COMPANY.tagline}.
            </p>
            <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
              {COMPANY.footerLine}
            </p>
            <p className="text-xs font-mono tracking-wider text-[#64748B] dark:text-[#94A3B8]">
              {COMPANY.secondaryTagline}
            </p>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0A1F44] mb-4 dark:text-[#F8FAFC]">
              Services
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/services" className="hover:text-[#1664F5] transition-colors">
                  All Capabilities
                </Link>
              </li>
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#1664F5] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0A1F44] mb-4 dark:text-[#F8FAFC]">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/works" className="hover:text-[#1664F5] transition-colors">
                  Our Works
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#1664F5] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-[#1664F5] transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#1664F5] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-[#1664F5] transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#1664F5] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0A1F44] mb-4 dark:text-[#F8FAFC]">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2.5 text-[#0A1F44] hover:text-[#1664F5] transition-colors tabular-nums dark:text-[#F8FAFC] dark:hover:text-[#60A5FA]"
                >
                  <Phone className="w-4 h-4 text-[#1664F5] shrink-0" aria-hidden="true" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.emailHref}
                  className="inline-flex items-center gap-2.5 text-[#0A1F44] hover:text-[#1664F5] transition-colors dark:text-[#F8FAFC] dark:hover:text-[#60A5FA]"
                >
                  <Mail className="w-4 h-4 text-[#1664F5] shrink-0" aria-hidden="true" />
                  <span>{COMPANY.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#0A1F44] hover:text-[#1664F5] transition-colors dark:text-[#F8FAFC] dark:hover:text-[#60A5FA]"
                >
                  <Globe className="w-4 h-4 text-[#1664F5] shrink-0" aria-hidden="true" />
                  <span>{COMPANY.website}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-14 pt-8 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B] dark:border-white/[0.08] dark:text-[#94A3B8]">
          <p>
            © {currentYear} {COMPANY.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-[#1664F5] transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-[#1664F5] transition-colors">
              Terms
            </Link>
            <div className="flex items-center gap-2 pl-2 border-l border-[#E2E8F0] dark:border-white/[0.08]">
              <a
                href={COMPANY.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aruvixa Tech Solutions on LinkedIn"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0A1F44] transition-colors dark:text-[#94A3B8] dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={COMPANY.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aruvixa Tech Solutions on Instagram"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0A1F44] transition-colors dark:text-[#94A3B8] dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={COMPANY.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aruvixa Tech Solutions on YouTube"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0A1F44] transition-colors dark:text-[#94A3B8] dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
