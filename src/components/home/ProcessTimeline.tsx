import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROCESS_STEPS } from '../../data/home';

export function ProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const progressWidth = `${((activeIndex + 1) / PROCESS_STEPS.length) * 100}%`;

  return (
    <div className="mt-14">
      {/* Desktop Horizontal Interactive Storytelling */}
      <div className="hidden lg:block">
        <div className="relative mb-8">
          <div className="h-[2px] w-full bg-[#E2E8F0] dark:bg-white/[0.08] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#3B82F6]"
              initial={false}
              animate={{ width: progressWidth }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeIndex;
            const isPast = idx <= activeIndex;

            return (
              <motion.button
                key={item.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onViewportEnter={() => {
                  if (idx > activeIndex) setActiveIndex(idx);
                }}
                viewport={{ once: true, amount: 0.6 }}
                className={`text-left rounded-2xl p-6 border transition-all duration-200 ${
                  isActive
                    ? 'bg-white dark:bg-[#101C30] border-[#3B82F6]/45 shadow-md dark:shadow-black/30'
                    : 'bg-white/60 dark:bg-[#0D1728]/70 border-[#E2E8F0] dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.16]'
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-xl font-mono text-sm font-bold tabular-nums transition-colors ${
                      isPast
                        ? 'bg-[#1664F5] dark:bg-[#3B82F6] text-white'
                        : 'bg-[#F1F5F9] dark:bg-white/[0.06] text-[#64748B]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                    Stage {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {item.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet Vertical Timeline */}
      <div className="lg:hidden relative pl-6 border-l border-[#E2E8F0] dark:border-white/[0.1] space-y-6">
        {PROCESS_STEPS.map((item) => (
          <div
            key={item.step}
            className="relative rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] p-5"
          >
            <span
              className="absolute -left-[35px] top-6 w-5 h-5 rounded-full bg-[#1664F5] dark:bg-[#3B82F6] border-4 border-[#F8FAFC] dark:border-[#050914]"
              aria-hidden="true"
            />
            <span className="text-xs font-mono font-semibold text-[#3B82F6] tabular-nums">
              {item.step}
            </span>
            <h3 className="mt-1 text-lg font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
