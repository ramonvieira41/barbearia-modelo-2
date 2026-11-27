import { Scissors, Instagram, Phone, MapPin } from 'lucide-react';
import Marquee from '@/components/shared/Marquee';
import { CONTACT, FOOTER_MARQUEE_ITEMS, NAV_LINKS } from '@/data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-800 relative overflow-hidden">
      <div className="border-b border-neutral-800 py-6">
        <Marquee
          items={FOOTER_MARQUEE_ITEMS}
          renderItem={(item) => (
            <span
              key={item}
              className="font-display text-4xl md:text-6xl uppercase tracking-wider px-8 text-stroke flex items-center gap-8"
            >
              {item} <Scissors className="w-8 h-8 text-neutral-600" strokeWidth={1.25} />
            </span>
          )}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="grid place-items-center w-9 h-9 border border-neutral-600">
              <Scissors className="w-4 h-4" strokeWidth={1.5} />
            </span>
            <span className="font-display text-xl tracking-[0.2em] uppercase">
              Navalha<span className="text-neutral-500">.Co</span>
            </span>
          </div>
          <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
            Barbearia & estúdio no coração de São Paulo. Precisão em cada fio,
            desde 2015.
          </p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-400 mb-5">
            Navegação
          </p>
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-neutral-300 text-sm transition-colors duration-300 ease-out hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-400 mb-5">
            Contato
          </p>
          <ul className="space-y-3 text-sm text-neutral-300">
            <li className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-neutral-500" strokeWidth={1.5} />
              {CONTACT.address} — SP
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-neutral-500" strokeWidth={1.5} />
              <a href={CONTACT.phoneHref} className="hover:text-white">
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors duration-300 ease-out hover:text-white"
              >
                <Instagram className="w-4 h-4 text-neutral-500" strokeWidth={1.5} />
                {CONTACT.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500">
            © {year} Navalha.Co — Todos os direitos reservados
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500">
            SP_0087 // Feito com precisão
          </p>
        </div>
      </div>
    </footer>
  );
}
