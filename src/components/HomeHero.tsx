import { LiquidLink } from './liquid/LiquidGlass';
import './home-hero.css';
import { featuredProjectHref, featuredProjects } from '../content/featured-projects';

// Evidence: existing home/project and profile/company content in pages.json.
// Service coverage follows the supplied project brief.
// No certification or exact contractor role is inferred from photographs/logos.
const copy = {
  en: {
    eyebrow: 'BUILDING CONSTRUCTION · CIVIL WORKS · SPECIALIST INSTALLATION',
    headline: 'Construction expertise.',
    accent: 'Across Pakistan.',
    description: 'One construction partner for building, civil, steel fabrication and MEP works for residential, commercial and industrial projects.',
    quote: 'Discuss Your Project',
    projects: 'View Full Portfolio',
    featured: 'Featured Projects',
    view: 'View project details',
    photoAlt: 'Construction site at Naya Nazimabad, shown in the AL Mughal Associates portfolio',
    about: 'About us',
  },
  ur: {
    eyebrow: 'عمارتوں کی تعمیر · سول ورکس · خصوصی تنصیبات',
    headline: 'تعمیرات میں مہارت۔',
    accent: 'پورے پاکستان میں۔',
    description: 'تعمیرات، سول ورکس، اسٹیل فیبریکیشن اور مکینیکل، الیکٹریکل و پلمبنگ کے لیے ایک تعمیراتی شراکت دار، رہائشی، تجارتی اور صنعتی منصوبوں کے لیے۔',
    quote: 'اپنے منصوبے پر بات کریں',
    projects: 'مکمل پورٹ فولیو دیکھیں',
    featured: 'نمایاں منصوبے',
    view: 'منصوبے کی تفصیلات دیکھیں',
    photoAlt: 'ال مغل ایسوسی ایٹس کے پورٹ فولیو میں شامل نیا ناظم آباد کی تعمیراتی سائٹ',
    about: 'ہمارے بارے میں',
  },
  tr: {
    eyebrow: 'BİNA İNŞAATI · ALTYAPI · UZMANLIK GEREKTİREN UYGULAMALAR',
    headline: 'İnşaat uzmanlığı.',
    accent: 'Pakistan genelinde.',
    description: 'Konut, ticari ve endüstriyel projelerde bina, altyapı, çelik imalat ve mekanik-elektrik-tesisat işlerini koordine eden tek bir inşaat ortağı.',
    quote: 'Projenizi Görüşün',
    projects: 'Tüm Portföyü Görün',
    featured: 'Öne Çıkan Projeler',
    view: 'Proje detaylarını görün',
    photoAlt: 'AL Mughal Associates portföyündeki Naya Nazimabad inşaat sahası',
    about: 'Hakkımızda',
  },
};

export function HomeHero({ language }: { language: 'en' | 'ur' | 'tr' }) {
  const text = copy[language];
  const project = featuredProjects.find(item => item.slug === 'naya-nazimabad');
  const name = { en: 'Naya Nazimabad', ur: 'نیا ناظم آباد', tr: 'Naya Nazimabad' }[language];
  return <>
    <section className="hero home-hero hero-refined" aria-labelledby="home-hero-title">
      <div className="hero-editorial">
        <div className="hero-copy">
          <span className="eyebrow">{text.eyebrow}</span>
          <h1 id="home-hero-title">{text.headline}{' '}<span>{text.accent}</span></h1>
          <p>{text.description}</p>
          <div className="hero-actions">
            <a className="btn red" href="/contact#quote">{text.quote}<span aria-hidden="true">↗</span></a>
            <LiquidLink className="btn outline" href="/projects">{text.projects}<span aria-hidden="true">↗</span></LiquidLink>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <img src="/images/profile-naya-nazimabad.jpg" alt={text.photoAlt}
          fetchPriority="high" decoding="async" width="1280" height="960" />
      </div>
    </section>
    <aside className="home-feature-strip" aria-label={text.featured}>
      {project && <a className="home-feature-project" href={featuredProjectHref(project.slug)} aria-label={`${name} · ${text.view}`}>
        <strong>{name}</strong><span>{text.view} <span aria-hidden="true">↗</span></span>
      </a>}
      <div className="home-feature-links">
        <a href="#projects">{text.featured} <span aria-hidden="true">↓</span></a>
        <a href="#about">{text.about} <span aria-hidden="true">↓</span></a>
      </div>
    </aside>
  </>;
}
