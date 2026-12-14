import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { MessageCircle } from 'lucide-react';
import { ProjectOpportunities } from './ProjectOpportunities';
import { SiteWorkMedia } from './ProjectMedia';
import { quoteLabels } from './ContactLink';

const Gallery = lazy(() => import('../gallery-preview/main.jsx').then(module => ({ default: module.Gallery })));
const Globe = lazy(() => import('./ProjectGlobe'));
type Language = 'en' | 'ur' | 'tr';

export function ImmersiveProjects({ language, children, showGallery }: { language: Language; children: ReactNode; showGallery: boolean }) {
  const map = useRef<HTMLDivElement>(null);
  const [mapVisible, setMapVisible] = useState(false);
  useEffect(() => {
    const mapObserver = new IntersectionObserver(([entry]) => setMapVisible(entry.isIntersecting), { rootMargin: '100px' });
    if (map.current) mapObserver.observe(map.current);
    return () => mapObserver.disconnect();
  }, []);
  const title = { en: 'Pakistan & Türkiye', ur: 'پاکستان اور ترکیہ', tr: 'Pakistan ve Türkiye' }[language];
  const labels = {
    en: ['Project sections', 'Portfolio', 'Site Work', 'Türkiye', 'Apartment Listings'],
    ur: ['منصوبوں کے حصے', 'پورٹ فولیو', 'تعمیراتی کام', 'ترکیہ', 'اپارٹمنٹس کی فہرست'],
    tr: ['Proje bölümleri', 'Portföy', 'Şantiye Çalışmaları', 'Türkiye', 'Daire İlanları'],
  }[language];
  const destinations = ['pakistan-projects', 'site-work', 'turkiye', 'turkiye-apartments'];
  const poster = <img className="immersive-poster" src="/images/profile-naya-nazimabad.jpg" alt="" loading="lazy" decoding="async" />;
  return <>
    {showGallery && <nav className="project-destinations" aria-label={labels[0]}>
      {destinations.map((id, index) => <a key={id} href={`#${id}`}>{labels[index + 1]}</a>)}
    </nav>}
    {showGallery && <div className="immersive-portfolio" id="pakistan-projects">
      <Suspense fallback={poster}><Gallery embedded siteLanguage={language} /></Suspense>
    </div>}
    {children}
    {showGallery && <a className="portfolio-contact-link" href="/contact#quote">
      <MessageCircle size={17} aria-hidden="true" />{quoteLabels[language]}
    </a>}
    {showGallery && <SiteWorkMedia language={language} />}
    <div className="international-stage">
      <div className="international-map" ref={map}>
        <h3>{title}</h3>
        {mapVisible && <Suspense fallback={null}><Globe language={language} /></Suspense>}
        {showGallery && <a className="project-map-link" href="#site-work">{{ en: 'Explore Pakistan site work', ur: 'پاکستان میں تعمیراتی کام دیکھیں', tr: 'Pakistan’daki şantiye çalışmalarını görün' }[language]} <span aria-hidden="true">↗</span></a>}
      </div>
      <div className="international-projects"><ProjectOpportunities language={language} /></div>
    </div>
  </>;
}
