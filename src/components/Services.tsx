import SectionHeading from '@/components/shared/SectionHeading';
import { SERVICES } from '@/data/site';
import { revealDelay } from '@/utils/reveal';

export default function Services() {
  return (
    <section id="servicos" className="relative py-28 md:py-36 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          index="02"
          label="Serviços"
          title={
            <>
              O que <span className="text-stroke">fazemos</span>
            </>
          }
          description="Agenda aberta de terça a sábado — sem fidelidade, sem pegadinha no preço."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-800 border border-neutral-800">
          {SERVICES.map((service, i) => (
            <article
              key={service.num}
              className="reveal group relative bg-black p-8 transition-colors duration-500 ease-out hover:bg-white"
              style={revealDelay((i % 3) * 100)}
            >
              <div className="flex items-start justify-between mb-10">
                <service.icon
                  className="w-8 h-8 text-neutral-300 transition-colors duration-500 ease-out group-hover:text-black"
                  strokeWidth={1.25}
                />
                <span className="font-mono text-xs text-neutral-600 transition-colors duration-500 ease-out group-hover:text-neutral-500">
                  /{service.num}
                </span>
              </div>
              <h3 className="font-display text-3xl uppercase tracking-wide mb-3 transition-colors duration-500 ease-out group-hover:text-black">
                {service.name}
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed mb-8 transition-colors duration-500 ease-out group-hover:text-neutral-700">
                {service.description}
              </p>
              <div className="flex items-center justify-between border-t border-neutral-800 pt-4 transition-colors duration-500 ease-out group-hover:border-neutral-300">
                <span className="font-display text-2xl transition-colors duration-500 ease-out group-hover:text-black">
                  {service.price}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500 transition-colors duration-500 ease-out group-hover:text-neutral-600">
                  {service.duration}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
