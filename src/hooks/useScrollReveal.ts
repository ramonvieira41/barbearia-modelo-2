import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const unrevealedElements = document.querySelectorAll('.reveal:not(.revealed)');

    if (!('IntersectionObserver' in window)) {
      unrevealedElements.forEach((element) => element.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    unrevealedElements.forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}
