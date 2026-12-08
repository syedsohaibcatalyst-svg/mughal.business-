import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ProjectOpportunities } from './ProjectOpportunities';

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
  const poster = <img className="immersive-poster" src="/images/profile-naya-nazimabad.jpg" alt="" loading="lazy" decoding="async" />;
  return <>
    {showGallery && <div className="immersive-portfolio">
      <Suspense fallback={poster}><Gallery embedded siteLanguage={language} /></Suspense>
    </div>}
    {children}
    <div className="international-stage">
      <div className="international-map" ref={map}>
        <h3>{title}</h3>
        {mapVisible && <Suspense fallback={null}><Globe language={language} /></Suspense>}
      </div>
      <div className="international-projects"><ProjectOpportunities language={language} /></div>
    </div>
  </>;
}
