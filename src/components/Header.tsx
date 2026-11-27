import { useEffect, useState } from 'react';
import { Scissors, Menu, X } from 'lucide-react';
import { CONTACT, NAV_LINKS } from '@/data/site';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color] duration-500 ease-out ${
        scrolled
          ? 'bg-black/85 backdrop-blur-md border-b border-neutral-800'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 group">
          <span className="grid place-items-center w-10 h-10 border border-neutral-600 group-hover:border-white transition-colors duration-300 ease-out">
            <Scissors className="w-5 h-5 animate-swing" strokeWidth={1.5} />
          </span>
          <span className="font-display text-2xl tracking-[0.2em] uppercase">
            Navalha<span className="text-neutral-500">.Co</span>
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-mono text-xs uppercase tracking-[0.25em] text-neutral-400 hover:text-white transition-colors duration-300 ease-out after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-white after:transition-[width] after:duration-300 after:ease-out hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white px-6 py-2.5 font-mono text-xs uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-colors duration-300 ease-out"
          >
            Agendar
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden p-2 text-white hover:text-neutral-300 transition-colors duration-300"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Navegação móvel"
        aria-hidden={!open}
        className={`md:hidden bg-black/95 backdrop-blur-md border-b border-neutral-800 transition-all duration-300 ease-out overflow-hidden ${
          open ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0 border-b-0'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="font-mono text-sm uppercase tracking-[0.25em] text-neutral-300 hover:text-white transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
