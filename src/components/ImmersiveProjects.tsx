import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { MessageCircle } from 'lucide-react';
import { ProjectOpportunities } from './ProjectOpportunities';
import { SiteWorkMedia } from './ProjectMedia';
const Gallery = lazy(() => import('../gallery-preview/main.jsx').then(module => ({ default: module.Gallery })));
const Globe = lazy(() => import('./ProjectGlobe'));
type Language = 'en' | 'ur' | 'tr';

export function ImmersiveProjects({ language, children, showGallery }: { language: Language; children: ReactNode; showGallery: boolean }) {
  const labels = {
    en: ['Project sections', 'Portfolio', 'Site Work'],
    ur: ['منصوبوں کے حصے', 'پورٹ فولیو', 'تعمیراتی کام'],
    tr: ['Proje bölümleri', 'Portföy', 'Şantiye Çalışmaları'],
  }[language];
  const destinations = ['pakistan-projects', 'site-work'];
  const poster = <img className="immersive-poster" src="/images/profile-naya-nazimabad.jpg" alt="" loading="lazy" decoding="async" />;
  return <>
    {showGallery && <nav className="project-destinations" aria-label={labels[0]}>
      {destinations.map((id, index) => <a key={id} href={`#${id}`}>{labels[index + 1]}</a>)}
    </nav>}
    {showGallery && <div className="immersive-portfolio" id="pakistan-projects">
      <Suspense fallback={poster}><Gallery embedded siteLanguage={language} /></Suspense>
    </div>}
    {children}
    {showGallery && <a className="portfolio-contact-link" href="/contact">
      <MessageCircle size={17} aria-hidden="true" />{{ en: 'Contact', ur: 'رابطہ', tr: 'İletişim' }[language]}
    </a>}
    {showGallery && <SiteWorkMedia language={language} />}
    <div className="islamabad-panel"><ProjectOpportunities language={language} /></div>
  </>;
}

export function ConnectionMap({language}: {language: Language}) {
  const map = useRef<HTMLDivElement>(null);
  const [mapVisible, setMapVisible] = useState(false);
  useEffect(() => {
    const mapObserver = new IntersectionObserver(([entry]) => setMapVisible(entry.isIntersecting), { rootMargin: '100px' });
    if (map.current) mapObserver.observe(map.current);
    return () => mapObserver.disconnect();
  }, []);
  const title = { en: 'Pakistan & Türkiye', ur: 'پاکستان اور ترکیہ', tr: 'Pakistan ve Türkiye' }[language];
  return <div className="international-stage turkiye-map">
    <div className="international-map" ref={map}>
      <h3>{title}</h3>
      {mapVisible && <Suspense fallback={null}><Globe language={language} /></Suspense>}
    </div>
  </div>;
}
