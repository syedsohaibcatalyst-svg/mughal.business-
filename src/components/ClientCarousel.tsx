import { Children, cloneElement, isValidElement, useEffect, useRef } from 'react';
import type { PointerEvent, ReactNode } from 'react';

export function ClientCarousel({ children, language }: { children: ReactNode[]; language: 'en' | 'ur' | 'tr' }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const firstSet = useRef<HTMLDivElement>(null);
  const cloneSet = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const distance = useRef(0);
  const hovering = useRef(false);
  const focused = useRef(false);
  const dragging = useRef<{ pointer: number; x: number; start: number } | null>(null);
  const tween = useRef<{ from: number; to: number; start: number } | null>(null);
  const label = ({ en: 'Client logo carousel', ur: 'کلائنٹس کا تصویری سلسلہ', tr: 'Müşteri ve proje görsel şeridi' } as const)[language as 'en'|'ur'|'tr'];

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const modulo = (value: number, loop: number) => loop > 0 ? ((value % loop) + loop) % loop : 0;
    const measure = () => {
      const width = viewport.current?.clientWidth || 0;
      const set = firstSet.current;
      const carousel = set?.closest('.client-carousel');
      const styles = set ? getComputedStyle(set) : null;
      const visible = Number.parseInt(carousel ? getComputedStyle(carousel).getPropertyValue('--client-visible') : '', 10) || 5;
      const gap = Number.parseFloat(styles?.columnGap || '') || 12;
      const cardWidth = Math.max(0, (width - gap * (visible - 1)) / visible);
      const runWidth = set ? set.children.length * (cardWidth + gap) : 0;
      distance.current = runWidth;
      [firstSet.current, cloneSet.current].forEach(item => {
        if (item) {
          item.style.width = `${runWidth}px`;
          item.style.setProperty('--client-card-width', `${cardWidth}px`);
        }
      });
    };
    measure();
    const resize = new ResizeObserver(measure);
    if (viewport.current) resize.observe(viewport.current);
    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const delta = Math.min(now - last, 40);
      last = now;
      const loop = distance.current;
      if (tween.current) {
        const t = Math.min(1, (now - tween.current.start) / 280);
        const eased = 1 - Math.pow(1 - t, 3);
        position.current = tween.current.from + (tween.current.to - tween.current.from) * eased;
        if (t === 1) tween.current = null;
      } else if (!hovering.current && !focused.current && !dragging.current && !motion.matches && loop > 0) {
        position.current += delta * .032;
      }
      if (track.current) track.current.style.transform = `translate3d(${-modulo(position.current, loop)}px,0,0)`;
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); };
  }, [children.length]);

  const nudge = (direction: -1 | 1) => {
    const cards = firstSet.current?.querySelectorAll<HTMLElement>('.client-feature');
    if (!cards?.length || !distance.current) return;
    const gap = Number.parseFloat(getComputedStyle(firstSet.current!).columnGap) || 12;
    const step = cards[0].getBoundingClientRect().width + gap;
    const target = position.current + step * direction;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      position.current = target;
      if (track.current) track.current.style.transform = `translate3d(${-(((target % distance.current) + distance.current) % distance.current)}px,0,0)`;
    } else tween.current = { from: position.current, to: target, start: performance.now() };
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragging.current = { pointer: event.pointerId, x: event.clientX, start: position.current };
    event.currentTarget.setPointerCapture(event.pointerId);
    tween.current = null;
  };
  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragging.current;
    if (!drag || drag.pointer !== event.pointerId || !distance.current) return;
    position.current = drag.start - (event.clientX - drag.x);
    const offset = ((position.current % distance.current) + distance.current) % distance.current;
    if (track.current) track.current.style.transform = `translate3d(${-offset}px,0,0)`;
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging.current?.pointer === event.pointerId) dragging.current = null;
  };
  const clones = Children.toArray(children).map((child, index) =>
    isValidElement(child) ? cloneElement(child, { key: `client-carousel-clone-${index}` }) : child,
  );

  return <div className="client-carousel" role="region" aria-roledescription="carousel" aria-label={label}
    onMouseEnter={() => { hovering.current = true; }} onMouseLeave={() => { hovering.current = false; }}
    onFocusCapture={() => { focused.current = true; }}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) focused.current = false; }}>
    <div className="client-carousel-row">
      <button type="button" className="client-carousel-arrow" aria-label={language === 'ur' ? 'پچھلے کلائنٹس' : language === 'tr' ? 'Önceki projeler' : 'Previous clients'} onClick={() => nudge(-1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={language === 'ur' ? 'm9 5 7 7-7 7' : 'm15 5-7 7 7 7'} /></svg>
      </button>
      <div className="client-carousel-viewport" ref={viewport} tabIndex={0}
        onKeyDown={event => { if (event.key === 'ArrowLeft') { event.preventDefault(); nudge(language === 'ur' ? 1 : -1); } if (event.key === 'ArrowRight') { event.preventDefault(); nudge(language === 'ur' ? -1 : 1); } }}
        onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
        <div className="client-carousel-track" ref={track}>
          <div className="client-carousel-set" ref={firstSet}>{children}</div>
          <div className="client-carousel-set" ref={cloneSet} aria-hidden="true" inert>{clones}</div>
        </div>
      </div>
      <button type="button" className="client-carousel-arrow" aria-label={language === 'ur' ? 'اگلے کلائنٹس' : language === 'tr' ? 'Sonraki projeler' : 'Next clients'} onClick={() => nudge(1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={language === 'ur' ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'} /></svg>
      </button>
    </div>
  </div>;
}
