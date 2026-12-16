import type { WorkItem } from '../../data/works';

interface WorkPreviewGraphicProps {
  type: WorkItem['previewType'];
  accentHex: string;
  image?: string;
  aspectClass?: string;
}

/**
 * Shows a supplied project image or a CSS/SVG preview when one is unavailable.
 */
export function WorkPreviewGraphic({
  type,
  accentHex,
  image,
  aspectClass = 'aspect-[16/10]',
}: WorkPreviewGraphicProps) {
  if (image) {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#F8FAFC] dark:bg-[#08111F] border-b border-[#E2E8F0] dark:border-white/[0.08]`}
      >
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden bg-[#F1F5F9] dark:bg-[#08111F] border-b border-[#E2E8F0] dark:border-white/[0.08]`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-20 dark:opacity-25"
        style={{
          background: `radial-gradient(circle at 82% 18%, ${accentHex}, transparent 60%)`,
        }}
      />

      <div className="absolute inset-0 bg-precision-grid opacity-70" />

      <div className="relative z-10 h-full w-full p-5 sm:p-6 flex items-center justify-center">
        <div className="w-full h-full rounded-xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.1] shadow-sm p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-white/[0.06] pb-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/20" />
            </div>
            <div className="h-1.5 w-16 rounded bg-slate-200 dark:bg-white/10" />
          </div>

          {type === 'dashboard' && (
            <div className="grid grid-cols-3 gap-2.5 pt-2.5 flex-1">
              <div className="col-span-1 rounded-lg bg-[#F8FAFC] dark:bg-[#08111F] p-2 flex flex-col gap-1.5">
                <div className="h-2 w-10 rounded bg-slate-200 dark:bg-white/15" />
                <div className="h-2 w-12 rounded bg-slate-200 dark:bg-white/10" />
                <div className="h-2 w-8 rounded bg-slate-200 dark:bg-white/10" />
              </div>
              <div className="col-span-2 flex flex-col gap-2">
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-8 rounded-lg bg-[#F8FAFC] dark:bg-[#08111F] p-1.5">
                    <div className="h-2 w-8 rounded" style={{ backgroundColor: accentHex }} />
                  </div>
                  <div className="h-8 rounded-lg bg-[#F8FAFC] dark:bg-[#08111F] p-1.5">
                    <div className="h-2 w-10 rounded bg-slate-300 dark:bg-white/20" />
                  </div>
                </div>
                <div className="flex-1 rounded-lg bg-[#F8FAFC] dark:bg-[#08111F] p-2 flex items-end gap-1.5">
                  <div className="w-full h-5 rounded-sm bg-slate-200 dark:bg-white/10" />
                  <div className="w-full h-8 rounded-sm bg-slate-200 dark:bg-white/15" />
                  <div className="w-full h-11 rounded-sm" style={{ backgroundColor: accentHex, opacity: 0.9 }} />
                  <div className="w-full h-7 rounded-sm bg-slate-200 dark:bg-white/15" />
                  <div className="w-full h-10 rounded-sm bg-slate-300 dark:bg-white/20" />
                </div>
              </div>
            </div>
          )}

          {type === 'commerce' && (
            <div className="grid grid-cols-3 gap-2.5 pt-2.5 flex-1">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="rounded-lg bg-[#F8FAFC] dark:bg-[#08111F] p-2 flex flex-col justify-between"
                >
                  <div
                    className="w-full flex-1 rounded-md mb-2"
                    style={{
                      backgroundColor: item === 1 ? accentHex : undefined,
                      opacity: item === 1 ? 0.22 : 1,
                    }}
                  >
                    {item !== 1 && (
                      <div className="w-full h-full rounded-md bg-slate-200/80 dark:bg-white/10" />
                    )}
                  </div>
                  <div className="h-2 w-3/4 rounded bg-slate-300 dark:bg-white/15 mb-1" />
                  <div className="h-2 w-1/2 rounded" style={{ backgroundColor: accentHex }} />
                </div>
              ))}
            </div>
          )}

          {type === 'mobile' && (
            <div className="flex items-center justify-center gap-4 pt-2 flex-1">
              <div className="w-24 h-full rounded-xl border border-[#E2E8F0] dark:border-white/[0.1] bg-[#F8FAFC] dark:bg-[#08111F] p-2 flex flex-col justify-between">
                <div className="h-1.5 w-10 mx-auto rounded bg-slate-300 dark:bg-white/20" />
                <div className="space-y-1.5">
                  <div className="h-6 rounded-md bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08]" />
                  <div className="h-6 rounded-md bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08]" />
                </div>
                <div className="h-4 rounded-md" style={{ backgroundColor: accentHex }} />
              </div>
              <div className="flex-1 space-y-2">
                <div className="h-3 w-3/4 rounded bg-slate-200 dark:bg-white/15" />
                <div className="h-2.5 w-full rounded bg-slate-100 dark:bg-white/10" />
                <div className="h-2.5 w-5/6 rounded bg-slate-100 dark:bg-white/10" />
              </div>
            </div>
          )}

          {(type === 'social' || type === 'seo') && (
            <div className="flex flex-col justify-between pt-2.5 flex-1 gap-2">
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 w-3/4 rounded bg-slate-200 dark:bg-white/15" />
                  <div className="h-2 w-1/2 rounded bg-slate-100 dark:bg-white/10" />
                </div>
                <div className="h-6 w-14 rounded-md opacity-90" style={{ backgroundColor: accentHex }} />
              </div>
              <svg viewBox="0 0 220 64" className="w-full flex-1" fill="none">
                <path
                  d="M6 54 C 44 48, 66 36, 98 38 C 130 40, 154 18, 214 10"
                  stroke={accentHex}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M6 54 C 44 48, 66 36, 98 38 C 130 40, 154 18, 214 10 L 214 62 L 6 62 Z"
                  fill={accentHex}
                  opacity="0.14"
                />
              </svg>
            </div>
          )}

          {(type === 'chatbot' || type === 'automation') && (
            <div className="flex flex-col justify-center gap-2 pt-2.5 flex-1">
              <div className="self-start max-w-[75%] rounded-lg bg-slate-100 dark:bg-[#08111F] px-3 py-2">
                <div className="h-2 w-28 rounded bg-slate-300 dark:bg-white/20" />
              </div>
              <div
                className="self-end max-w-[78%] rounded-lg px-3 py-2"
                style={{ backgroundColor: `${accentHex}22` }}
              >
                <div className="h-2 w-32 rounded mb-1" style={{ backgroundColor: accentHex }} />
                <div className="h-2 w-20 rounded bg-slate-300 dark:bg-white/20" />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <div className="h-2 flex-1 rounded bg-slate-100 dark:bg-white/10" />
                <div className="h-4 w-8 rounded" style={{ backgroundColor: accentHex }} />
              </div>
            </div>
          )}

          {type === 'security' && (
            <div className="flex items-center gap-4 pt-2.5 flex-1">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${accentHex}1F` }}
              >
                <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke={accentHex} strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className="flex-1 space-y-2">
                <div className="h-2.5 w-full rounded bg-slate-200 dark:bg-white/15" />
                <div className="h-2.5 w-4/5 rounded bg-slate-200 dark:bg-white/15" />
                <div className="h-2.5 w-2/3 rounded" style={{ backgroundColor: accentHex, opacity: 0.75 }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
