import type { AnchorHTMLAttributes } from 'react';
import { Mail, Phone } from 'lucide-react';

export function ContactLink({ href = '', children, className = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const phone = href.startsWith('tel:');
  const text = typeof children === 'string' ? children : null;
  const label = text?.replace(/^[☎✉]\s*/, '').trim();
  const Icon = phone ? Phone : Mail;
  return <a {...props} href={href} dir="ltr" className={`contact-link ${className}`}>
    <span className="contact-icon" aria-hidden="true"><Icon size={19} strokeWidth={1.7} /></span>
    <span className="contact-label">{label ?? children}</span>
  </a>;
}
