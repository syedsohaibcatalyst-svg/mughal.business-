import { LiquidLink } from './liquid/LiquidGlass';
import './home-hero.css';

// Evidence: existing home/project and profile/company content in pages.json.
// Service coverage follows the supplied project brief.
// No certification or exact contractor role is inferred from photographs/logos.
const copy = {
  en: {
    eyebrow: 'BUILDING CONSTRUCTION · CIVIL WORKS · SPECIALIST INSTALLATION',
    headline: 'Construction expertise.',
    accent: 'Across Pakistan.',
    description: 'One construction partner for building, civil, steel fabrication and MEP works for residential, commercial and industrial projects.',
    profile: 'Profile',
    turkiye: 'Türkiye Projects',
    relationships: 'Relationships',
    services: 'Services',
    projects: 'Projects',
    photoAlt: 'Construction site at Naya Nazimabad, shown in the AL Mughal Associates portfolio',
  },
  ur: {
    eyebrow: 'عمارتوں کی تعمیر · سول ورکس · خصوصی تنصیبات',
    headline: 'تعمیرات میں مہارت۔',
    accent: 'پورے پاکستان میں۔',
    description: 'تعمیرات، سول ورکس، اسٹیل فیبریکیشن اور مکینیکل، الیکٹریکل و پلمبنگ کے لیے ایک تعمیراتی شراکت دار، رہائشی، تجارتی اور صنعتی منصوبوں کے لیے۔',
    profile: 'پروفائل',
    turkiye: 'ترکیہ کے منصوبے',
    relationships: 'تعلقات',
    services: 'خدمات',
    projects: 'منصوبے',
    photoAlt: 'ال مغل ایسوسی ایٹس کے پورٹ فولیو میں شامل نیا ناظم آباد کی تعمیراتی سائٹ',
  },
  tr: {
    eyebrow: 'BİNA İNŞAATI · ALTYAPI · UZMANLIK GEREKTİREN UYGULAMALAR',
    headline: 'İnşaat uzmanlığı.',
    accent: 'Pakistan genelinde.',
    description: 'Konut, ticari ve endüstriyel projelerde bina, altyapı, çelik imalat ve mekanik-elektrik-tesisat işlerini koordine eden tek bir inşaat ortağı.',
    profile: 'Profil',
    turkiye: 'Türkiye Projeleri',
    relationships: 'İlişkiler',
    services: 'Hizmetler',
    projects: 'Projeler',
    photoAlt: 'AL Mughal Associates portföyündeki Naya Nazimabad inşaat sahası',
  },
};

export function HomeHero({ language }: { language: 'en' | 'ur' | 'tr' }) {
  const text = copy[language];
  return <>
    <section className="hero home-hero hero-refined" aria-labelledby="home-hero-title">
      <div className="hero-editorial">
        <div className="hero-copy">
          <span className="eyebrow">{text.eyebrow}</span>
          <h1 id="home-hero-title">{text.headline}{' '}<span>{text.accent}</span></h1>
          <p>{text.description}</p>
          <div className="hero-actions">
            <a className="btn red" href="/profile">{text.profile}<span aria-hidden="true">↗</span></a>
            <LiquidLink className="btn outline" href="/turkiye">{text.turkiye}<span aria-hidden="true">↗</span></LiquidLink>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <img src="/images/profile-naya-nazimabad.jpg" alt={text.photoAlt}
          fetchPriority="high" decoding="async" width="1280" height="960" />
      </div>
    </section>
    <nav className="home-feature-strip" aria-label={{en:'Explore',ur:'مزید دیکھیں',tr:'Keşfet'}[language]}>
      <a href="/profile#relationships">{text.relationships}</a>
      <a href="/services">{text.services}</a>
      <a href="/projects">{text.projects}</a>
    </nav>
  </>;
}
