const sections = [
  { id: 'company', en: 'Overview', ur: 'تعارف', tr: 'Genel Bakış' },
  { id: 'leadership', en: 'Leadership', ur: 'قیادت', tr: 'Liderlik' },
  { id: 'services', en: 'Services', ur: 'خدمات', tr: 'Hizmetler' },
  { id: 'projects', en: 'Portfolio', ur: 'پورٹ فولیو', tr: 'Portföy' },
  { id: 'relationships', en: 'Relationships', ur: 'تعلقات', tr: 'İş İlişkileri' },
];

export const relationshipSections = [
  { id: 'clients', en: 'Clients', ur: 'کلائنٹس', tr: 'Müşteriler' },
  { id: 'partners', en: 'Associate Partners', ur: 'شراکت دار', tr: 'İş Ortakları' },
  { id: 'architects', en: 'Architects & Engineers', ur: 'آرکیٹیکٹس اور انجینئرز', tr: 'Mimarlar ve Mühendisler' },
];

export function CompanyNavigation({ language }: { language: 'en' | 'ur' | 'tr' }) {
  return <nav className="company-section-nav" aria-label={{
    en: 'Company sections', ur: 'کمپنی کے حصے', tr: 'Şirket bölümleri',
  }[language]}>
    {sections.map(({ id, ...label }) => <a key={id} href={`#${id}`}>{label[language]}</a>)}
  </nav>;
}

export function RelationshipNavigation({ language }: { language: 'en' | 'ur' | 'tr' }) {
  const label = sections.find(section => section.id === 'relationships')![language];
  return <header className="relationships-header">
    <h2 id="relationships-title">{label}</h2>
    <nav className="project-destinations" aria-label={label}>
      {relationshipSections.map(section => <a key={section.id} href={`#${section.id}`}>{section[language]}</a>)}
    </nav>
  </header>;
}
