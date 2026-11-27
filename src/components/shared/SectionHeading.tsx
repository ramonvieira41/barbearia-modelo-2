import type { ReactNode } from 'react';

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: string;
}

export default function SectionHeading({
  index,
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
      <div>
        <div className="reveal flex items-center gap-3 mb-6">
          <span className="w-10 h-px bg-neutral-500" />
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-neutral-400">
            {index} — {label}
          </p>
        </div>
        <h2 className="reveal font-display uppercase text-6xl md:text-7xl leading-[0.9]">
          {title}
        </h2>
      </div>
      {description && (
        <p className="reveal font-mono text-xs uppercase tracking-[0.25em] text-neutral-400 max-w-xs leading-loose">
          {description}
        </p>
      )}
    </div>
  );
}
