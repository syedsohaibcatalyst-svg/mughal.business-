import type { AnchorHTMLAttributes } from 'react';
import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';

type Language = 'en' | 'ur' | 'tr';

export const whatsappContacts = [
  { number: '03228272122', href: 'https://wa.me/923228272122' },
  { number: '03332139559', href: 'https://wa.me/923332139559' },
];

export const quoteLabels = { en: 'Request a Quote', ur: 'قیمت کا تخمینہ طلب کریں', tr: 'Teklif İsteyin' };
export const enquiryInstructions = {
  en: 'Share your project type, site location and scope of work so we can discuss your quote.',
  ur: 'اپنے منصوبے کی نوعیت، مقام اور کام کی تفصیل بتائیں تاکہ ہم تخمینے پر بات کر سکیں۔',
  tr: 'Teklifinizi görüşebilmemiz için proje türünü, saha konumunu ve iş kapsamını paylaşın.',
};

export function contactActionLabel(language: Language, action: 'phone' | 'whatsapp', number: string) {
  const verb = action === 'phone' ? { en: 'Call', ur: 'کال کریں', tr: 'Arayın' }[language]
    : { en: 'WhatsApp', ur: 'واٹس ایپ', tr: 'WhatsApp' }[language];
  return `${verb} ${number}`;
}

export function QuoteEnquiry({ language }: { language: 'en' | 'ur' | 'tr' }) {
  const message = {
    en: 'Hello, I’d like a quote for a construction project.\nProject type: \nSite location: \nScope of work: \nPreferred timeline: ',
    ur: 'السلام علیکم، مجھے ایک تعمیراتی منصوبے کے لیے تخمینہ درکار ہے۔\nمنصوبے کی نوعیت: \nمقام: \nکام کی تفصیلات: \nمطلوبہ مدت: ',
    tr: 'Merhaba, bir inşaat projesi için teklif almak istiyorum.\nProje türü: \nKonum: \nİş kapsamı: \nTercih edilen süre: ',
  }[language];
  return <section id="quote" className="quote-enquiry" aria-labelledby="quote-title">
    <h2 id="quote-title">{quoteLabels[language]}</h2>
    <p>{{ en: 'Choose a WhatsApp number to open a message ready for your project details.', ur: 'اپنے منصوبے کی تفصیلات لکھنے کے لیے کوئی واٹس ایپ نمبر منتخب کریں۔', tr: 'Proje bilgilerinizi yazmak için bir WhatsApp numarası seçin.' }[language]}</p>
    <div className="quote-enquiry-links">
      {whatsappContacts.map(({ number, href }) => <ContactLink key={number} href={`${href}?text=${encodeURIComponent(message)}`}
        language={language} target="_blank" rel="noreferrer">{number}</ContactLink>)}
    </div>
  </section>;
}

export function WhatsAppChoices({ language }: { language: 'en' | 'ur' | 'tr' }) {
  const label = { en: 'WhatsApp contacts', ur: 'واٹس ایپ رابطے', tr: 'WhatsApp iletişim' }[language];
  return <details className="contact-whatsapp">
    <summary aria-label={label}><MessageCircle size={18} aria-hidden="true" />WhatsApp</summary>
    <div className="contact-whatsapp-numbers">
      {whatsappContacts.map(({ number, href }) =>
        <ContactLink key={number} href={href} language={language} target="_blank" rel="noreferrer">{number}</ContactLink>)}
    </div>
  </details>;
}

export function HeroContactDock({ children, language }: { children: ReactNode; language: 'en' | 'ur' | 'tr' }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const label = { en: 'Contact options', ur: 'رابطے کے ذرائع', tr: 'İletişim seçenekleri' }[language];
  return <div className="hero-contact-dock" data-open={open}>
    <button className="mobile-only hero-contact-toggle" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
      <Phone size={16} aria-hidden="true" /> {label} <span aria-hidden="true">{open ? '−' : '+'}</span>
    </button>
    <div id={id} className="hero-contact">{children}</div>
  </div>;
}

export function ContactLink({ href = '', children, className = '', language = 'en', ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { language?: Language }) {
  const phone = href.startsWith('tel:');
  const text = typeof children === 'string' ? children : null;
  const label = text?.replace(/^[☎✉]\s*/, '').trim();
  const whatsapp = href.startsWith('https://wa.me/');
  const Icon = whatsapp ? MessageCircle : phone ? Phone : Mail;
  const accessibleName = label && (phone || whatsapp) ? contactActionLabel(language, phone ? 'phone' : 'whatsapp', label) : undefined;
  const destination = phone ? href.replace(/^tel:0(\d{10})$/, 'tel:+92$1') : href;
  return <a {...props} aria-label={props['aria-label'] ?? accessibleName} href={destination} dir="ltr" className={`contact-link ${className}`}>
    <span className="contact-icon" aria-hidden="true"><Icon size={19} strokeWidth={1.7} /></span>
    <span className="contact-label" dir="auto">{label ?? children}</span>
  </a>;
}
