interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {kicker && (
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6] mb-3 font-mono">
          {kicker}
        </p>
      )}
      <h2 className="text-[clamp(1.85rem,3.6vw,3.25rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#0A1F44] dark:text-[#F8FAFC]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#475569] dark:text-[#94A3B8] max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
