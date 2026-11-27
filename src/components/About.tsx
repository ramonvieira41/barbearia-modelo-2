import BarberPole from '@/components/shared/BarberPole';
import { STATS } from '@/data/site';
import { revealDelay } from '@/utils/reveal';

export default function About() {
  return (
    <section id="sobre" className="relative py-28 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="reveal relative">
          <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 border border-neutral-700">
            <div className="absolute inset-0 grid-bg" />
            <div className="absolute inset-0 grid place-items-center text-center">
              <div>
                <div className="font-display text-[9rem] leading-none text-stroke animate-float">
                  2015
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.4em] text-neutral-400 -mt-4">
                  Ano de fundação
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-neutral-600 -z-10" />
            <span className="absolute top-6 left-6 font-mono text-[10px] tracking-[0.3em] text-neutral-400 uppercase">
              ARQUIVO_001
            </span>
          </div>

          <div className="absolute -top-8 right-0 hidden lg:block">
            <BarberPole />
          </div>
        </div>

        <div>
          <div className="reveal flex items-center gap-3 mb-6">
            <span className="w-10 h-px bg-neutral-500" />
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-neutral-400">
              01 — Sobre nós
            </p>
          </div>

          <h2 className="reveal font-display uppercase text-6xl md:text-7xl leading-[0.9] mb-8">
            Barbearia de <span className="text-stroke">precisão</span>, não de sorte
          </h2>

          <p className="reveal text-neutral-300 leading-relaxed mb-4" style={revealDelay(100)}>
            A Navalha.Co nasceu em 2015 com uma obsessão simples: transformar o
            corte de cabelo em um ritual de precisão. Misturamos a tradição das
            barbearias clássicas com uma mentalidade moderna — consulta
            personalizada, ferramentas esterilizadas e acabamento impecável.
          </p>
          <p className="reveal text-neutral-300 leading-relaxed mb-12" style={revealDelay(200)}>
            Nada aqui é no automático. Cada cliente sai com um corte que respeita
            seu estilo de vida, seu formato de rosto e sua personalidade.
          </p>

          <div
            className="reveal grid grid-cols-2 gap-px bg-neutral-800 border border-neutral-800"
            style={revealDelay(300)}
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-black p-6 hover:bg-neutral-950 transition-colors duration-300 ease-out"
              >
                <stat.icon
                  className="w-5 h-5 text-neutral-400 mb-3 hover:text-white transition-colors duration-300"
                  strokeWidth={1.5}
                />
                <div className="font-display text-3xl">{stat.value}</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-400 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
