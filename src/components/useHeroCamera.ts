import { useEffect } from 'react';
import siteMedia from '../site-breakpoints.json';

export function useHeroCamera() {
  useEffect(() => {
    const host = document.querySelector<HTMLElement>('.hero-visual,.profile-hero-image');
    const hero = host?.closest<HTMLElement>('section');
    const photo = host?.querySelector('img');
    if (!hero || !host || !photo) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = matchMedia(siteMedia.mobile);
    let camera: ReturnType<typeof import('./heroCamera').createHeroCamera> | undefined;
    let visible = false, pending = false, closed = false, unavailable = false;
    let x = 0, y = 0, frame = 0;
    const sync = () => {
      frame = 0;
      if (!visible || media.matches || mobile.matches) return;
      const box = hero.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -box.top / box.height));
      hero.style.setProperty('--hero-copy-y', `${p * -24}px`);
      hero.style.setProperty('--hero-feature-y', `${p * 26}px`);
      camera?.update(x, y, p);
    };
    const schedule = () => { if (!frame && visible && !media.matches && !mobile.matches) frame = requestAnimationFrame(sync); };
    const discard = () => {
      cancelAnimationFrame(frame); frame = 0;
      camera?.dispose(); camera = undefined;
      hero.style.removeProperty('--hero-copy-y'); hero.style.removeProperty('--hero-feature-y');
    };
    const start = () => {
      if (!visible || media.matches || mobile.matches) { discard(); return; }
      if (pending || camera || unavailable || !photo.complete || !photo.naturalWidth) return;
      pending = true;
      Promise.all([photo.decode(), import('./heroCamera')]).then(([, { createHeroCamera }]) => {
        if (!closed && visible && !media.matches && !mobile.matches) {
          camera = createHeroCamera(host, photo, contextLost);
          schedule();
        }
      }).catch(contextLost).finally(() => { pending = false; });
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); schedule(); }, { threshold: .04 });
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = hero.getBoundingClientRect();
      x = (event.clientX - rect.left) / rect.width - .5;
      y = .5 - (event.clientY - rect.top) / rect.height;
      schedule();
    };
    const reset = () => { x = 0; y = 0; schedule(); };
    const contextLost = () => { unavailable = true; discard(); };
    observer.observe(hero);
    photo.addEventListener('load', start);
    media.addEventListener('change', start);
    mobile.addEventListener('change', start);
    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerleave', reset);
    host.addEventListener('webglcontextlost', contextLost, true);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      closed = true; observer.disconnect(); cancelAnimationFrame(frame); discard();
      photo.removeEventListener('load', start);
      media.removeEventListener('change', start);
      mobile.removeEventListener('change', start);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      host.removeEventListener('webglcontextlost', contextLost, true);
      window.removeEventListener('scroll', schedule);
    };
  }, []);
}
