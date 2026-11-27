interface BarberPoleProps {
  className?: string;
}

export default function BarberPole({ className = '' }: BarberPoleProps) {
  return (
    <div
      className={`relative w-6 h-40 rounded-full overflow-hidden border border-neutral-500 ${className}`}
      role="presentation"
    >
      <div
        className="absolute inset-0 animate-pole-scroll"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #000 0 8px, #fff 8px 16px, #171717 16px 20px, #fff 20px 28px)',
        }}
      />
      <div className="absolute top-0 inset-x-0 h-1.5 bg-neutral-300 rounded-b" />
      <div className="absolute bottom-0 inset-x-0 h-1.5 bg-neutral-300 rounded-t" />
    </div>
  );
}
