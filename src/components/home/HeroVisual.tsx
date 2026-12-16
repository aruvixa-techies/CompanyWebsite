import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, CircleHelp, Code2, Megaphone, ShieldCheck, Sparkles } from 'lucide-react';

const CAPABILITIES = [
  { label: 'Software', detail: 'Digital products', icon: Code2, color: '#1664F5' },
  { label: 'Marketing', detail: 'Reach the right people', icon: Megaphone, color: '#7C3AED' },
  { label: 'AI solutions', detail: 'Make work simpler', icon: Sparkles, color: '#059669' },
  { label: 'Security', detail: 'Protect what matters', icon: ShieldCheck, color: '#EA580C' },
];

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[560px] lg:max-w-none"
      aria-label="Illustration of the digital services Aruvixa brings together"
    >
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-100/70 via-white to-sky-50 dark:from-[#0B1C32]/80 dark:via-[#050914] dark:to-[#0B1C32]/80" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-2xl border border-[#DCE6F4] bg-white p-4 shadow-[0_24px_70px_-38px_rgba(10,31,68,0.28)] sm:p-6 dark:border-white/[0.08] dark:bg-[#0D1728] dark:shadow-black/30">
        <div className="flex items-center justify-between gap-4 border-b border-[#E8EEF6] pb-4 dark:border-white/[0.08]">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF1FF] text-[#1664F5] dark:bg-[#1E3A5F] dark:text-[#93C5FD]">
              <span className="text-sm font-bold">A</span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#0A1F44] dark:text-[#F8FAFC]">Your digital foundation</p>
              <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">A practical partner, from idea to growth</p>
            </div>
          </div>
          <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-[#F0F7F2] px-3 py-1.5 text-xs font-medium text-[#287346] sm:inline-flex dark:bg-[#123325] dark:text-[#86EFAC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#43A66B]" />
            Built around your goals
          </span>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8EEF6] text-[#64748B] sm:hidden dark:border-white/[0.08] dark:text-[#94A3B8]" aria-hidden="true">
            <CircleHelp className="h-4 w-4" />
          </span>
        </div>

        <div className="grid gap-4 pt-5 sm:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-xl bg-[#F6F8FC] p-4 sm:p-5 dark:bg-[#08111F]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">A clearer way forward</p>
                <h2 className="mt-1 text-lg font-bold tracking-tight text-[#0A1F44] sm:text-xl dark:text-[#F8FAFC]">One team. Four capabilities.</h2>
              </div>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#1664F5]" aria-hidden="true" />
            </div>

            <div className="relative mt-5 flex min-h-[148px] items-center justify-center overflow-hidden rounded-lg border border-[#E1E9F4] bg-white px-3 py-4 dark:border-white/[0.08] dark:bg-[#101C30]">
              <svg
                viewBox="0 0 360 142"
                className="absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="xMidYMid meet"
              >
                <path d="M75 41 C118 41 125 71 160 71" stroke="#A7BDE8" strokeWidth="2" />
                <path d="M285 41 C242 41 235 71 200 71" stroke="#C9B6F1" strokeWidth="2" />
                <path d="M75 101 C118 101 125 71 160 71" stroke="#A9D9C0" strokeWidth="2" />
                <path d="M285 101 C242 101 235 71 200 71" stroke="#F0C3A8" strokeWidth="2" />
                <circle cx="180" cy="71" r="31" fill="#EFF4FF" />
                <circle
                  cx="180"
                  cy="71"
                  r="21"
                  fill="white"
                  stroke="#D8E4F6"
                  className="dark:fill-[#101C30] dark:stroke-[#334155]"
                />
                <path d="M172 71h16M180 63v16" stroke="#1664F5" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="65" cy="41" r="13" fill="#EAF1FF" />
                <circle cx="295" cy="41" r="13" fill="#F2ECFF" />
                <circle cx="65" cy="101" r="13" fill="#EAF7EF" />
                <circle cx="295" cy="101" r="13" fill="#FFF1E8" />
                <circle cx="65" cy="41" r="4" fill="#1664F5" />
                <circle cx="295" cy="41" r="4" fill="#7C3AED" />
                <circle cx="65" cy="101" r="4" fill="#10B981" />
                <circle cx="295" cy="101" r="4" fill="#F97316" />
              </svg>
              <div className="relative z-10 rounded-lg border border-[#DCE6F4] bg-white px-3 py-2 text-center shadow-sm dark:border-white/[0.1] dark:bg-[#101C30]">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">Your business</p>
                <p className="mt-0.5 text-xs font-bold text-[#0A1F44] dark:text-[#F8FAFC]">Ready for what’s next</p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              The right mix of technology, visibility and support—planned around your needs.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
            {CAPABILITIES.map(({ label, detail, icon: Icon, color }) => (
              <div key={label} className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#E8EEF6] bg-white p-3 sm:gap-3 sm:p-3.5 dark:border-white/[0.08] dark:bg-[#101C30]">
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${color}12`, color }}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[#0A1F44] sm:text-sm dark:text-[#F8FAFC]">{label}</p>
                  <p className="mt-0.5 hidden truncate text-xs text-[#64748B] sm:block dark:text-[#94A3B8]">{detail}</p>
                </div>
                <Check className="ml-auto hidden h-4 w-4 shrink-0 text-[#6D9A7C] sm:block" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8EEF6] pt-4 text-xs text-[#64748B] dark:border-white/[0.08] dark:text-[#94A3B8]">
          <span>Ideas • Automation • Growth • Together</span>
          <span className="font-semibold text-[#1664F5] dark:text-[#60A5FA]">Let’s make it work for you</span>
        </div>
      </div>
    </motion.div>
  );
}
