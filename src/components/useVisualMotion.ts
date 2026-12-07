import { useEffect } from 'react';

/** One shared frame for visible parallax and pointer interactions; no animation runtime. */
export function useVisualMotion(language: string) {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    let dispose = () => {};
    const setup = () => {
      dispose();
      if (reduced.matches) return;
      const reveal = [...document.querySelectorAll<HTMLElement>('.section-heading,.intro-grid,.profile-story-grid,.lead-grid,.home-owner-inner,.contact-band,.service-card,.expertise-card,.project-card,.portfolio-card,.client-feature,.logo-tile')]
        // Carousel duplicates must stay visible as they enter the viewport; hiding
        // them until a vertical reveal observer fires can create a blank loop.
        .filter(element => !element.closest('.client-carousel-set[aria-hidden="true"]'));
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); observer.unobserve(entry.target); }
      }), { threshold: .08 });
      reveal.forEach((element, index) => {
        // Offscreen elements only: the first frame is always readable.
        if (element.getBoundingClientRect().top > innerHeight) {
          element.classList.add('motion-reveal');
          element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 2) * 55}ms`);
          observer.observe(element);
        }
      });
      const photos = [...document.querySelectorAll<HTMLElement>('.hero-visual,.profile-hero-image,.story-image-wrap,.leader-photo')];
      const visible = new Set<HTMLElement>();
      const visibility = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target as HTMLElement); else visible.delete(entry.target as HTMLElement);
      }));
      photos.forEach(photo => visibility.observe(photo));
      let frame = 0;
      let target: HTMLElement | null = null;
      let pointerX = 0, pointerY = 0;
      const draw = () => {
        frame = 0;
        if (fine.matches) for (const photo of visible) {
          const rect = photo.getBoundingClientRect();
          photo.style.setProperty('--parallax', `${Math.max(-22, Math.min(22, -rect.top * .045))}px`);
        }
        if (target) {
          const rect = target.getBoundingClientRect();
          target.style.setProperty('--magnet-x', `${Math.max(-5, Math.min(5, (pointerX - rect.left - rect.width / 2) * .07))}px`);
          target.style.setProperty('--magnet-y', `${Math.max(-3, Math.min(3, (pointerY - rect.top - rect.height / 2) * .08))}px`);
        }
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
      const reset = () => { target?.style.removeProperty('--magnet-x'); target?.style.removeProperty('--magnet-y'); target = null; };
      const pointer = (event: PointerEvent) => {
        if (!fine.matches || event.pointerType === 'touch') return;
        const button = (event.target as Element).closest<HTMLElement>('.btn,.quote-cta');
        if (target !== button) reset();
        target = button; pointerX = event.clientX; pointerY = event.clientY;
        schedule();
      };
      window.addEventListener('scroll', schedule, { passive: true });
      document.addEventListener('pointermove', pointer, { passive: true });
      document.addEventListener('pointerleave', reset);
      schedule();
      dispose = () => {
        observer.disconnect(); visibility.disconnect(); cancelAnimationFrame(frame); reset();
        window.removeEventListener('scroll', schedule); document.removeEventListener('pointermove', pointer); document.removeEventListener('pointerleave', reset);
        photos.forEach(photo => photo.style.removeProperty('--parallax'));
        reveal.forEach(element => { element.classList.remove('motion-reveal','is-revealed'); element.style.removeProperty('--reveal-delay'); });
      };
    };
    setup(); reduced.addEventListener('change', setup);
    return () => { dispose(); reduced.removeEventListener('change', setup); };
  }, [language]);
}
