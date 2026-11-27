import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Location from '@/components/Location';
import Footer from '@/components/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';

function App() {
  useScrollReveal();
  const [loading, setLoading] = useState(true);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    let active = true;
    let loadHandler: (() => void) | undefined;
    let finishTimer: number | undefined;
    let hideTimer: number | undefined;
    const startedAt = Date.now();
    const pageLoaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            loadHandler = resolve;
            window.addEventListener('load', loadHandler, { once: true });
          });
    const fontsLoaded = document.fonts?.ready ?? Promise.resolve();

    Promise.all([pageLoaded, fontsLoaded]).then(() => {
      const remainingTime = Math.max(0, 900 - (Date.now() - startedAt));
      finishTimer = window.setTimeout(() => {
        if (!active) return;

        setLoading(false);
        hideTimer = window.setTimeout(() => setShowLoader(false), 500);
      }, remainingTime);
    });

    return () => {
      active = false;
      if (loadHandler) window.removeEventListener('load', loadHandler);
      if (finishTimer) window.clearTimeout(finishTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('loading', loading);
    return () => document.body.classList.remove('loading');
  }, [loading]);

  return (
    <div className="min-h-screen bg-black text-white">
      {showLoader && (
        <div
          className={`site-loader ${loading ? '' : 'site-loader--hidden'}`}
          role="status"
          aria-label="Carregando o site"
        >
          <div className="site-loader__content">
            <span className="site-loader__eyebrow">
              <span className="site-loader__indicator" />
              Navalha.co — SP 0087
            </span>
            <p className="site-loader__wordmark">NAVALHA<span>.</span></p>
            <div className="site-loader__track" aria-hidden="true">
              <span />
            </div>
            <span className="site-loader__caption">Preparando seu corte</span>
          </div>
          <span className="site-loader__coordinates" aria-hidden="true">CORTE • ESTILO • PRECISÃO</span>
        </div>
      )}
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

export default App;
