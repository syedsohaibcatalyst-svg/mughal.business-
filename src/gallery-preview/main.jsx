import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { gsap } from 'gsap';
import { PROJECTS } from './projects';
import { ENTRY, UI_ANIM } from './vendor/config';
import urdu from '../content/urdu.json';
import turkish from '../content/turkish.json';
import carouselLicense from './vendor/LICENSE.yousuf.txt?url&no-inline';
import latticeLicense from './vendor/LICENSE.lattice-drift.txt?url&no-inline';
import './gallery.css';

const interfaceText = {
  en: ['Previous project', 'Next project', 'Focus photo', 'Close photo', 'Scroll or drag to explore', 'Swipe to explore'],
  ur: ['پچھلا منصوبہ', 'اگلا منصوبہ', 'تصویر بڑی کریں', 'تصویر بند کریں', 'دیکھنے کے لیے اسکرول کریں', 'دیکھنے کے لیے سوائپ کریں'],
  tr: ['Önceki proje', 'Sonraki proje', 'Fotoğrafı büyüt', 'Fotoğrafı kapat', 'Keşfetmek için kaydırın veya sürükleyin', 'Keşfetmek için kaydırın'],
};
const number = value => String(value).padStart(2, '0');
const titles = { en: 'Our Work Across Projects', ur: 'مختلف منصوبوں میں ہمارا کام', tr: 'Projelerimiz' };
const initialLanguage = () => {
  try {
    const value = localStorage.getItem('al-mughal-language');
    return value === 'ur' || value === 'tr' ? value : 'en';
  } catch {
    return 'en';
  }
};

export function Gallery({ embedded = false, siteLanguage } = {}) {
  const mount = useRef(null);
  const cursor = useRef(null);
  const engine = useRef(null);
  const ui = useRef(null);
  const heading = useRef(null);
  const details = useRef(null);
  const closeButton = useRef(null);
  const focusButton = useRef(null);
  const revealPlayed = useRef(false);
  const [previewLanguage, setLanguage] = useState(initialLanguage);
  const language = siteLanguage || previewLanguage;
  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState(false);
  const [ready, setReady] = useState(false);
  const [entryDone, setEntryDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const staticGallery = reduced || failed;
  const photo = PROJECTS[active];
  const dictionary = language === 'ur' ? urdu : language === 'tr' ? turkish : {};
  const t = text => dictionary[text] || text;
  const [prev, next, focus, close, hint, touchHint] = interfaceText[language];

  useEffect(() => {
    if (embedded) return;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
  }, [language, embedded]);

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduced(media.matches);
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);

  useEffect(() => {
    if (staticGallery) {
      setReady(false);
      setFocused(false);
      return;
    }
    let cancelled = false;
    const container = mount.current;
    let visibility;
    const fail = () => { if (!cancelled) setFailed(true); };
    const contextLost = event => { event.preventDefault(); fail(); };
    container.addEventListener('webglcontextlost', contextLost, true);
    import('./vendor/engine').then(({ createCarousel }) => {
      if (cancelled) return;
      engine.current = createCarousel(container, {
        embedded,
        cursorElement: cursor.current,
        onActiveChange: setActive,
        onFocusChange: setFocused,
        onEntryDone: setEntryDone,
        onFirstFrame: () => setReady(true),
        onError: fail,
      });
      if (embedded) {
        visibility = new IntersectionObserver(([entry]) => {
          engine.current?.setVisible(entry.isIntersecting);
        }, { threshold: .25 });
        visibility.observe(container);
      }
    }).catch(fail);
    return () => {
      cancelled = true;
      visibility?.disconnect();
      container.removeEventListener('webglcontextlost', contextLost, true);
      engine.current?.destroy();
      engine.current = null;
    };
  }, [staticGallery, embedded]);

  useEffect(() => {
    if (staticGallery) return;
    const ctx = gsap.context(() => {
      if (entryDone && !focused && !revealPlayed.current && ENTRY.enabled) {
        revealPlayed.current = true;
        gsap.fromTo(details.current, { opacity: .36 }, { opacity: 1, duration: UI_ANIM.revealDuration, ease: UI_ANIM.revealEase });
      }
      gsap.to(heading.current, { y: focused ? -8 : 0, duration: UI_ANIM.duration, ease: UI_ANIM.ease });
    }, ui.current);
    return () => ctx.revert();
  }, [entryDone, focused, staticGallery]);

  useEffect(() => {
    if (focused) closeButton.current?.focus({ preventScroll: true });
  }, [focused]);

  function step(direction) {
    if (staticGallery) setActive(index => (index + direction + PROJECTS.length) % PROJECTS.length);
    else engine.current?.step(direction);
  }

  function closePhoto() {
    engine.current?.closeFocus();
    requestAnimationFrame(() => focusButton.current?.focus({ preventScroll: true }));
  }

  function handleKey(event) {
    if (event.target.closest('select')) return;
    if (event.key === 'Escape' && focused) closePhoto();
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const right = event.key === 'ArrowRight';
      step(right === (language !== 'ur') ? 1 : -1);
    }
  }

  const Tag = embedded ? "div" : "main";
  return <Tag className={embedded ? "gallery gallery-embedded" : "gallery"} data-renderer={staticGallery ? 'photo' : ready ? 'webgl' : 'loading'}
    data-focus={focused} onKeyDown={handleKey} tabIndex={0} aria-label={t('Project Portfolio')} ref={ui}>
    {(!ready || staticGallery) && <div className="gallery-fallback" aria-hidden={!staticGallery}>
      <img src={photo.src} alt={staticGallery ? t(photo.alt) : ''} />
    </div>}
    <div className="canvas-mount" ref={mount} aria-hidden="true" />
    {!embedded && <header className="gallery-nav">
      <a className="gallery-brand" href="/"><img src="/images/company-mark-navbar.png" alt="" />
        <span>AL MUGHAL<br /><b>ASSOCIATES</b></span></a>
      <select aria-label={t('Choose language')} value={language} onChange={event => setLanguage(event.target.value)}>
        <option value="en">English</option><option value="ur">اردو</option><option value="tr">Türkçe</option>
      </select>
    </header>}
    <div className="gallery-heading" ref={heading}>
      {!embedded && <h1>{titles[language]}</h1>}
    </div>
    <div className="gallery-bar">
      <div className="gallery-project-info" ref={details} aria-live="polite" aria-atomic="true">
        <p>{t(photo.category)}</p>
        <h2>{t(photo.brand)}</h2>
        {photo.desc && <span>{t(photo.desc)}</span>}
      </div>
      <span className="gallery-hint" aria-hidden="true"><span>{hint}</span><span>{touchHint}</span><ArrowDownRight size={14} /></span>
      <div className="gallery-controls">
        <span className="gallery-count" dir="ltr">{number(active + 1)} <i>/</i> {number(PROJECTS.length)}</span>
        <button type="button" aria-label={prev} title={prev} disabled={!staticGallery && (!entryDone || focused)}
          onClick={() => step(-1)}><ArrowLeft size={18} /></button>
        <button type="button" aria-label={next} title={next} disabled={!staticGallery && (!entryDone || focused)}
          onClick={() => step(1)}><ArrowRight size={18} /></button>
        {!staticGallery && <>
          <button type="button" ref={focusButton} aria-label={focus} title={focus} hidden={focused}
            disabled={!entryDone} onClick={() => engine.current?.openFocus()}><Expand size={17} /></button>
          <button type="button" ref={closeButton} aria-label={close} title={close} hidden={!focused}
            onClick={closePhoto}><X size={19} /></button>
        </>}
      </div>
    </div>
    <span className="cursor-label" ref={cursor} aria-hidden="true">{focus}</span>
  </Tag>;
}

for (const href of [carouselLicense, latticeLicense]) {
  const link = document.createElement('link');
  link.rel = 'license';
  link.href = href;
  document.head.append(link);
}
if (document.getElementById('gallery-preview-root')) {
  document.body.classList.add('gallery-preview-page');
  createRoot(document.getElementById('gallery-preview-root')).render(<Gallery />);
}
