import type { AnchorHTMLAttributes } from 'react';
import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';

export const whatsappContacts = [
  { number: '03332139559', href: 'https://wa.me/923332139559' },
  { number: '03228272122', href: 'https://wa.me/923228272122' },
];

export function WhatsAppChoices({ language }: { language: 'en' | 'ur' | 'tr' }) {
  const label = { en: 'WhatsApp contacts', ur: 'واٹس ایپ رابطے', tr: 'WhatsApp iletişim' }[language];
  return <details className="contact-whatsapp">
    <summary aria-label={label}><MessageCircle size={18} aria-hidden="true" />WhatsApp</summary>
    <div className="contact-whatsapp-numbers">
      {whatsappContacts.map(({ number, href }) =>
        <ContactLink key={number} href={href} target="_blank" rel="noreferrer">{number}</ContactLink>)}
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

export function ContactLink({ href = '', children, className = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const phone = href.startsWith('tel:');
  const text = typeof children === 'string' ? children : null;
  const label = text?.replace(/^[☎✉]\s*/, '').trim();
  const whatsapp = href.startsWith('https://wa.me/');
  const Icon = whatsapp ? MessageCircle : phone ? Phone : Mail;
  return <a {...props} href={href} dir={whatsapp ? undefined : 'ltr'} className={`contact-link ${className}`}>
    <span className="contact-icon" aria-hidden="true"><Icon size={19} strokeWidth={1.7} /></span>
    <span className="contact-label" dir="auto">{label ?? children}</span>
  </a>;
}
