import { Children, cloneElement, isValidElement, useEffect, useId, useRef, useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';

const motionQuery = '(prefers-reduced-motion: reduce)';
const modulo = (value: number, loop: number) => loop > 0 ? ((value % loop) + loop) % loop : 0;

function trackOffset(position: number, distance: number, rtl: boolean) {
  return `translate3d(${(rtl ? 1 : -1) * modulo(position, distance)}px,0,0)`;
}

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
  const [reduced, setReduced] = useState(() => matchMedia(motionQuery).matches);
  const [playback, setPlayback] = useState<boolean | null>(null);
  const playing = playback ?? !reduced;
  const playingRef = useRef(playing);
  const hintId = useId();
  const rtl = language === 'ur';
  const labels = {
    en: { name: 'Client logo carousel', pause: 'Pause', play: 'Play', prev: 'Previous clients', next: 'Next clients', hint: 'Swipe or use the arrows to browse client logos.' },
    ur: { name: 'کلائنٹس کا تصویری سلسلہ', pause: 'روکیں', play: 'چلائیں', prev: 'پچھلے کلائنٹس', next: 'اگلے کلائنٹس', hint: 'لوگو دیکھنے کے لیے سوائپ کریں یا تیر کے بٹن استعمال کریں۔' },
    tr: { name: 'Müşteri logosu karuseli', pause: 'Duraklat', play: 'Oynat', prev: 'Önceki müşteriler', next: 'Sonraki müşteriler', hint: 'Müşteri logolarına göz atmak için kaydırın veya okları kullanın.' },
  }[language];

  useEffect(() => { playingRef.current = playing; }, [playing]);

  useEffect(() => {
    const motion = matchMedia(motionQuery);
    const update = () => {
      setReduced(motion.matches);
      setPlayback(null);
    };
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const measure = () => {
      const width = viewport.current?.clientWidth || 0;
      const set = firstSet.current;
      const carousel = set?.closest('.client-carousel');
      const styles = set ? getComputedStyle(set) : null;
      const visible = Number.parseFloat(carousel ? getComputedStyle(carousel).getPropertyValue('--client-visible') : '') || 5;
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
      } else if (playingRef.current && !hovering.current && !focused.current && !dragging.current && loop > 0) {
        position.current += delta * .032;
      }
      if (track.current) track.current.style.transform = trackOffset(position.current, loop, rtl);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); };
  }, [children.length, rtl]);

  const nudge = (direction: -1 | 1) => {
    const set = firstSet.current;
    const card = set?.firstElementChild;
    if (!set || !card || !distance.current) return;
    const gap = Number.parseFloat(getComputedStyle(set).columnGap) || 12;
    const step = card.getBoundingClientRect().width + gap;
    const target = position.current + step * direction;
    if (reduced) {
      position.current = target;
      tween.current = null;
      if (track.current) track.current.style.transform = trackOffset(target, distance.current, rtl);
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
    position.current = drag.start + (event.clientX - drag.x) * (rtl ? 1 : -1);
    if (track.current) track.current.style.transform = trackOffset(position.current, distance.current, rtl);
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging.current?.pointer === event.pointerId) dragging.current = null;
  };
  const clones = Children.toArray(children).map((child, index) =>
    isValidElement(child) ? cloneElement(child, { key: `client-carousel-clone-${index}` }) : child,
  );

  const PlaybackIcon = playing ? Pause : Play;
  return <div className="client-carousel" role="region" aria-roledescription="carousel" aria-label={labels.name}>
    <div className="client-carousel-controls">
      <span id={hintId} className="client-carousel-hint">{labels.hint}</span>
      <button type="button" className="client-carousel-playback" onClick={() => setPlayback(!playing)}>
        <PlaybackIcon size={16} aria-hidden="true" />{playing ? labels.pause : labels.play}
      </button>
    </div>
    <div className="client-carousel-row"
      onPointerEnter={event => { if (event.pointerType === 'mouse') hovering.current = true; }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') hovering.current = false; }}
      onFocusCapture={() => { focused.current = true; }}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) focused.current = false; }}>
      <button type="button" className="client-carousel-arrow" aria-label={labels.prev} onClick={() => nudge(-1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={language === 'ur' ? 'm9 5 7 7-7 7' : 'm15 5-7 7 7 7'} /></svg>
      </button>
      <div className="client-carousel-viewport" ref={viewport} tabIndex={0} aria-describedby={hintId}
        onKeyDown={event => { if (event.key === 'ArrowLeft') { event.preventDefault(); nudge(language === 'ur' ? 1 : -1); } if (event.key === 'ArrowRight') { event.preventDefault(); nudge(language === 'ur' ? -1 : 1); } }}
        onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
        <div className="client-carousel-track" ref={track}>
          <div className="client-carousel-set" ref={firstSet}>{children}</div>
          <div className="client-carousel-set" ref={cloneSet} aria-hidden="true" inert>{clones}</div>
        </div>
      </div>
      <button type="button" className="client-carousel-arrow" aria-label={labels.next} onClick={() => nudge(1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={language === 'ur' ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'} /></svg>
      </button>
    </div>
  </div>;
}
