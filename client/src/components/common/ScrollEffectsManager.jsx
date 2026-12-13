import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const CARD_SELECTOR = [
  'main article',
  'main figure',
  'main [data-reveal-item]',
].join(', ');

/**
 * Lightweight IntersectionObserver controller that triggers smooth section reveals
 * and staggered card entrances below the fold without hiding SSR or initial above-fold content.
 */
export default function ScrollEffectsManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    )?.matches;

    const sections = Array.from(document.querySelectorAll('main > section'));
    const cards = Array.from(document.querySelectorAll(CARD_SELECTOR));
    const images = Array.from(document.querySelectorAll('main .cine-frame, main .cine-portrait'));

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      sections.forEach((el) => el.setAttribute('data-reveal', 'visible'));
      cards.forEach((el) => el.setAttribute('data-reveal-card', 'visible'));
      images.forEach((el) => el.setAttribute('data-reveal-img', 'visible'));
      return undefined;
    }

    const viewportLimit = window.innerHeight * 0.94;
    const targets = [];

    sections.forEach((section, idx) => {
      if (idx === 0) {
        section.setAttribute('data-reveal', 'visible');
        return;
      }
      const rect = section.getBoundingClientRect();
      if (rect.top <= viewportLimit) {
        section.setAttribute('data-reveal', 'visible');
      } else {
        section.setAttribute('data-reveal', 'pending');
        targets.push(section);
      }
    });

    cards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      if (rect.top <= viewportLimit) {
        card.setAttribute('data-reveal-card', 'visible');
      } else {
        card.style.setProperty('--stagger-idx', String(idx % 6));
        card.setAttribute('data-reveal-card', 'pending');
        targets.push(card);
      }
    });

    images.forEach((imgEl, idx) => {
      const rect = imgEl.getBoundingClientRect();
      if (rect.top <= viewportLimit) {
        imgEl.setAttribute('data-reveal-img', 'visible');
      } else {
        imgEl.style.setProperty('--img-stagger-idx', String(idx % 6));
        imgEl.setAttribute('data-reveal-img', 'pending');
        targets.push(imgEl);
      }
    });

    if (!targets.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          if (el.hasAttribute('data-reveal')) {
            el.setAttribute('data-reveal', 'visible');
          }
          if (el.hasAttribute('data-reveal-card')) {
            el.setAttribute('data-reveal-card', 'visible');
          }
          if (el.hasAttribute('data-reveal-img')) {
            el.setAttribute('data-reveal-img', 'visible');
          }
          observer.unobserve(el);
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    const revealVisibleOnScroll = () => {
      const thresholdY = window.innerHeight * 0.98;
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= thresholdY) {
          if (el.getAttribute('data-reveal') === 'pending') {
            el.setAttribute('data-reveal', 'visible');
            observer.unobserve(el);
          }
          if (el.getAttribute('data-reveal-card') === 'pending') {
            el.setAttribute('data-reveal-card', 'visible');
            observer.unobserve(el);
          }
          if (el.getAttribute('data-reveal-img') === 'pending') {
            el.setAttribute('data-reveal-img', 'visible');
            observer.unobserve(el);
          }
        }
      });
    };

    window.addEventListener('scroll', revealVisibleOnScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisibleOnScroll);
    };
  }, [pathname]);

  return null;
}
