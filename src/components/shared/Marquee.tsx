import type { ReactNode } from 'react';

interface MarqueeProps {
  items: string[];
  renderItem: (item: string) => ReactNode;
  className?: string;
}

export default function Marquee({ items, renderItem, className = '' }: MarqueeProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="flex whitespace-nowrap animate-marquee w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {items.map((item) => renderItem(item))}
          </div>
        ))}
      </div>
    </div>
  );
}
