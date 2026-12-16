import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  BrainCircuit,
  ChevronDown,
  Code2,
  Megaphone,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { COMPANY } from '../../config/company';
import { SERVICES, type ServiceCategoryId } from '../../data/services';
import { Logo } from '../common/Logo';

const SERVICE_ICONS: Record<ServiceCategoryId, typeof Code2> = {
  software: Code2,
  marketing: Megaphone,
  ai: BrainCircuit,
  security: ShieldCheck,
};

const NAV_LINKS = [
  { label: 'Our Works', to: '/works' },
  { label: 'About', to: '/about' },
  { label: 'Team', to: '/team' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => typeof window !== 'undefined' && window.localStorage.getItem('aruvixa-theme') === 'dark'
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
    window.localStorage.setItem('aruvixa-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const isServicesActive = location.pathname.startsWith('/services');
  const whatsappLink = `${COMPANY.whatsappUrl}?text=${encodeURIComponent(
    COMPANY.whatsappDefaultMessage
  )}`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-white/85 dark:bg-[#050914]/82 backdrop-blur-xl border-b border-[#E2E8F0] dark:border-white/[0.08] shadow-sm dark:shadow-black/30'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            aria-label={`${COMPANY.name} Home`}
            className="shrink-0 whitespace-nowrap focus-visible:rounded-lg"
          >
            <Logo variant="header" />
          </Link>

          {/* Center: Clean Single-Line Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] xl:text-sm font-medium text-[#475569] dark:text-[#94A3B8]"
          >
            {/* Services Mega Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors ${
                  isServicesActive
                    ? 'text-[#0A1F44] dark:text-[#F8FAFC]'
                    : 'hover:text-[#0A1F44] dark:hover:text-[#F8FAFC]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    role="menu"
                    className="absolute left-0 top-full pt-2.5 w-[540px] z-50"
                  >
                    <div className="rounded-2xl bg-white dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.09] shadow-2xl shadow-black/20 p-3">
                      <div className="grid grid-cols-2 gap-1.5">
                        {SERVICES.map((service) => {
                          const Icon = SERVICE_ICONS[service.id];
                          return (
                            <Link
                              key={service.id}
                              to={`/services/${service.slug}`}
                              role="menuitem"
                              className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F1F5F9] dark:hover:bg-white/[0.05] transition-colors"
                            >
                              <span
                                className="inline-flex items-center justify-center w-9 h-9 rounded-lg shrink-0 transition-transform duration-200 group-hover:scale-105"
                                style={{
                                  backgroundColor: `${service.accentHex}18`,
                                  color: service.accentHex,
                                }}
                              >
                                <Icon className="w-4 h-4" aria-hidden="true" />
                              </span>
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-[#0A1F44] dark:text-[#F8FAFC]">
                                  {service.title}
                                </div>
                                <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8] line-clamp-2 leading-snug">
                                  {service.offerings[0]} &amp; {service.offerings[1]}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      <div className="mt-2 pt-2 border-t border-[#E2E8F0] dark:border-white/[0.08] flex items-center justify-between px-3 py-1.5">
                        <Link
                          to="/services"
                          role="menuitem"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1664F5] dark:text-[#3B82F6] hover:underline"
                        >
                          <span>Explore all capabilities</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                        <a
                          href={COMPANY.phoneHref}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-[#94A3B8] hover:text-[#0A1F44] dark:hover:text-white tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{COMPANY.phoneDisplay}</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-2 transition-colors ${
                    isActive
                      ? 'text-[#0A1F44] dark:text-[#F8FAFC]'
                      : 'hover:text-[#0A1F44] dark:hover:text-[#F8FAFC]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Phone, Primary CTA, Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={COMPANY.phoneHref}
              className="hidden xl:inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#0A1F44] dark:hover:text-white whitespace-nowrap shrink-0 tabular-nums mr-1 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setDarkMode((enabled) => !enabled)}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={darkMode}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white/80 text-[#475569] transition-colors hover:bg-[#F1F5F9] dark:border-white/[0.08] dark:bg-[#0D1728]/80 dark:text-[#F8FAFC] dark:hover:bg-white/[0.08]"
            >
              {darkMode ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] lg:min-h-[42px] rounded-xl bg-[#1664F5] dark:bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs sm:text-sm font-semibold shadow-sm shadow-[#3B82F6]/20 transition-all duration-150 whitespace-nowrap shrink-0"
            >
              Get in Touch
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E2E8F0] dark:border-white/[0.08] bg-white/80 dark:bg-[#0D1728]/80 text-[#0A1F44] dark:text-[#F8FAFC] shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />

            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
              animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 340 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-white text-[#0A1F44] border-l border-[#E2E8F0] shadow-2xl flex flex-col dark:bg-[#0D1728] dark:text-[#F8FAFC] dark:border-white/[0.08]"
            >
              <div className="h-16 px-5 flex items-center justify-between border-b border-[#E2E8F0] dark:border-white/[0.08]">
                <Link
                  to="/"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0A1F44] dark:text-[#F8FAFC]"
                >
                  <Logo variant="drawer" />
                </Link>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#475569] hover:text-[#0A1F44] hover:bg-[#F1F5F9] dark:text-[#94A3B8] dark:hover:text-white dark:hover:bg-white/[0.06]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `flex items-center min-h-[44px] px-3.5 rounded-xl text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#EAF1FF] text-[#1664F5] dark:bg-[#1E3A5F] dark:text-[#93C5FD]'
                        : 'text-[#334155] hover:bg-[#F1F5F9] dark:text-[#CBD5E1] dark:hover:bg-white/[0.06]'
                    }`
                  }
                >
                  Home
                </NavLink>

                <div>
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className={`w-full flex items-center justify-between min-h-[44px] px-3.5 rounded-xl text-base font-semibold transition-colors ${
                      isServicesActive
                        ? 'bg-[#EAF1FF] text-[#1664F5] dark:bg-[#1E3A5F] dark:text-[#93C5FD]'
                        : 'text-[#334155] hover:bg-[#F1F5F9] dark:text-[#CBD5E1] dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileServicesOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {mobileServicesOpen && (
                    <div className="mt-1 ml-3 pl-3 border-l border-[#E2E8F0] space-y-1 dark:border-white/[0.1]">
                      <Link
                        to="/services"
                        className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-[#64748B] hover:text-[#0A1F44] dark:text-[#94A3B8] dark:hover:text-white"
                      >
                        All Services
                      </Link>
                      {SERVICES.map((service) => (
                        <Link
                          key={service.id}
                          to={`/services/${service.slug}`}
                          className="flex items-center gap-2.5 min-h-[44px] px-3 rounded-lg text-sm font-medium text-[#64748B] hover:text-[#0A1F44] dark:text-[#94A3B8] dark:hover:text-white"
                        >
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: service.accentHex }}
                            aria-hidden="true"
                          />
                          <span>{service.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center min-h-[44px] px-3.5 rounded-xl text-base font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#EAF1FF] text-[#1664F5] dark:bg-[#1E3A5F] dark:text-[#93C5FD]'
                          : 'text-[#334155] hover:bg-[#F1F5F9] dark:text-[#CBD5E1] dark:hover:bg-white/[0.06]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>

              <div className="p-4 border-t border-[#E2E8F0] space-y-2.5 dark:border-white/[0.08]">
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={COMPANY.phoneHref}
                    className="flex items-center justify-center gap-2 min-h-[44px] rounded-xl border border-[#E2E8F0] bg-white text-xs font-semibold text-[#0A1F44] tabular-nums dark:border-white/[0.1] dark:bg-[#101C30] dark:text-[#F8FAFC]"
                  >
                    <Phone className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 min-h-[44px] rounded-xl border border-[#E2E8F0] bg-white text-xs font-semibold text-[#0A1F44] dark:border-white/[0.1] dark:bg-[#101C30] dark:text-[#F8FAFC]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 w-full min-h-[48px] rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-semibold"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
