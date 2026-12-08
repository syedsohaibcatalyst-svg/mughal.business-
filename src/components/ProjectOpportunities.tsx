import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, MessageCircle, X } from 'lucide-react';
import { whatsappContacts as wa } from './ContactLink';

type Language = 'en' | 'ur' | 'tr';
type Project = 'turkey' | 'islamabad';

const media = [
  { src: '/projects/turkey/istanbul-tower-model-detail.jpg', alt: { en: 'Unike Galaksi apartment tower model', ur: 'یونیکے گلیکسی اپارٹمنٹ ٹاور کا ماڈل', tr: 'Unike Galaksi apartman kulesi maketi' } },
  { src: '/projects/turkey/istanbul-tower-model.jpg', alt: { en: 'Residential tower model in the partner showroom', ur: 'پارٹنر شوروم میں رہائشی ٹاور کا ماڈل', tr: 'İş ortağı showroomunda konut kulesi maketi' } },
  { src: '/projects/turkey/turkey-showroom.jpg', alt: { en: 'Unike Galaksi property showcase in Istanbul', ur: 'استنبول میں یونیکے گلیکسی پراپرٹی شوکیس', tr: 'İstanbul’da Unike Galaksi proje tanıtım alanı' } },
];
const videos = [1, 2, 3].map((n) => `/projects/turkey/turkey-project-0${n}.mp4`);

const copy = {
  en: { turkey: 'Turkey Projects', country: 'ISTANBUL · PARTNER BROCHURE', summary: 'Partner brochure for Unike Galaksi Towers in Istanbul.', islamabad: 'Islamabad Project', coming: 'COMING SOON', soon: 'Project information will be shared when confirmed.', detail: 'Istanbul Residential', partner: 'Partner brochure · Unike Galaksi Towers', verify: 'Prices, availability, timelines and eligibility in the supplied brochure require direct confirmation.', brochure: 'View supplied brochure', videos: 'Project videos', gallery: 'Project gallery', whatsapp: 'Ask on WhatsApp', close: 'Close project details', prev: 'Previous image', next: 'Next image', image: 'Project image', home: 'Return to project card' },
  ur: { turkey: 'ترکیہ کے منصوبے', country: 'استنبول · پارٹنر بروشر', summary: 'استنبول میں یونیکے گلیکسی ٹاورز کا پارٹنر بروشر۔', islamabad: 'اسلام آباد منصوبہ', coming: 'جلد آرہا ہے', soon: 'تصدیق کے بعد منصوبے کی معلومات شیئر کی جائیں گی۔', detail: 'استنبول رہائشی منصوبہ', partner: 'پارٹنر بروشر · یونیکے گلیکسی ٹاورز', verify: 'فراہم کردہ بروشر میں قیمت، دستیابی، مدت اور اہلیت کی براہ راست تصدیق ضروری ہے۔', brochure: 'فراہم کردہ بروشر دیکھیں', videos: 'منصوبے کی ویڈیوز', gallery: 'منصوبے کی گیلری', whatsapp: 'واٹس ایپ پر پوچھیں', close: 'منصوبے کی تفصیل بند کریں', prev: 'پچھلی تصویر', next: 'اگلی تصویر', image: 'منصوبے کی تصویر', home: 'منصوبے کے کارڈ پر واپس جائیں' },
  tr: { turkey: 'Türkiye Projeleri', country: 'İSTANBUL · İŞ ORTAĞI BROŞÜRÜ', summary: 'İstanbul’daki Unike Galaksi Towers için iş ortağı broşürü.', islamabad: 'İslamabad Projesi', coming: 'YAKINDA', soon: 'Proje bilgileri doğrulandığında paylaşılacaktır.', detail: 'İstanbul Konut Projesi', partner: 'İş ortağı broşürü · Unike Galaksi Towers', verify: 'Broşürdeki fiyat, uygunluk, takvim ve koşullar doğrudan teyit edilmelidir.', brochure: 'Sunulan broşürü görüntüle', videos: 'Proje videoları', gallery: 'Proje galerisi', whatsapp: 'WhatsApp’tan sorun', close: 'Proje ayrıntılarını kapat', prev: 'Önceki görsel', next: 'Sonraki görsel', image: 'Proje görseli', home: 'Proje kartına dön' },
};

export function ProjectOpportunities({ language }: { language: Language }) {
  const [active, setActive] = useState<Project | null>(null);
  const [slide, setSlide] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const t = copy[language];

  useEffect(() => {
    const element = dialog.current;
    if (active && element && !element.open) element.showModal();
    else if (!active && element?.open) element.close();
  }, [active]);

  const open = (project: Project) => { setSlide(0); setActive(project); };
  const step = (direction: number) => setSlide((current) => (current + direction + media.length) % media.length);
  return <>
    <button type="button" className="project-card opportunity-card turkey-opportunity" onClick={() => open('turkey')} aria-haspopup="dialog">
      <img src={media[0].src} alt={media[0].alt[language]} width="1200" height="1600" loading="lazy" decoding="async" />
      <div className="project-info"><span>{t.country}</span><h3>{t.turkey}</h3><p>{t.summary}</p></div>
    </button>
    <button type="button" className="project-card opportunity-card islamabad-opportunity" onClick={() => open('islamabad')} aria-haspopup="dialog">
      <svg className="islamabad-elevation" viewBox="0 0 360 190" fill="none" aria-hidden="true">
        <path className="elevation-outline" pathLength="1" d="M12 164h333M30 175h315M81 164V98l103-48 104 48v66M81 98l103 32 104-32M184 50v114M119 164v-54l65-30 65 30v54M61 164v-42l20-9m207 0 20 9v42M92 104v60m196-20h20M109 130l75 24 94-29M200 85v79m20-68v68m22-58v58" />
        <path className="elevation-guides" d="M184 21v161M47 50h271M47 98h271M47 164V50m271 114V50M43 54l8-8m263 8 8-8M43 168l8-8m263 8 8-8" />
      </svg>
      <div className="project-info"><span>{t.coming}</span><h3>{t.islamabad}</h3><p>{t.soon}</p></div>
    </button>
    <dialog ref={dialog} className="project-detail-dialog" aria-labelledby="project-detail-title" onClose={() => setActive(null)} onClick={(event) => { if (event.target === dialog.current) setActive(null); }}>
      <button type="button" className="project-dialog-close" onClick={() => setActive(null)} aria-label={t.close}><X size={19} /></button>
      {active === 'turkey' ? <div className="project-detail-layout">
        <div className="project-detail-gallery">
          <div className="project-detail-image"><img src={media[slide].src} alt={media[slide].alt[language]} width="1200" height="1600" /></div>
          <div className="project-gallery-controls">
            <button type="button" onClick={() => step(-1)} aria-label={t.prev}><ChevronLeft size={18} /></button>
            <span>{slide + 1} / {media.length}</span>
            <button type="button" onClick={() => step(1)} aria-label={t.next}><ChevronRight size={18} /></button>
          </div>
          <div className="project-detail-thumbs" aria-label={t.gallery}>
            {media.map((item, index) => <button key={item.src} type="button" aria-label={`${t.image} ${index + 1}`} aria-pressed={index === slide} onClick={() => setSlide(index)}><img src={item.src} alt="" loading="lazy" /></button>)}
          </div>
        </div>
        <div className="project-detail-copy">
          <span className="project-detail-kicker">{t.country}</span>
          <h2 id="project-detail-title">{t.detail}</h2>
          <p className="project-detail-partner">{t.partner}</p>
          <p className="project-detail-note">{t.verify}</p>
          <a className="project-brochure-link" href="/projects/turkey/unike-galaksi-towers-brochure.pdf" target="_blank" rel="noreferrer"><FileText size={18} />{t.brochure}</a>
          <div className="project-detail-videos"><h3>{t.videos}</h3><div>{videos.map((src, index) => <video key={src} controls preload="none" playsInline poster={media[1].src} aria-label={`${t.videos} ${index + 1}`}><source src={src} type="video/mp4" /></video>)}</div></div>
          <div className="project-detail-wa"><h3>{t.whatsapp}</h3>{wa.map((item) => <a key={item.number} href={item.href} target="_blank" rel="noreferrer"><MessageCircle size={16} />{item.number}</a>)}</div>
        </div>
      </div> : <div className="islamabad-detail">
        <span className="project-detail-kicker">{t.coming}</span><h2 id="project-detail-title">{t.islamabad}</h2><p>{t.soon}</p>
        <div className="project-detail-wa"><h3>{t.whatsapp}</h3>{wa.map((item) => <a key={item.number} href={item.href} target="_blank" rel="noreferrer"><MessageCircle size={16} />{item.number}</a>)}</div>
      </div>}
    </dialog>
  </>;
}

export function WhatsAppDock({ language }: { language: Language }) {
  const [open, setOpen] = useState(false);
  const labels = { en: { label: 'WhatsApp contacts', open: 'Open WhatsApp contacts', close: 'Close WhatsApp contacts' }, ur: { label: 'واٹس ایپ رابطے', open: 'واٹس ایپ رابطے کھولیں', close: 'واٹس ایپ رابطے بند کریں' }, tr: { label: 'WhatsApp iletişim', open: 'WhatsApp iletişim seçeneklerini aç', close: 'WhatsApp iletişim seçeneklerini kapat' } }[language];
  return <div className={`whatsapp-dock${open ? ' is-open' : ''}`}>
    {open && <div className="whatsapp-dock-panel" id="whatsapp-contacts" role="group" aria-label={labels.label}>{wa.map((item) => <a key={item.number} href={item.href} target="_blank" rel="noreferrer"><MessageCircle size={17} />{item.number}</a>)}</div>}
    <button type="button" aria-label={open ? labels.close : labels.open} aria-expanded={open} aria-controls="whatsapp-contacts" onClick={() => setOpen((value) => !value)}><MessageCircle size={21} /><span>WhatsApp</span></button>
  </div>;
}
