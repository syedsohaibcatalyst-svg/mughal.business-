import { profileAlbums } from '../content/profile-media';
import { useId, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Expand, Play, X } from 'lucide-react';
import { farmhousePhotos, eyupsultanPhotos, sitePhotos, siteVideos } from '../content/project-media';
import './project-media.css';

type Language = 'en' | 'ur' | 'tr';
const photoSets = { ...profileAlbums, eyupsultan: eyupsultanPhotos, farmhouses: farmhousePhotos, site: sitePhotos };

export function ProjectPhotos({ set, language, coverLabel }: {
  set: keyof typeof photoSets;
  language: Language;
  coverLabel?: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const captionId = useId();
  const photos = photoSets[set];
  const labels = {
    en: { gallery: 'Photo gallery', close: 'Close photo', prev: 'Previous photo', next: 'Next photo' },
    ur: { gallery: 'تصویری گیلری', close: 'تصویر بند کریں', prev: 'پچھلی تصویر', next: 'اگلی تصویر' },
    tr: { gallery: 'Fotoğraf galerisi', close: 'Fotoğrafı kapat', prev: 'Önceki fotoğraf', next: 'Sonraki fotoğraf' },
  }[language];
  const open = (index: number, button: HTMLButtonElement) => {
    trigger.current = button;
    setSelected(index);
    dialog.current?.showModal();
  };
  const step = (offset: number) => setSelected(index => index === null ? index : (index + offset + photos.length) % photos.length);
  const display = coverLabel ? photos.slice(0, 1) : photos;
  const shown = selected === null ? null : photos[selected];
  return <>
    <div className={coverLabel ? 'property-gallery-cover' : 'project-media-photos site-work-photos'}>
      {display.map((photo, index) => <button key={photo.src} type="button" aria-haspopup="dialog"
        onClick={event => open(index, event.currentTarget)}
        className={coverLabel ? 'property-photo' : undefined}>
        <img src={photo.src} alt="" loading="lazy" decoding="async" />
        <span>{photo.label[language]}<Expand size={15} aria-hidden="true" /></span>
      </button>)}
      {coverLabel && <button type="button" className="property-gallery-button" aria-haspopup="dialog"
        onClick={event => open(0, event.currentTarget)}><Expand size={16} aria-hidden="true" />{coverLabel}</button>}
    </div>
    <dialog ref={dialog} className="site-photo-viewer" aria-label={coverLabel || labels.gallery} aria-describedby={captionId}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        const forward = event.key === (language === 'ur' ? 'ArrowLeft' : 'ArrowRight');
        step(forward ? 1 : -1);
      }} onClose={() => {
        setSelected(null);
        const opener = trigger.current;
        // Let the browser finish restoring dialog focus before targeting the opener.
        requestAnimationFrame(() => {
          if (opener?.isConnected && !dialog.current?.open) opener.focus({ preventScroll: true });
        });
      }}>
      <form method="dialog"><button type="submit" aria-label={labels.close}><X size={20} /></button></form>
      {shown && <figure>
        <img src={shown.src} alt="" />
        <figcaption>
          <span id={captionId} aria-live="polite">{shown.label[language]}</span>
          <div className="photo-viewer-navigation" role="group">
            <button type="button" onClick={() => step(-1)} aria-label={labels.prev}><ChevronLeft size={18} /></button>
            <bdi>{selected! + 1} / {photos.length}</bdi>
            <button type="button" onClick={() => step(1)} aria-label={labels.next}><ChevronRight size={18} /></button>
          </div>
        </figcaption>
      </figure>}
    </dialog>
  </>;
}

export function SiteWorkMedia({ language }: { language: Language }) {
  const labels = {
    en: { title: 'Construction on Site', videos: 'Site Videos' },
    ur: { title: 'تعمیراتی مقام پر کام', videos: 'تعمیراتی کام کی ویڈیوز' },
    tr: { title: 'Şantiyede İnşaat Çalışmaları', videos: 'Şantiye Videoları' },
  }[language];

  return <section className="site-work-media" id="site-work" aria-labelledby="site-work-title">
    <h2 id="site-work-title">{labels.title}</h2>
    <ProjectPhotos set="site" language={language} />
    <h3 className="site-videos-heading">{labels.videos}</h3>
    <div className="project-media-videos">
      {siteVideos.map(({ src, label }) => (
        <details key={src} onToggle={event => {
          if (!event.currentTarget.open) event.currentTarget.querySelector('video')?.pause();
        }}>
          <summary><Play size={16} aria-hidden="true" />{label[language]}<ChevronDown size={16} aria-hidden="true" /></summary>
          <video src={`${src}.mp4`} poster={`${src}.webp`} controls playsInline preload="none" aria-label={label[language]} />
        </details>
      ))}
    </div>
  </section>;
}
