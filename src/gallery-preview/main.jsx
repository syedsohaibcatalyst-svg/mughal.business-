import { useEffect, useId, useRef, useState } from 'react';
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
const browsingInstructions = {
  en: ['Use the left and right arrow keys, or the Previous and Next project buttons, to browse. Use Focus photo to enlarge the active image.', 'On a touch screen, swipe across the project photos.'],
  ur: ['منصوبے دیکھنے کے لیے دائیں اور بائیں تیر کی کنجیاں یا پچھلے اور اگلے منصوبے کے بٹن استعمال کریں۔ منتخب تصویر بڑی کرنے کے لیے تصویر بڑی کریں کا بٹن دبائیں۔', 'ٹچ اسکرین پر منصوبوں کی تصاویر پر سوائپ کریں۔'],
  tr: ['Gezinmek için sol ve sağ ok tuşlarını veya Önceki ve Sonraki proje düğmelerini kullanın. Seçili görseli büyütmek için Fotoğrafı büyüt düğmesini kullanın.', 'Dokunmatik ekranda proje fotoğraflarını yana kaydırın.'],
};
const initialLanguage = () => {
  try {
    const value = localStorage.getItem('al-mughal-language');
    return value === 'ur' || value === 'tr' ? value : 'en';
  } catch {
    return 'en';
  }
};

export function Gallery({ embedded = false, siteLanguage } = {}) {
  const instructionsId = useId();
  const mount = useRef(null);
  const cursor = useRef(null);
  const engine = useRef(null);
  const ui = useRef(null);
  const heading = useRef(null);
  const details = useRef(null);
  const closeButton = useRef(null);
  const focusButton = useRef(null);
  const photoDialog = useRef(null);
  const revealPlayed = useRef(false);
  const [previewLanguage, setLanguage] = useState(initialLanguage);
  const language = siteLanguage || previewLanguage;
  const [active, setActive] = useState(() => {
    const slug = embedded && new URLSearchParams(location.search).get('slide');
    return Math.max(0, PROJECTS.findIndex(project => project.slug === slug));
  });
  const activeRef = useRef(active);
  const [focused, setFocused] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [entryDone, setEntryDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const staticGallery = reduced || failed;
  const photo = PROJECTS[active];
  const dictionary = language === 'ur' ? urdu : language === 'tr' ? turkish : {};
  const t = text => dictionary[text] || text;
  const photoTitle = photo.localized?.title[language] || t(photo.brand);
  const description = photo.localized?.description[language] || t(photo.desc);
  const [prev, next, focus, close, hint, touchHint] = interfaceText[language];

  function select(index) {
    if (activeRef.current === index) return;
    activeRef.current = index;
    setActive(index);
    if (embedded) {
      const url = new URL(location.href);
      url.searchParams.set('slide', PROJECTS[index].slug);
      url.hash = 'pakistan-projects';
      history.replaceState(history.state, '', url);
    }
  }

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
        initialIndex: activeRef.current,
        cursorElement: cursor.current,
        onActiveChange: select,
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
    if (focused || photoDialog.current?.open) return;
    if (engine.current && !staticGallery) engine.current.step(direction, !ready);
    else select((activeRef.current + direction + PROJECTS.length) % PROJECTS.length);
  }

  function openPhoto() {
    if (!staticGallery && ready && entryDone) engine.current?.openFocus();
    else {
      setPhotoOpen(true);
      photoDialog.current?.showModal();
    }
  }

  function closePhoto() {
    engine.current?.closeFocus();
    requestAnimationFrame(() => focusButton.current?.focus({ preventScroll: true }));
  }

  function handleKey(event) {
    if (event.target.closest('select, dialog')) return;
    if (event.key === 'Escape' && focused) closePhoto();
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const right = event.key === 'ArrowRight';
      step(right === (language !== 'ur') ? 1 : -1);
    }
  }

  const Tag = embedded ? "div" : "main";
  return <Tag className={embedded ? "gallery gallery-embedded" : "gallery"} data-renderer={staticGallery ? 'photo' : ready ? 'webgl' : 'loading'}
    data-focus={focused} onKeyDown={handleKey} tabIndex={0} role={embedded ? 'region' : undefined}
    aria-label={t('Project Portfolio')} aria-describedby={instructionsId} ref={ui}>
    <p id={instructionsId} className="gallery-instructions">{browsingInstructions[language][0]}{!staticGallery && ready && ` ${browsingInstructions[language][1]}`}</p>
    {(!ready || staticGallery) && <div className="gallery-fallback">
      <img src={photo.src} alt={t(photo.alt)} />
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
        <h2>{photoTitle}</h2>
        {description && <span>{description}</span>}
      </div>
      <span className="gallery-hint" aria-hidden="true"><span>{hint}</span><span>{touchHint}</span><ArrowDownRight size={14} /></span>
      <div className="gallery-controls">
        <span className="gallery-count" dir="ltr">{number(active + 1)} <i>/</i> {number(PROJECTS.length)}</span>
        <button type="button" aria-label={prev} title={prev} disabled={focused}
          onClick={() => step(-1)}><ArrowLeft size={18} /></button>
        <button type="button" aria-label={next} title={next} disabled={focused}
          onClick={() => step(1)}><ArrowRight size={18} /></button>
        {<>
          <button type="button" ref={focusButton} aria-label={focus} title={focus} hidden={focused}
            onClick={openPhoto}><Expand size={17} /></button>
          <button type="button" ref={closeButton} aria-label={close} title={close} hidden={!focused}
            onClick={closePhoto}><X size={19} /></button>
        </>}
      </div>
    </div>
    <dialog className="gallery-photo-dialog" ref={photoDialog} aria-label={photoTitle} onClose={() => {
      setPhotoOpen(false);
      focusButton.current?.focus({ preventScroll: true });
    }}>
      {photoOpen && <img src={photo.fullSrc} alt={t(photo.alt)} />}
      <form method="dialog"><button type="submit" aria-label={close}><X size={20} /></button></form>
    </dialog>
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
