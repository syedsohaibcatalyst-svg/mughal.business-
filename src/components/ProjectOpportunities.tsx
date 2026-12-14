import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { contactActionLabel, whatsappContacts as wa } from './ContactLink';

type Language = 'en' | 'ur' | 'tr';
const media = [
  { src: '/projects/turkey/unike-galaksi-showroom-visit.webp', alt: { en: 'Abid Mughal visiting the Unike Galaksi showroom', ur: 'عابد مغل یونیکے گلیکسی کے شوروم میں', tr: 'Abid Mughal, Unike Galaksi showroomunu ziyaret ederken' } },
  { src: '/projects/turkey/istanbul-tower-model-detail.jpg', alt: { en: 'Unike Galaksi apartment tower model', ur: 'یونیکے گلیکسی اپارٹمنٹ ٹاور کا ماڈل', tr: 'Unike Galaksi apartman kulesi maketi' } },
  { src: '/projects/turkey/istanbul-tower-model.jpg', alt: { en: 'Residential tower model in the partner showroom', ur: 'پارٹنر شوروم میں رہائشی ٹاور کا ماڈل', tr: 'İş ortağı showroomunda konut kulesi maketi' } },
  { src: '/projects/turkey/turkey-showroom.jpg', alt: { en: 'Unike Galaksi property showcase in Istanbul', ur: 'استنبول میں یونیکے گلیکسی پراپرٹی شوکیس', tr: 'İstanbul’da Unike Galaksi proje tanıtım alanı' } },
];
const cover = media[1];
const videos = [
  { src: '/projects/turkey/partner-office-visit', title: { en: 'Partner office visit', ur: 'پارٹنر کے دفتر کا دورہ', tr: 'İş ortağının ofis ziyareti' } },
  { src: '/projects/turkey/partner-office-meeting', title: { en: 'Meeting at the partner office', ur: 'پارٹنر کے دفتر میں ملاقات', tr: 'İş ortağının ofisinde toplantı' } },
];

const copy = {
  en: { turkey: 'Türkiye Projects', country: 'İSTANBUL · PARTNER SHOWCASE', summary: 'Unike Galaksi Towers showroom and office visits in İstanbul.', islamabad: 'Islamabad Project', detail: 'Istanbul Residential', partner: 'Partner showcase · Unike Galaksi Towers', videos: 'Office Visit Videos', gallery: 'Project gallery', whatsapp: 'Ask on WhatsApp', close: 'Close project details', prev: 'Previous image', next: 'Next image', image: 'Project image' },
  ur: { turkey: 'ترکیہ کے منصوبے', country: 'استنبول · پارٹنر شوکیس', summary: 'استنبول میں یونیکے گلیکسی ٹاورز کے شوروم اور دفتر کے دورے۔', islamabad: 'اسلام آباد منصوبہ', detail: 'استنبول رہائشی منصوبہ', partner: 'پارٹنر شوکیس · یونیکے گلیکسی ٹاورز', videos: 'دفتر کے دورے کی ویڈیوز', gallery: 'منصوبے کی گیلری', whatsapp: 'واٹس ایپ پر پوچھیں', close: 'منصوبے کی تفصیل بند کریں', prev: 'پچھلی تصویر', next: 'اگلی تصویر', image: 'منصوبے کی تصویر' },
  tr: { turkey: 'Türkiye Projeleri', country: 'İSTANBUL · İŞ ORTAĞI TANITIMI', summary: 'İstanbul’daki Unike Galaksi Towers showroom ve ofis ziyaretleri.', islamabad: 'İslamabad Projesi', detail: 'İstanbul Konut Projesi', partner: 'İş ortağı tanıtımı · Unike Galaksi Towers', videos: 'Ofis Ziyareti Videoları', gallery: 'Proje galerisi', whatsapp: 'WhatsApp’tan sorun', close: 'Proje ayrıntılarını kapat', prev: 'Önceki görsel', next: 'Sonraki görsel', image: 'Proje görseli' },
};

export function ProjectOpportunities({ language, partnerOnly = false }: { language: Language; partnerOnly?: boolean }) {
  const [active, setActive] = useState(false);
  const [slide, setSlide] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const t = copy[language];
  const viewMedia = { en: 'View photos and videos', ur: 'تصاویر اور ویڈیوز دیکھیں', tr: 'Fotoğrafları ve videoları görün' }[language];
  const ongoing = { en: 'ONGOING', ur: 'زیرِ تکمیل', tr: 'DEVAM EDİYOR' }[language];
  const islamabadMessage = {
    en: 'Hello, I would like to enquire about the Islamabad project.',
    ur: 'السلام علیکم، میں اسلام آباد منصوبے کے بارے میں معلومات حاصل کرنا چاہتا ہوں۔',
    tr: 'Merhaba, İslamabad projesi hakkında bilgi almak istiyorum.',
  }[language];
  const partnerMessage = {
    en: 'Hello, I saw the Unike Galaksi Towers showcase. Could you share the latest project details for İstanbul?',
    ur: 'السلام علیکم، میں نے یونیکے گلیکسی ٹاورز کا شوکیس دیکھا۔ براہِ کرم استنبول کے اس منصوبے کی تازہ تفصیلات بتا دیں۔',
    tr: 'Merhaba, Unike Galaksi Towers tanıtımını gördüm. İstanbul’daki projenin güncel bilgilerini paylaşabilir misiniz?',
  }[language];

  useEffect(() => {
    const element = dialog.current;
    if (active && element && !element.open) element.showModal();
    else if (!active && element?.open) element.close();
  }, [active]);

  const open = () => { setSlide(0); setActive(true); };
  const step = (direction: number) => setSlide((current) => (current + direction + media.length) % media.length);
  return <>
    {partnerOnly ? <button type="button" className="project-card opportunity-card turkey-opportunity" onClick={open} aria-haspopup="dialog">
      <img src={cover.src} alt={cover.alt[language]} width="1200" height="1600" loading="lazy" decoding="async" />
      <div className="project-info"><span>{t.country}</span><strong>{viewMedia}</strong><p>{t.summary}</p></div>
    </button> : <a href="/projects#turkiye" className="project-card opportunity-card turkey-opportunity">
      <img src={cover.src} alt="" width="1200" height="1600" loading="lazy" decoding="async" />
      <div className="project-info"><span>İstanbul, Türkiye</span><h3>{t.turkey}</h3><p>{{ en: 'Apartments, property enquiries and partner media.', ur: 'اپارٹمنٹس، جائیداد سے متعلق معلومات اور پارٹنر میڈیا۔', tr: 'Daireler, gayrimenkul talepleri ve iş ortağı içerikleri.' }[language]}</p></div>
    </a>}
    {!partnerOnly && <a className="project-card opportunity-card islamabad-opportunity"
      href={`${wa[0].href}?text=${encodeURIComponent(islamabadMessage)}`} target="_blank" rel="noreferrer">
      <svg className="islamabad-elevation" viewBox="0 0 360 190" fill="none" aria-hidden="true">
        <path className="elevation-outline" pathLength="1" d="M12 164h333M30 175h315M81 164V98l103-48 104 48v66M81 98l103 32 104-32M184 50v114M119 164v-54l65-30 65 30v54M61 164v-42l20-9m207 0 20 9v42M92 104v60m196-20h20M109 130l75 24 94-29M200 85v79m20-68v68m22-58v58" />
        <path className="elevation-guides" d="M184 21v161M47 50h271M47 98h271M47 164V50m271 114V50M43 54l8-8m263 8 8-8M43 168l8-8m263 8 8-8" />
      </svg>
      <div className="project-info"><span>{ongoing}</span><h3>{t.islamabad}</h3><p className="islamabad-enquiry"><MessageCircle size={15} aria-hidden="true" />{t.whatsapp}</p></div>
    </a>}
    {partnerOnly && <dialog ref={dialog} className="project-detail-dialog" aria-labelledby="partner-detail-title" onClose={() => setActive(false)} onClick={(event) => { if (event.target === dialog.current) setActive(false); }}>
      <button type="button" className="project-dialog-close" onClick={() => setActive(false)} aria-label={t.close}><X size={19} /></button>
      {active && <div className="project-detail-layout">
        <div className="project-detail-gallery">
          <figure className="partner-photo">
            <div className="project-detail-image"><img src={media[slide].src} alt="" /></div>
            <figcaption aria-live="polite">{media[slide].alt[language]}</figcaption>
          </figure>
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
          <h2 id="partner-detail-title">{t.detail}</h2>
          <p className="project-detail-partner">{t.partner}</p>
          <div className="project-detail-videos"><h3>{t.videos}</h3><div>{videos.map(({ src, title }) => <figure key={src}>
            <video controls preload="none" playsInline poster={`${src}.webp`} aria-label={title[language]}><source src={`${src}.mp4`} type="video/mp4" /></video>
            <figcaption>{title[language]}</figcaption>
          </figure>)}</div></div>
          <div className="project-detail-wa"><h3>{t.whatsapp}</h3>{wa.map(({ number, href }) => <a key={number}
            href={`${href}?text=${encodeURIComponent(partnerMessage)}`} aria-label={contactActionLabel(language, 'whatsapp', number)}
            target="_blank" rel="noreferrer" dir="ltr"><MessageCircle size={16} aria-hidden="true" />{number}</a>)}</div>
        </div>
      </div>}
    </dialog>}
  </>;
}

export function WhatsAppDock({ language }: { language: Language }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const labels = { en: { label: 'WhatsApp contacts', open: 'Open WhatsApp contacts', close: 'Close WhatsApp contacts' }, ur: { label: 'واٹس ایپ رابطے', open: 'واٹس ایپ رابطے کھولیں', close: 'واٹس ایپ رابطے بند کریں' }, tr: { label: 'WhatsApp iletişim', open: 'WhatsApp iletişim seçeneklerini aç', close: 'WhatsApp iletişim seçeneklerini kapat' } }[language];
  return <div className={`whatsapp-dock${open ? ' is-open' : ''}`} onKeyDown={event => {
    if (!open || event.key !== 'Escape') return;
    event.preventDefault();
    setOpen(false);
    toggle.current?.focus();
  }}>
    <button ref={toggle} type="button" aria-label={open ? labels.close : labels.open} aria-expanded={open}
      aria-controls="whatsapp-contacts" onClick={() => setOpen((value) => !value)}><MessageCircle size={21} aria-hidden="true" /><span>WhatsApp</span></button>
    <div className="whatsapp-dock-panel" id="whatsapp-contacts" role="group" aria-label={labels.label} hidden={!open}>{wa.map(({ number, href }) => <a key={number}
      href={href} aria-label={contactActionLabel(language, 'whatsapp', number)} target="_blank" rel="noreferrer" dir="ltr"><MessageCircle size={17} aria-hidden="true" />{number}</a>)}</div>
  </div>;
}
