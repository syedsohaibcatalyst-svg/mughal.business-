// Glass UI's material/edge-lens system with size-aware convex displacement maps.
// Source: crenspire/glass-ui e74f533689525b60f28aab1c370ee44416dc508f (MIT).
import { createElement, forwardRef, useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, HTMLAttributes, AnchorHTMLAttributes } from 'react';
import { liquidProps } from './material';
import { LiquidFilters } from './liquid-filters';

const mapCache = new Map<string, string>();
// Same rounded-rectangle signed-distance and curved-bezel falloff used in the
// upstream WebGL shader. R/G encode surface normals; the interior is neutral.
function convexMap(width: number, height: number, radius: number) {
  const ratio = Math.min(1, 960 / width, 640 / height);
  const w = Math.max(4, Math.round(width * ratio));
  const h = Math.max(4, Math.round(height * ratio));
  const r = Math.min(radius * ratio, w / 2, h / 2);
  const key = `${w}:${h}:${Math.round(r)}`;
  const cached = mapCache.get(key);
  if (cached) return cached;
  const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  const image = ctx.createImageData(w, h);
  const bezel = Math.max(3, Math.min(20 * ratio, h * .24));
  const distance = (x: number, y: number) => {
    const qx = Math.abs(x - w / 2) - w / 2 + r;
    const qy = Math.abs(y - h / 2) - h / 2 + r;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
  };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const d = distance(x + .5, y + .5);
    const gx = distance(x + 1, y + .5) - distance(x, y + .5);
    const gy = distance(x + .5, y + 1) - distance(x + .5, y);
    const norm = Math.hypot(gx, gy) || 1;
    const bend = Math.pow(1 - Math.min(Math.max(-d, 0) / bezel, 1), 2.2);
    const i = (y * w + x) * 4;
    image.data[i] = Math.round(128 - gx / norm * bend * 112);
    image.data[i + 1] = Math.round(128 - gy / norm * bend * 112);
    image.data[i + 2] = 128; image.data[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  const url = canvas.toDataURL();
  if (mapCache.size > 48) mapCache.delete(mapCache.keys().next().value!);
  mapCache.set(key, url);
  return url;
}

export function LiquidGlassProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    // SVG backdrop displacement is currently Chromium-specific, as upstream notes.
    const supported = /Chrome\//.test(navigator.userAgent) && CSS.supports('backdrop-filter', 'url(#lg-lens)');
    root.dataset.liquidRenderer = supported ? 'svg-refraction' : 'css-fallback';
    return () => { delete root.dataset.liquidRenderer; };
  }, []);
  return <><LiquidFilters />{children}</>;
}

export function GlassLayer({ control = false }: { control?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const id = `convex-${useId().replace(/:/g, '')}`;
  const [map, setMap] = useState('');
  const [svgBackdrop, setSvgBackdrop] = useState(false);
  const [direct, setDirect] = useState(true);
  const [reduceTransparency, setReduceTransparency] = useState(false);
  const [frost, setFrost] = useState(0);
  const [displacement, setDisplacement] = useState(control ? 8 : 14);
  useEffect(() => {
    const layer = ref.current;
    const surface = layer?.parentElement;
    if (!layer || !surface) return;
    // A filtered navbar would become a backdrop root and prevent its dropdowns
    // from sampling the page outside the navbar's own rectangle.
    setDirect(!surface.matches('.navbar,.project-card,.portfolio-card,.nav-panel'));
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const transparency = window.matchMedia('(prefers-reduced-transparency: reduce)');
    const updateTransparency = () => setReduceTransparency(transparency.matches);
    updateTransparency(); transparency.addEventListener('change', updateTransparency);
    setSvgBackdrop(/Chrome\//.test(navigator.userAgent) && CSS.supports('backdrop-filter', 'url(#lg-lens)'));
    let raf = 0;
    const resize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = surface.getBoundingClientRect();
        const computed = getComputedStyle(surface);
        const token = surface.matches('.navbar') ? '--liquid-refraction-bar'
          : surface.matches('.project-card,.portfolio-card') ? '--liquid-refraction-photo'
          : control ? '--liquid-refraction-control' : '--liquid-refraction-surface';
        setDisplacement(parseFloat(computed.getPropertyValue(token)) || (control ? 8 : 14));
        setFrost(surface.matches('.navbar') ? (surface.classList.contains('is-compact') ? 7 : 2)
          : surface.matches('.nav-panel') ? 12 : surface.matches('.liquid-select-popup') ? 5 : 0);
        if (rect.width && rect.height && !transparency.matches && /Chrome\//.test(navigator.userAgent))
          setMap(convexMap(rect.width, rect.height, parseFloat(computed.borderRadius) || 16));
      });
    };
    const pointer = (event: PointerEvent) => {
      if (motion.matches || event.pointerType === 'touch') return;
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty('--liquid-x', `${(event.clientX - rect.left) / rect.width * 100}%`);
      surface.style.setProperty('--liquid-y', `${(event.clientY - rect.top) / rect.height * 100}%`);
      surface.style.setProperty('--liquid-angle', `${115 + (event.clientX - rect.left) / rect.width * 55}deg`);
    };
    const leave = () => {
      surface.style.removeProperty('--liquid-x'); surface.style.removeProperty('--liquid-y');
      surface.style.removeProperty('--liquid-angle');
    };
    const observer = new ResizeObserver(resize); observer.observe(surface);
    surface.addEventListener('pointermove', pointer, { passive: true });
    surface.addEventListener('pointerleave', leave);
    resize();
    return () => {
      observer.disconnect(); cancelAnimationFrame(raf);
      transparency.removeEventListener('change', updateTransparency);
      surface.removeEventListener('pointermove', pointer); surface.removeEventListener('pointerleave', leave);
    };
  }, []);
  useEffect(() => {
    const surface = ref.current?.parentElement;
    if (!surface || !direct) return;
    if (reduceTransparency) {
      surface.style.backdropFilter = 'none';
      return () => { surface.style.removeProperty('backdrop-filter'); };
    }
    if (!svgBackdrop) return;
    surface.dataset.liquidDirect = 'true';
    surface.style.backdropFilter = `${map ? `url(#${id})` : 'url(#lg-lens)'}${frost ? ` blur(${frost}px)` : ''}`;
    return () => { delete surface.dataset.liquidDirect; surface.style.removeProperty('backdrop-filter'); };
  }, [map, svgBackdrop, direct, id, frost, reduceTransparency]);
  const style = { '--liquid-filter': map ? `url(#${id})` : 'url(#lg-lens)' } as CSSProperties;
  return <span ref={ref} className={`liquid-layer ${control ? 'liquid-control-layer' : ''}`} style={style} aria-hidden="true">
    {map && <svg className="liquid-definitions" width="0" height="0" focusable="false">
      <defs><filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage href={map} width="100%" height="100%" preserveAspectRatio="none" result="normal" />
        <feDisplacementMap in="SourceGraphic" in2="normal" scale={displacement} xChannelSelector="R" yChannelSelector="G" />
      </filter></defs>
    </svg>}
    {/* Keep the standard property inline: CSS optimizers alias it to the WebKit
        property, which Chromium does not accept with SVG url() filters. */}
    <span className="liquid-refraction" style={reduceTransparency ? { backdropFilter: 'none' } : svgBackdrop && !direct ? { backdropFilter: `${map ? `url(#${id})` : 'url(#lg-lens)'}${frost ? ` blur(${frost}px)` : ''}` } : undefined} />
    <span className="liquid-reflection" />
    {/* Keep the standard composite inline: CSS prefix optimization otherwise
        resets exclude to add and paints the edge highlight over the full face. */}
    <span className="liquid-rim" style={{ maskComposite: 'exclude' }} />
  </span>;
}

type SurfaceProps = HTMLAttributes<HTMLElement> & { as?: 'div' | 'article'; gradient?: boolean; animated?: boolean };
export const LiquidCard = forwardRef<HTMLElement, SurfaceProps>(({ as = 'div', className = '', children, gradient, animated, ...props }, ref) => {
  const material = liquidProps({ role: 'surface', material: 'clear', webgl: false }, { className: `liquid-surface ${gradient ? 'liquid-gold' : ''} ${animated ? 'liquid-interactive' : ''} ${className}` });
  return createElement(as, { ...props, ...material, ref }, <GlassLayer />, children);
});
LiquidCard.displayName = 'LiquidCard';

export function LiquidLink({ children, className = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} {...liquidProps({ role: 'control', material: 'clear', webgl: false }, { className: `liquid-surface liquid-interactive ${className}` })}>
    <GlassLayer control />{children}
  </a>;
}

export function LiquidSelect({ value, onChange, label, compact = false }: { value: 'en' | 'ur' | 'tr'; onChange: (value: 'en' | 'ur' | 'tr') => void; label: string; compact?: boolean }) {
  const names = { en: 'ENGLISH', ur: 'اردو', tr: 'TÜRKÇE' };
  const next = { en: 'ur', ur: 'tr', tr: 'en' } as const;
  const nextNames = { en: 'Urdu', ur: 'Turkish', tr: 'English' };
  return <div className={`liquid-select${compact ? ' is-compact-selector' : ''}`}>
    <button type="button" aria-label={`${label}. ${names[value]}. Next: ${nextNames[value]}`}
      title={`Next language: ${nextNames[value]}`} className="language liquid-surface"
      onClick={() => onChange(next[value])}>
      <GlassLayer control /><span lang={value}>{names[value]}</span>
    </button>
  </div>;
}
