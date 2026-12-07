import { GlassLayer, LiquidLink } from './liquid/LiquidGlass';
import './home-hero.css';
import { ContactLink } from './ContactLink';

// Evidence: existing home/project and profile/company content in pages.json.
// User confirmed establishment in 2002 and service coverage across Pakistan.
// No certification or exact contractor role is inferred from photographs/logos.
const copy = {
  en: {
    eyebrow: 'BUILDING CONSTRUCTION · CIVIL WORKS · SPECIALIST INSTALLATION',
    headline: 'Construction expertise.',
    accent: 'Across Pakistan.',
    description: 'One construction partner for building, civil, steel fabrication and MEP works—coordinating residential, commercial and industrial projects across Pakistan since 2002.',
    quote: 'Discuss Your Project',
    projects: 'Explore Our Work',
    next: 'Share your project scope, location and requirements with our team.',
    foundedLabel: 'ESTABLISHED', founded: '2002',
    coverageLabel: 'SERVICE COVERAGE', coverage: 'Across Pakistan',
    ownerLabel: 'OWNER-LED', owner: 'Abid Mughal',
    featured: 'FEATURED PROJECT', project: 'Naya Nazimabad',
    category: 'Construction project',
    detail: 'Explore the project photographs and wider construction portfolio.',
    view: 'View project portfolio',
    caption: 'Naya Nazimabad · Photograph from the company portfolio',
    photoAlt: 'Construction site at Naya Nazimabad, shown in the AL Mughal Associates portfolio',
    profile: 'Company profile',
  },
  ur: {
    eyebrow: 'عمارتوں کی تعمیر · سول ورکس · خصوصی تنصیبات',
    headline: 'تعمیرات میں مہارت۔',
    accent: 'پورے پاکستان میں۔',
    description: 'تعمیرات، سول ورکس، اسٹیل فیبریکیشن اور مکینیکل، الیکٹریکل و پلمبنگ کے لیے ایک تعمیراتی شراکت دار—2002 سے پورے پاکستان میں رہائشی، تجارتی اور صنعتی منصوبوں کی مربوط تکمیل۔',
    quote: 'اپنے منصوبے پر بات کریں',
    projects: 'ہمارا کام دیکھیں',
    next: 'اپنے منصوبے کی نوعیت، مقام اور ضروریات ہماری ٹیم کو بتائیں۔',
    foundedLabel: 'قیام', founded: '2002',
    coverageLabel: 'خدمات کا دائرہ', coverage: 'پورا پاکستان',
    ownerLabel: 'مالک کی سربراہی میں', owner: 'عابد مغل',
    featured: 'نمایاں منصوبہ', project: 'نیا ناظم آباد',
    category: 'تعمیراتی منصوبہ',
    detail: 'منصوبے کی تصاویر اور تعمیراتی کاموں کا مکمل پورٹ فولیو دیکھیں۔',
    view: 'منصوبوں کا پورٹ فولیو دیکھیں',
    caption: 'نیا ناظم آباد · کمپنی کے پورٹ فولیو سے تصویر',
    photoAlt: 'ال مغل ایسوسی ایٹس کے پورٹ فولیو میں شامل نیا ناظم آباد کی تعمیراتی سائٹ',
    profile: 'کمپنی پروفائل',
  },
  tr: {
    eyebrow: 'BİNA İNŞAATI · ALTYAPI · UZMANLIK GEREKTİREN UYGULAMALAR',
    headline: 'İnşaat uzmanlığı.',
    accent: 'Pakistan genelinde.',
    description: 'Konut, ticari ve endüstriyel projelerde bina, altyapı, çelik imalat ve mekanik-elektrik-tesisat işlerini koordine eden tek bir inşaat ortağı — 2002’den bu yana.',
    quote: 'Projenizi Görüşün',
    projects: 'Çalışmalarımızı Keşfedin',
    next: 'Projenizin kapsamını, konumunu ve ihtiyaçlarını ekibimizle paylaşın.',
    foundedLabel: 'KURULUŞ', founded: '2002',
    coverageLabel: 'HİZMET BÖLGESİ', coverage: 'Pakistan genelinde',
    ownerLabel: 'KURUCU YÖNETİMİNDE', owner: 'Abid Mughal',
    featured: 'ÖNE ÇIKAN PROJE', project: 'Naya Nazimabad',
    category: 'İnşaat projesi',
    detail: 'Proje fotoğraflarını ve kapsamlı inşaat portföyünü inceleyin.',
    view: 'Proje portföyünü görüntüle',
    caption: 'Naya Nazimabad · Şirket portföyünden fotoğraf',
    photoAlt: 'AL Mughal Associates portföyündeki Naya Nazimabad inşaat sahası',
    profile: 'Şirket profili',
  },
};

export function HomeHero({ language }: { language: 'en' | 'ur' | 'tr' }) {
  const text = copy[language];
  return <section className="hero home-hero hero-refined" aria-labelledby="home-hero-title">
    <div className="hero-visual">
      <img src="/images/profile-naya-nazimabad.jpg" alt={text.photoAlt}
        fetchPriority="high" decoding="async" width="1280" height="960" />
    </div>
    <div className="hero-editorial">
      <div className="hero-copy">
        <span className="eyebrow">{text.eyebrow}</span>
        <h1 id="home-hero-title">{text.headline}<span>{text.accent}</span></h1>
        <p>{text.description}</p>
        <div className="hero-actions">
          <a className="btn red" href="#contact">{text.quote}<span aria-hidden="true">↗</span></a>
          <LiquidLink className="btn outline" href="#projects">{text.projects}<span aria-hidden="true">↓</span></LiquidLink>
        </div>
        <p className="hero-next-step">{text.next}</p>
        <div className="hero-trust" aria-label={language === 'ur' ? 'کمپنی اور صلاحیتوں کا تعارف' : language === 'tr' ? 'Şirket ve uzmanlık alanları' : 'Company and capability overview'}>
          <div><small>{text.foundedLabel}</small><strong>{text.founded}</strong></div>
          <div><small>{text.coverageLabel}</small><strong>{text.coverage}</strong></div>
          <div><small>{text.ownerLabel}</small><strong>{text.owner}</strong></div>
        </div>
        <div className="hero-contact">
          <ContactLink href="tel:03332139559">☎ 03332139559</ContactLink>
          <ContactLink href="tel:03228272122">03228272122</ContactLink>
          <ContactLink href="mailto:mamughal70@gmail.com">✉ mamughal70@gmail.com</ContactLink>
        </div>
      </div>
      <aside className="hero-feature liquid-surface" aria-label={text.featured}>
        <GlassLayer />
        <small>{text.featured}</small>
        <h2>{text.project}</h2>
        <span className="hero-project-type">{text.category}</span>
        <p>{text.detail}</p>
        <a href="/profile.html#projects">{text.view}<span aria-hidden="true">↗</span></a>
      </aside>
    </div>
    <div className="hero-photo-note"><span>{text.caption}</span><a href="/profile.html">{text.profile} ↗</a></div>
  </section>;
}
