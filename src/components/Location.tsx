import { useEffect, useState } from 'react';
import { MapPin, Clock, Phone, Instagram } from 'lucide-react';
import { CONTACT, isBusinessOpen, SCHEDULE } from '@/data/site';
import { revealDelay } from '@/utils/reveal';

function MapPanel() {
  return (
    <div className="reveal relative min-h-[420px] border border-neutral-700 overflow-hidden grid-bg">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(255,255,255,0.07),transparent_60%)]" />
      <svg
        className="absolute inset-0 w-full h-full opacity-25"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
        role="presentation"
      >
        <line x1="0" y1="25" x2="100" y2="30" stroke="white" strokeWidth="0.4" />
        <line x1="0" y1="60" x2="100" y2="55" stroke="white" strokeWidth="0.6" />
        <line x1="0" y1="85" x2="100" y2="90" stroke="white" strokeWidth="0.4" />
        <line x1="25" y1="0" x2="30" y2="100" stroke="white" strokeWidth="0.4" />
        <line x1="65" y1="0" x2="60" y2="100" stroke="white" strokeWidth="0.6" />
        <line x1="88" y1="0" x2="92" y2="100" stroke="white" strokeWidth="0.4" />
      </svg>

      <div className="absolute left-[55%] top-[40%]">
        <span className="absolute -inset-4 rounded-full border border-white/70 animate-pulse-ring" />
        <span className="relative block w-4 h-4 bg-white rounded-full" />
        <div className="absolute left-6 top-0 border border-neutral-600 bg-black/80 backdrop-blur px-4 py-2 whitespace-nowrap">
          <div className="font-display text-lg tracking-widest uppercase">Barbearia</div>
        </div>
      </div>

      <div className="absolute bottom-5 left-5 font-mono text-[10px] tracking-[0.3em] text-neutral-400 uppercase">
        Mapa — Centro SP
      </div>
      <div className="absolute bottom-5 right-5">
        <a
          href={CONTACT.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border border-neutral-400 px-5 py-2 font-mono text-[10px] uppercase tracking-[0.25em] transition-colors duration-300 ease-out hover:bg-white hover:text-black hover:border-white"
        >
          Traçar rota
        </a>
      </div>
    </div>
  );
}

export default function Location() {
  const [isOpen, setIsOpen] = useState(() => isBusinessOpen(new Date()));

  useEffect(() => {
    const updateStatus = (): void => setIsOpen(isBusinessOpen(new Date()));
    const intervalId = window.setInterval(updateStatus, 60_000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section
      id="localizacao"
      className="relative py-28 md:py-36 border-t border-neutral-800 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-stretch">
        <div>
          <div className="reveal flex items-center gap-3 mb-6">
            <span className="w-10 h-px bg-neutral-500" />
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-neutral-400">
              03 — Localização
            </p>
          </div>

          <h2 className="reveal font-display uppercase text-6xl md:text-7xl leading-[0.9] mb-8">
            Onde a <span className="text-stroke">mágica</span> acontece
          </h2>

          <div className="reveal space-y-px bg-neutral-800 border border-neutral-800 mb-10">
            <div className="bg-black p-6 flex items-start gap-4 hover:bg-neutral-950 transition-colors duration-300 ease-out">
              <MapPin className="w-5 h-5 mt-0.5 text-neutral-300 shrink-0" strokeWidth={1.5} />
              <div>
                <div className="font-display text-xl tracking-wide uppercase">
                  {CONTACT.address}
                </div>
              </div>
            </div>
            <div className="bg-black p-6 flex items-start gap-4 hover:bg-neutral-950 transition-colors duration-300 ease-out">
              <Phone className="w-5 h-5 mt-0.5 text-neutral-300 shrink-0" strokeWidth={1.5} />
              <div>
                <a
                  href={CONTACT.phoneHref}
                  className="font-display text-xl tracking-wide uppercase hover:text-neutral-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {CONTACT.phone}
                </a>
                <div className="text-neutral-400 text-sm mt-1">{CONTACT.phoneDetail}</div>
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm text-neutral-300 underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Agendar pelo WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="reveal border border-neutral-800">
            <div className="px-6 py-4 border-b border-neutral-800 flex items-center gap-3">
              <Clock className="w-4 h-4 text-neutral-300" strokeWidth={1.5} />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-300">
                Horários
              </span>
              <span
                role="status"
                className="ml-auto flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-300"
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isOpen ? 'bg-white animate-blink' : 'bg-neutral-600'
                  }`}
                />
                {isOpen ? 'Aberto agora' : 'Fechado agora'}
              </span>
            </div>
            {SCHEDULE.map((entry, i) => (
              <div
                key={entry.day}
                className={`px-6 py-3.5 flex justify-between items-center hover:bg-neutral-950 transition-colors duration-300 ease-out ${
                  i < SCHEDULE.length - 1 ? 'border-b border-neutral-900' : ''
                }`}
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-300">
                  {entry.day}
                </span>
                <span
                  className={`font-mono text-xs tracking-[0.2em] ${
                    entry.opensAtMinutes === undefined
                      ? 'text-neutral-600 line-through'
                      : 'text-white'
                  }`}
                >
                  {entry.hours}
                </span>
              </div>
            ))}
          </div>

          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal inline-flex items-center gap-3 mt-8 font-mono text-xs uppercase tracking-[0.3em] text-neutral-300 hover:text-white transition-colors duration-300 ease-out group"
            style={revealDelay(200)}
          >
            <Instagram className="w-4 h-4" strokeWidth={1.5} />
            {CONTACT.instagram}
            <span className="w-8 h-px bg-neutral-600 transition-all duration-300 ease-out group-hover:w-14 group-hover:bg-white" />
          </a>
        </div>

        <MapPanel />
      </div>
    </section>
  );
}
