import { ArrowDown, MapPin } from 'lucide-react';
import BarberPole from '@/components/shared/BarberPole';
import Marquee from '@/components/shared/Marquee';
import { HERO_MARQUEE_ITEMS } from '@/data/site';

const BADGE_TEXT = 'CORTE • ESTILO • PRECISÃO • DESDE 2015 • ';
const BARCODE_WIDTHS = [3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3, 1, 2, 4, 1, 3, 2];

function RotatingBadge() {
  return (
    <div className="relative w-32 h-32 animate-spin-slow" role="presentation">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <path
            id="badge-circle"
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <text className="fill-white font-mono text-[8.5px] uppercase tracking-[0.22em]">
          <textPath href="#badge-circle">{BADGE_TEXT}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="w-2 h-2 bg-white rounded-full animate-blink" />
      </div>
    </div>
  );
}

function Barcode() {
  return (
    <div className="flex items-end gap-[3px] h-10" role="presentation">
      {BARCODE_WIDTHS.map((width, i) => (
        <div
          key={i}
          className="bg-white h-full"
          style={{ width, opacity: 0.4 + ((i * 7) % 10) / 16 }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-bg"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_75%)] pointer-events-none" />

      <div className="absolute left-6 lg:left-14 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-4">
        <BarberPole />
        <span className="font-mono text-[10px] tracking-[0.3em] text-neutral-500 uppercase [writing-mode:vertical-rl]">
          Precisão
        </span>
      </div>

      <div className="absolute right-8 lg:right-20 top-28 hidden md:block animate-float">
        <RotatingBadge />
      </div>

      <div className="absolute right-10 bottom-36 hidden lg:block">
        <div className="relative w-72 border border-neutral-700 px-5 py-4">
          <div className="absolute -top-px left-6 right-6 h-px bg-white animate-cut-line" />
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-neutral-400 mb-3">
            Sistema de corte
          </p>
          <div className="flex items-end justify-between gap-4">
            <Barcode />
            <div className="font-display text-4xl leading-none whitespace-nowrap">100%</div>
          </div>
          <div className="mt-3 border-t border-neutral-800 pt-2 font-mono text-[9px] text-neutral-500 tracking-[0.22em] uppercase">
            Navalha.co — SP 0087
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 bg-white animate-blink" />
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-neutral-300">
            Barbearia & Estúdio — desde 2015
          </p>
        </div>

        <h1 className="font-display uppercase leading-[0.85] ml-8">
          <span className="block text-[18vw] md:text-[11rem] tracking-wide">O corte</span>
          <span className="block text-[18vw] md:text-[11rem] tracking-wide text-stroke">
            define
          </span>
          <span className="block text-[18vw] md:text-[11rem] tracking-wide">
            o homem<span className="text-white">.</span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
          <p className="max-w-md text-neutral-300 leading-relaxed">
            Tradição clássica com precisão tecnológica. Cada fio no lugar, cada
            detalhe medido. Bem-vindo à barbearia do futuro.
          </p>
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] tracking-[0.3em] text-neutral-500 uppercase">
              Navalha.co — SP 0087
            </span>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-5 pb-16">
          <a
            href="#servicos"
            className="group relative overflow-hidden border border-white px-10 py-4 font-mono text-xs uppercase tracking-[0.3em] transition-colors duration-300 ease-out hover:text-black"
          >
            <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative">Ver serviços</span>
          </a>
          <a
            href="#localizacao"
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-neutral-300 hover:text-white transition-colors duration-300 ease-out"
          >
            <MapPin className="w-4 h-4" />
            Rua da Navalha, 87
          </a>
          <div className="flex items-center gap-2 text-neutral-400">
            <ArrowDown className="w-4 h-4 animate-float" />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Role</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 border-y border-neutral-800 bg-black/60">
        <Marquee
          items={HERO_MARQUEE_ITEMS}
          className="py-3"
          renderItem={(item) => (
            <span
              key={item}
              className="font-display text-xl tracking-[0.3em] uppercase text-neutral-300 px-8 flex items-center gap-8"
            >
              {item} <span className="text-neutral-600">✂</span>
            </span>
          )}
        />
      </div>
    </section>
  );
}
