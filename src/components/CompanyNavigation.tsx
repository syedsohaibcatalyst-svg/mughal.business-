import { useEffect, useRef, useState } from 'react';

const sections = [
  { id: 'company', en: 'Overview', ur: 'تعارف', tr: 'Genel Bakış' },
  { id: 'leadership', en: 'Leadership', ur: 'قیادت', tr: 'Liderlik' },
  { id: 'relationships', en: 'Relationships', ur: 'تعلقات', tr: 'İş İlişkileri' },
];

export const relationshipSections = [
  { id: 'clients', en: 'Clients', ur: 'کلائنٹس', tr: 'Müşteriler' },
  { id: 'partners', en: 'Associate Partners', ur: 'شراکت دار', tr: 'İş Ortakları' },
  { id: 'architects', en: 'Architects & Engineers', ur: 'آرکیٹیکٹس اور انجینئرز', tr: 'Mimarlar ve Mühendisler' },
];

export function CompanyNavigation({ language }: { language: 'en' | 'ur' | 'tr' }) {
  const [active, setActive] = useState(() => {
    const fragment = window.location.hash.slice(1);
    return relationshipSections.some(section => section.id === fragment) ? 'relationships' : fragment || 'company';
  });
  const navigation = useRef<HTMLElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bottom = navigation.current?.getBoundingClientRect().bottom || 0;
        let current = 'company';
        for (const { id } of sections) {
          if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= bottom + 24) current = id;
        }
        setActive(current);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return <nav ref={navigation} className="company-section-nav" aria-label={{
    en: 'Company sections', ur: 'کمپنی کے حصے', tr: 'Şirket bölümleri',
  }[language]}>
    {sections.map(({ id, ...label }) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label[language]}</a>)}
  </nav>;
}

export function RelationshipNavigation({ language }: { language: 'en' | 'ur' | 'tr' }) {
  const label = sections[2][language];
  return <header className="relationships-header">
    <h2 id="relationships-title">{label}</h2>
    <nav className="project-destinations" aria-label={label}>
      {relationshipSections.map(section => <a key={section.id} href={`#${section.id}`}>{section[language]}</a>)}
    </nav>
  </header>;
}
