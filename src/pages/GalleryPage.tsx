import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { COMPANY } from '../config/company';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/gallery';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ConsultationBanner } from '../components/common/ConsultationBanner';
import { SeoHead } from '../components/common/SeoHead';
import { Container } from '../components/ui/Container';

const GALLERY_FILTERS: { value: GalleryCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'projects', label: 'Projects' },
  { value: 'services', label: 'Services' },
];

function GalleryTileMedia({ item }: { item: GalleryItem }) {
  const aspectClasses =
    item.aspect === 'portrait'
      ? 'aspect-[3/4]'
      : item.aspect === 'square'
      ? 'aspect-square'
      : 'aspect-[16/10]';

  if (item.imagePath) {
    return (
      <img
        src={item.imagePath}
        alt={item.title}
        loading="lazy"
        className={`w-full ${aspectClasses} object-cover`}
      />
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClasses} bg-[#F1F5F9] dark:bg-[#08111F] overflow-hidden flex flex-col items-center justify-center p-6 text-center`}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at 75% 25%, ${item.accentHex}, transparent 65%)`,
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-precision-grid opacity-60" aria-hidden="true" />
      <div className="relative z-10 flex flex-col items-center gap-3">
        <span
          className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E2E8F0] dark:border-white/[0.1] bg-white dark:bg-[#101C30]"
          style={{ color: item.accentHex }}
        >
          <ImageIcon className="w-5 h-5" aria-hidden="true" />
        </span>
        <span className="text-xs font-mono text-[#64748B] dark:text-[#94A3B8]">
          {item.categoryLabel} · Visual Placeholder
        </span>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <>
      <SeoHead
        title={`Gallery – ${COMPANY.name}`}
        description="Explore La Patisserie's custom order interfaces, Aruvixa's services brochure, and the Companies Brain AI workspace."
        path="/gallery"
      />

      <section className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <Container>
          <Breadcrumb items={[{ label: 'Gallery' }]} />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6] mb-3">
                Gallery
              </p>
              <h1 className="text-[clamp(2.125rem,4.5vw,3.75rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0A1F44] dark:text-[#F8FAFC]">
                Inside {COMPANY.shortName}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                Browse real project interfaces, our services brochure, and the Companies Brain AI workspace.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter gallery items"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F1F5F9] dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08]"
            >
              {GALLERY_FILTERS.map((tab) => {
                const isActive = filter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => {
                      setFilter(tab.value);
                      setLightboxIndex(null);
                    }}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#1664F5] dark:bg-[#3B82F6] text-white'
                        : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0A1F44] dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Masonry Layout */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {visibleItems.map((item, idx) => (
              <article
                key={item.id}
                className="break-inside-avoid rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] overflow-hidden group"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="relative w-full text-left block focus-visible:outline-none"
                >
                  <GalleryTileMedia item={item} />
                  <span
                    className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#050914]/70 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>
                <div className="p-5">
                  <span
                    className="text-[11px] font-mono font-semibold uppercase tracking-wider"
                    style={{ color: item.accentHex }}
                  >
                    {item.categoryLabel}
                  </span>
                  <h2 className="mt-1 text-base font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Interactive Lightbox with Escape + Swipe */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              if (diff > 50) showPrev();
              if (diff < -50) showNext();
              touchStartX.current = null;
            }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl bg-[#0D1728] border border-white/[0.1] overflow-hidden text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-black/60 hover:bg-black/80 text-white"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <GalleryTileMedia item={activeItem} />

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.08]">
                <div>
                  <span
                    className="text-xs font-mono font-semibold uppercase tracking-wider"
                    style={{ color: activeItem.accentHex }}
                  >
                    {activeItem.categoryLabel}
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-white">{activeItem.title}</h2>
                  <p className="mt-1 text-sm text-[#94A3B8]">{activeItem.caption}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous item"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next item"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConsultationBanner />
    </>
  );
}
