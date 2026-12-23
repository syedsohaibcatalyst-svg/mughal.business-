import { ProfileAlbum } from './components/ProfileAlbums';
import { Fragment, StrictMode, createElement, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ImmersiveProjects } from './components/ImmersiveProjects';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpDown, Blocks, Building2, Factory, Fence, Hammer, House, Route, Scale, Trees, Wrench, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import pageData from './content/pages.json';
import routes from './content/routes.json';
import siteMedia from './site-breakpoints.json';
import urduData from './content/urdu.json';
import turkishData from './content/turkish.json';
import { GlassCard, SpotlightCard } from './components/vendor';
import { GlassLayer, LiquidCard, LiquidGlassProvider, LiquidLink, LiquidSelect } from './components/liquid/LiquidGlass';
import { liquidProps } from './components/liquid/material';
import { HomeHero } from './components/HomeHero';
import { TurkiyeProperties } from './components/TurkiyeProperties';
import { featuredProjectHref, featuredProjects, featuredProjectSlug, perfectFoodsProjectCopy, projectCatalog } from './content/featured-projects';
import './style.css';
import './components/liquid/liquid.css';
import './navbar.css';
import './brand.css';
import './experience.css';
import './immersive.css';
import './mobile.css';
import './standalone-pages.css';
import { ContactLink, enquiryInstructions, HeroContactDock, WhatsAppChoices, whatsappContacts } from './components/ContactLink';
import { CompanyNavigation, RelationshipNavigation, relationshipSections } from './components/CompanyNavigation';
import './site-navigation.css';
import './content-presentation.css';
import './profile-theme.css';
import { useVisualMotion } from './components/useVisualMotion';
import { useHeroCamera } from './components/useHeroCamera';
import { ClientCarousel } from './components/ClientCarousel';
import { WhatsAppDock } from './components/ProjectOpportunities';

type ContentNode = string | { tag: string; attrs: Record<string, string | null>; children: ContentNode[] };
type Page = { main: ContentNode; footer: ContentNode; navigation: ContentNode; title: string };
type Language = 'en' | 'ur' | 'tr';
const pages = pageData as Record<'home' | 'profile', Page>;
const urdu: Record<string, string> = urduData;
const turkish: Record<string, string> = turkishData;
const clientLogoSources: Record<string, string> = {
  'images/client-imtiaz.jpg': '/images/client-imtiaz-logo.png',
  'images/client-perfect-foods-logo.jpg': '/images/client-perfect-foods-logo.webp',
};
const clientProjectLogos: Record<string, string> = {
  'images/client-naya-gate.jpg': '/images/client-naya-logo.png',
  'images/client-agp.jpg': '/images/client-agp-logo.png',
  'images/client-adamjee.jpg': '/images/client-adamjee-house-logo.png',
};
// Preserve bookmarks to the former combined portfolio.
if (/^\/projects(?:\.html)?\/?$/.test(location.pathname) &&
    /^#(?:turkiye(?:-.*)?|ready-to-move|under-construction|farmhouses|eyupsultan-.*|esenyurt-.*)$/.test(location.hash)) {
  history.replaceState(history.state, '', '/turkiye' + location.search + location.hash);
}
const routePath = window.location.pathname.replace(/\/$/, '').replace(/\.html$/, '') || '/';
const route = routes[routePath as keyof typeof routes] || routes['/'];
const isProfile = route.source === 'profile';
const page = isProfile ? pages.profile : pages.home;
const projectsOnly = route.section === 'projects';
const requestedProject = new URLSearchParams(window.location.search).get('project');
const selectedProject = projectsOnly ? projectCatalog.find(project => project.slug === requestedProject) : undefined;
const servicesOnly = route.section === 'services';
const siteLinks = [['/', 'Home'], ['/profile', 'Profile'], ['/services', 'Services'], ['/projects', 'Projects'], ['/turkiye', 'Türkiye'], ['/contact', 'Contact']] as const;
const serviceGroups = [
  { id: 'building-development', label: { en: 'Building & Development', ur: 'عمارتیں اور ترقیاتی کام', tr: 'Bina ve Geliştirme' }, titles: ['High-Rise Buildings', 'Factory Construction', 'Building Restoration', 'Development Work'] },
  { id: 'civil-public-spaces', label: { en: 'Civil Works & Public Spaces', ur: 'سول ورکس اور عوامی مقامات', tr: 'Altyapı ve Kamusal Alanlar' }, titles: ['Bridge Work', 'Road & Civil Works', 'Parks & Playgrounds', 'Paver Work', 'Landscape Work'] },
  { id: 'specialist-services', label: { en: 'Fabrication & Specialist Services', ur: 'فیبریکیشن اور خصوصی خدمات', tr: 'İmalat ve Uzmanlık Hizmetleri' }, titles: ['Fabrication Work', 'Entrance Gates', 'Fencing Work', 'MEP Work', 'MS Steel Shade Work', 'Lifting Equipment', 'Weighbridge Installation'] },
];
const workReferences: Record<string, string> = {
  'High-Rise Buildings': 'highrise', 'Factory Construction': 'factory', 'Bridge Work': 'fabrication',
  'Road & Civil Works': 'civil', 'Parks & Playgrounds': 'playground', 'Paver Work': 'pavers',
  'Landscape Work': 'landscape', 'Fabrication Work': 'fabrication',
};
const storyHeading = { en: 'Company Story', ur: 'کمپنی کی کہانی', tr: 'Şirketin Hikâyesi' };
const leadershipHeading = { en: 'Leadership', ur: 'قیادت', tr: 'Liderlik' };
const capabilitiesHeading = { en: 'Construction Capabilities', ur: 'تعمیراتی صلاحیتیں', tr: 'İnşaat Yetkinlikleri' };
const main = route.section && typeof page.main !== 'string'
  ? { ...page.main, attrs: { ...page.main.attrs, class: `standalone-page standalone-${route.section}` },
    children: page.main.children.filter(node => typeof node !== 'string' && node.attrs.id === route.section) }
  : page.main;
const mobileServices = matchMedia(siteMedia.mobile);
function subscribeToMobileServices(onChange: () => void) {
  mobileServices.addEventListener('change', onChange);
  return () => mobileServices.removeEventListener('change', onChange);
}
function ServiceLayout({ desktop, mobile }: { desktop: ReactNode; mobile: ReactNode }) {
  return useSyncExternalStore(subscribeToMobileServices, () => mobileServices.matches) ? mobile : desktop;
}
function publicHref(href: string, profileContext = isProfile) {
  if (href === 'index.html' || href === '/index.html') return '/';
  const legacy = href.match(/^(?:\/?profile\.html)(?:#([\w-]+))?$/);
  if (legacy) {
    const target = legacy[1];
    return target === 'services' ? '/services' : target === 'projects' ? '/projects'
      : target === 'contact' ? '/contact' : target ? `/profile#${target}` : '/profile';
  }
  if (profileContext && href.startsWith('#')) {
    const target = href.slice(1);
    if (target === 'company' && routePath !== '/profile') return '/profile';
    if (target === 'services' || target === 'projects' || target === 'contact') return `/${target}`;
  }
  return href;
}
if ('serviceWorker' in navigator && window.isSecureContext) {
  const registerWorker = () => navigator.serviceWorker.register('/sw.js').catch(() => undefined);
  const idleWindow = window as Window & { requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number };
  if (idleWindow.requestIdleCallback) idleWindow.requestIdleCallback(registerWorker, { timeout: 2500 });
  else setTimeout(registerWorker, 1200);
}
const translate = (text: string, language: Language) => {
  if (text === 'Profile') return { en: 'Profile', ur: 'پروفائل', tr: 'Profil' }[language];
  if (text === 'Türkiye') return language === 'ur' ? 'ترکیہ' : text;
  if (text === 'Türkiye Projects') return { en: text, ur: 'ترکیہ کے منصوبے', tr: 'Türkiye Projeleri' }[language];
  const key = text.replace(/\s+/g, ' ').trim();
  const translated = language === 'ur' ? urdu[key] : language === 'tr' ? turkish[key] : undefined;
  return translated ? text.replace(/\S[\s\S]*\S|\S/, translated) : text;
};

function contentText(node: ContentNode): string {
  return typeof node === 'string' ? node : node.children.map(contentText).join(' ');
}

function emphasizeCompany(text: string) {
  const companyName = /(AL Mughal Associates|ال مغل ایسوسی ایٹس)/gi;
  const normalized = text.replace(/\bAl Mughal Associates?\b/gi, match => match === match.toUpperCase() ? 'AL MUGHAL ASSOCIATES' : 'AL Mughal Associates');
  return normalized.split(companyName).map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part);
}

function serviceIconFor(node: ContentNode): LucideIcon {
  const text = contentText(node).toLowerCase();
  if (/mep|mechanical|electrical|plumbing/.test(text)) return Zap;
  if (/weighbridge/.test(text)) return Scale;
  if (/factory/.test(text)) return Factory;
  if (/paver|paving/.test(text)) return Blocks;
  if (/bridge|road|civil/.test(text)) return Route;
  if (/steel|fabrication|shade/.test(text)) return Hammer;
  if (/landscape|parks?|playground/.test(text)) return Trees;
  if (/restoration|jacketing/.test(text)) return House;
  if (/gates?|fencing/.test(text)) return Fence;
  if (/lift|installation|specialist/.test(text)) return ArrowUpDown;
  return Building2;
}

const servicePhotography = [
  [/high.rise|building construction/i, new URL('./gallery-preview/media/profile-naya-nazimabad.webp', import.meta.url).href],
  [/factory/i, new URL('./gallery-preview/media/project-factory.webp', import.meta.url).href],
  [/fabrication|steel/i, new URL('./gallery-preview/media/project-fabrication.webp', import.meta.url).href],
  [/landscap|park|playground/i, new URL('./gallery-preview/media/project-landscape.webp', import.meta.url).href],
  [/paver|paving/i, new URL('./gallery-preview/media/project-pavers.webp', import.meta.url).href],
  [/bridge|road|civil/i, new URL('./gallery-preview/media/project-civil.webp', import.meta.url).href],
] as const;

// Render preserved semantic content as React elements, not injected HTML.
function ProjectIndex({ language, compact = false }: { language: Language; compact?: boolean }) {
  const links = (projects: typeof projectCatalog) => <ul className="project-index-links">
    {projects.map(project => <li key={project.slug}><a href={featuredProjectHref(project.slug)}>
      {project.localized?.title[language] || translate(project.title, language)} <span aria-hidden="true">↗</span>
    </a></li>)}
  </ul>;
  if (compact) return links(featuredProjects);
  return <section id="all-projects" className="project-index" aria-labelledby="all-projects-title">
    <h2 id="all-projects-title">{{ en: 'All Projects', ur: 'تمام منصوبے', tr: 'Tüm Projeler' }[language]}</h2>
    <div className="project-index-groups">
      <div><h3>{{ en: 'Named Projects', ur: 'نامزد منصوبے', tr: 'Adlandırılmış Projeler' }[language]}</h3>{links(projectCatalog.filter(project => project.named))}</div>
      <div><h3>{{ en: 'Types of Work', ur: 'کام کی اقسام', tr: 'İş Türleri' }[language]}</h3>{links(projectCatalog.filter(project => !project.named))}</div>
    </div>
  </section>;
}

function Content({ node, language, navigation = false, serviceIcon, quoted = false }: { node: ContentNode; language: Language; navigation?: boolean; serviceIcon?: LucideIcon; quoted?: boolean }): ReactNode {
  if (typeof node === 'string') {
    if (!isProfile && node === 'WHAT WE DO') return { en: 'Selected Services', ur: 'منتخب خدمات', tr: 'Seçili Hizmetler' }[language];
    if (!isProfile && node === 'Explore our main areas of work. The complete capability list is available in our company profile.') return {
      en: 'Explore our main areas of work and browse the full list on the Services page.',
      ur: 'ہمارے اہم شعبے دیکھیں اور خدمات کے صفحے پر مکمل فہرست ملاحظہ کریں۔',
      tr: 'Başlıca çalışma alanlarımızı keşfedin ve tam listeyi Hizmetler sayfasında görün.',
    }[language];
    const localized = translate(node, language);
    return emphasizeCompany(localized);
  }
  const props: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(node.attrs)) {
    if (name.startsWith('on')) continue;
    props[name === 'class' ? 'className' : name === 'tabindex' ? 'tabIndex' : name] =
      name === 'alt' || name === 'aria-label' ? translate(value || '', language) : value;
  }
  if (node.tag === 'main') props.tabIndex = -1;
  if (node.tag === 'img') {
    const source = String(props.src).replace(/^\//, '');
    props.src = clientLogoSources[source] || `/${source}`;
    if (source === 'images/ceo-abid-mughal.jpg') {
      props.src = '/images/abid-mughal-leadership.webp';
      props.width = 1057;
      props.height = 1440;
    }
    const imagePath = String(props.src);
    if (imagePath.includes('/client-')) {
      const isPhoto = /client-(naya-gate|mehran|monument|agp|adamjee)\.jpg$/.test(imagePath);
      const logoVariant = imagePath.endsWith('client-mehran-logo.jpg') ? ' client-brand-logo--mehran' :
        imagePath.endsWith('client-imtiaz-logo.png') ? ' client-brand-logo--imtiaz' :
        imagePath.endsWith('client-perfect-foods-logo.webp') ? ' client-brand-logo--foods' : '';
      props.className = `${String(props.className || '')} ${isPhoto ? 'client-project-photo' : `client-brand-logo${logoVariant}`}`.trim();
    }
    props.loading = String(props.src).includes('profile-company-building') ? 'eager' : 'lazy';
    props.decoding = 'async';
    if (props.loading === 'eager') props.fetchPriority = 'high';
  }
  if (node.tag === 'a') {
    const href = String(props.href || '');
    // Root-relative legacy links also work from the /profile/ route alias.
    props.href = publicHref(href);
    if (/^(tel:|mailto:)/.test(href)) props.dir = 'ltr';
  }
  if (node.tag === 'main') props.id = 'main-content';
  const classes = String(props.className || '').split(' ');
  if (!isProfile && node.tag === 'a' && node.attrs.href === 'profile.html#services') {
    return <LiquidLink {...props} href="/services">{{ en: 'View All Services ↗', ur: 'تمام خدمات دیکھیں ↗', tr: 'Tüm Hizmetleri Görün ↗' }[language]}</LiquidLink>;
  }
  if (classes.includes('footer-links')) return <nav {...props} aria-label={{
    en: 'Footer navigation', ur: 'فوٹر کے روابط', tr: 'Alt gezinme',
  }[language]}>
    {siteLinks.map(([href, label]) => <a key={href} href={href}>{translate(label, language)}</a>)}
  </nav>;
  if (classes.includes('home-hero')) return <HomeHero language={language} />;
  const cardIcon = classes.includes('service-card') || classes.includes('expertise-card') ? serviceIconFor(node) : serviceIcon;
  if (classes.includes('service-icon') || classes.includes('expertise-icon')) {
    const Icon = serviceIcon || Building2;
    return <span {...props} aria-hidden="true"><Icon size={23} strokeWidth={1.7} /></span>;
  }
  if (node.tag === 'a' && /^(tel:|mailto:)/.test(String(props.href))) {
    const label = node.children.every(child => typeof child === 'string') ? node.children.map(child => translate(child as string, language)).join('') : null;
    return createElement(ContactLink, { ...props, language }, label ?? node.children.map((child, index) => <Content key={index} node={child} language={language} />));
  }
  const children = node.children.map((child, index) => <Content key={index} node={child} language={language} navigation={navigation || node.tag === 'nav'} serviceIcon={cardIcon} quoted={quoted || node.attrs.id === 'leadership'} />);
  if (node.tag === 'main' && !isProfile) return <main {...props}><HomeHero language={language} /></main>;
  if (node.tag === 'main' && route.section === 'turkiye') return <main {...props}><TurkiyeProperties language={language} /></main>;
  if (node.tag === 'main' && selectedProject) return <main {...props}>
    <section id="project-detail" className="section featured-project-detail" aria-labelledby="featured-project-title">
      <a className="featured-project-back" href={`/projects?slide=${selectedProject.slug}#pakistan-projects`}>← {{ en: 'Back to portfolio', ur: 'پورٹ فولیو پر واپس جائیں', tr: 'Portföye dönün' }[language]}</a>
      <div className="featured-project-detail-grid">
        <div>
          <small>{translate(selectedProject.status || selectedProject.category, language)}</small>
          <h1 id="featured-project-title">{selectedProject.localized?.title[language] || translate(selectedProject.title, language)}</h1>
          {selectedProject.description && <p>{selectedProject.localized?.description[language] || translate(selectedProject.description, language)}</p>}
        </div>
        <img src={selectedProject.src} alt={translate(selectedProject.alt, language)} fetchPriority="high" />
      </div>
    </section>
  </main>;
  if (routePath === '/profile' && node.tag === 'section') {
    const id = node.attrs.id;
    if (id === 'clients' || id === 'partners' || id === 'architects')
      return <section {...props}>{children}<ProfileAlbum album={id} language={language} /></section>;
    if (id === 'projects') return <section {...props}>{children}
      <ProfileAlbum album="buildings" language={language} />
      <ProfileAlbum album="infrastructure" language={language} />
      <ProfileAlbum album="installations" language={language} />
    </section>;
  }
  if (node.tag === 'main' && routePath === '/profile') {
    const related = (child: ContentNode) => typeof child !== 'string' && relationshipSections.some(section => section.id === child.attrs.id);
    return <main {...props} className="company-page">
      {node.children.map((child, index) => {
        if (typeof child === 'string') return children[index];
        if (child.attrs.id === 'contact') return null;
        if (child.attrs.id === 'company') return <Fragment key={index}><CompanyNavigation language={language} />{children[index]}</Fragment>;
        if (child.attrs.id === 'clients') return <section key={index} id="relationships" aria-labelledby="relationships-title">
          <RelationshipNavigation language={language} />
          {children.filter((_, position) => related(node.children[position]))}
        </section>;
        return related(child) ? null : children[index];
      })}
    </main>;
  }
  if (servicesOnly && classes.includes('expertise-grid')) {
    const titles = node.children.map(child => {
      const heading = typeof child !== 'string' && child.children.find(item => typeof item !== 'string' && item.tag === 'h3');
      return heading ? contentText(heading).trim() : '';
    });
    const other = children.filter((_, index) => !serviceGroups.some(group => group.titles.includes(titles[index])));
    return <>
      <nav className="service-category-index" aria-label={capabilitiesHeading[language]}>
        {serviceGroups.map(group => <a href={`#${group.id}`} key={group.id}>{group.label[language]}</a>)}
      </nav>
      {serviceGroups.map(group => <section id={group.id} key={group.id} className="service-group">
        <h2>{group.label[language]}</h2>
        <div {...props}>{children.filter((_, index) => group.titles.includes(titles[index]))}</div>
      </section>)}
      {other.length > 0 && <div {...props}>{other}</div>}
      <a className="btn red service-enquiry" href="/contact">{translate('Contact', language)}</a>
    </>;
  }
  if (classes.includes('hero-contact')) return <HeroContactDock language={language}>
    {whatsappContacts.map(({ number }) => <ContactLink key={number} href={`tel:${number}`} language={language}>{number}</ContactLink>)}
    {node.children.map((child, index) => typeof child !== 'string' && child.attrs.href?.startsWith('tel:') ? null : children[index])}
  </HeroContactDock>;
  if (routePath === '/profile' && classes.includes('profile-story-grid')) return <>
    <div {...props}>{children}</div>
    <div className="profile-approach">
      <article><h3>{{ en: 'Connecting communities', ur: 'آبادیوں کے درمیان رابطہ', tr: 'Toplumları birbirine bağlamak' }[language]}</h3>
      <p>{{ en: 'Our bridge and infrastructure work connects communities. We focus on durable structures, responsible use of materials and the needs of the people who use them.', ur: 'ہمارے پل اور بنیادی ڈھانچے کے منصوبے آبادیوں کو ملاتے ہیں۔ ہم پائیدار تعمیر، وسائل کے ذمہ دارانہ استعمال اور لوگوں کی ضروریات کو اہمیت دیتے ہیں۔', tr: 'Köprü ve altyapı çalışmalarımız toplumları birbirine bağlar. Dayanıklı yapılara, malzemelerin sorumlu kullanımına ve kullanıcıların ihtiyaçlarına odaklanırız.' }[language]}</p></article>
      <article><h3>{{ en: 'Experience on site', ur: 'تعمیراتی تجربہ', tr: 'Şantiye deneyimi' }[language]}</h3>
      <p>{{ en: 'Under Abid Mughal’s leadership, our team draws on lessons from previous builds and relationships with clients and partners to plan each project around its site and purpose.', ur: 'عابد مغل کی قیادت میں ہماری ٹیم ہر منصوبے کی جگہ اور مقصد کے مطابق منصوبہ بندی کرتی ہے۔ اس میں سابقہ تجربے اور کلائنٹس اور شراکت داروں سے حاصل ہونے والی رہنمائی کو شامل کیا جاتا ہے۔', tr: 'Abid Mughal liderliğinde ekibimiz, geçmiş projelerden edindiği deneyim ve iş ortaklarıyla kurduğu ilişkiler sayesinde her işi sahanın koşullarına ve projenin amacına göre planlar.' }[language]}</p></article>
    </div>
  </>;
  if (classes.includes('copy')) {
    const paragraphs = node.children.map((child, index) => typeof child !== 'string' && child.tag === 'p' ? index : -1).filter(index => index >= 0);
    if (quoted && paragraphs.length) {
      const first = paragraphs[0];
      const end = paragraphs[paragraphs.length - 1] + 1;
      return <div {...props}>
        {children.slice(0, first)}
        <figure className="leadership-letter">
          <figcaption>{{ en: 'From the company profile', ur: 'کمپنی پروفائل سے', tr: 'Şirket profilinden' }[language]}</figcaption>
          <blockquote>{children[first]}
            <ServiceLayout desktop={children.slice(first + 1, end)} mobile={<details className="mobile-copy">
              <summary>
                <span className="read-more">{{ en: 'Read more', ur: 'مزید پڑھیں', tr: 'Devamını oku' }[language]}</span>
                <span className="read-less">{{ en: 'Read less', ur: 'کم دکھائیں', tr: 'Daha az göster' }[language]}</span>
              </summary>
              {children.slice(first + 1, end)}
            </details>} />
          </blockquote>
        </figure>
        {children.slice(end)}
      </div>;
    }
    if (paragraphs.length > 2) {
      const start = paragraphs[1];
      const end = paragraphs[paragraphs.length - 1] + 1;
      return <div {...props}>
        {children.slice(0, start)}
        <div className="desktop-copy">{children.slice(start, end)}</div>
        <details className="mobile-only mobile-copy">
          <summary>
            <span className="read-more">{{ en: 'Read more', ur: 'مزید پڑھیں', tr: 'Devamını oku' }[language]}</span>
            <span className="read-less">{{ en: 'Read less', ur: 'کم دکھائیں', tr: 'Daha az göster' }[language]}</span>
          </summary>
          {children.slice(start, end)}
        </details>
        {children.slice(end)}
      </div>;
    }
  }
  if (classes.includes('contact-buttons')) {
    return <div {...props}>
      {whatsappContacts.map(({ number }) => <ContactLink key={number} href={`tel:${number}`} language={language}>{number}</ContactLink>)}
      {node.children.map((child, index) => typeof child !== 'string' && child.attrs.href?.startsWith('tel:') ? null : children[index])}
      <WhatsAppChoices language={language} />
    </div>;
  }
  if (classes.includes('footer-brand')) {
    return <div {...props}>
      <img src="/images/company-mark-trimmed.png" alt="" width="108" height="54" loading="lazy" />
      <span><strong>{children}</strong></span>
    </div>;
  }
  if (classes.includes('leader-photo')) {
    return <figure className="leader-photo-stack">
      <div {...props}>{children[0]}</div>
      <figcaption>{children[1]}</figcaption>
    </figure>;
  }
  if (classes.includes('client-feature-grid')) {
    const logos: ReactNode[] = [], references: ReactNode[] = [];
    node.children.forEach((card, index) => {
      if (typeof card === 'string') return;
      const photo = card.children.find(child => typeof child !== 'string' && child.tag === 'img');
      const src = typeof photo === 'object' ? photo.attrs.src || '' : '';
      const logo = clientProjectLogos[src] || clientLogoSources[src] || (src.includes('mehran-logo') ? '/' + src : '');
      if (logo) logos.push(<div className="relationship-logo" key={src}><img src={logo} alt={translate(contentText(card.children.at(-1) || ''), language)} loading="lazy" /></div>);
      if (!logo || clientProjectLogos[src]) references.push(children[index]);
    });
    return <div className="relationship-rows">
      <section aria-labelledby="relationship-logos-title">
        <h3 id="relationship-logos-title">{{ en: 'Client Logos', ur: 'کلائنٹس کے لوگو', tr: 'Müşteri Logoları' }[language]}</h3>
        <ClientCarousel language={language}>{logos}</ClientCarousel>
      </section>
      <section aria-labelledby="relationship-photos-title">
        <h3 id="relationship-photos-title">{{ en: 'Project References', ur: 'منصوبوں کے حوالہ جات', tr: 'Proje Referansları' }[language]}</h3>
        <div className="relationship-references" tabIndex={0} role="region" aria-labelledby="relationship-photos-title">{references}</div>
      </section>
    </div>;
  }
  if (classes.includes('client-feature')) {
    const photo = node.children.find((child): child is Exclude<ContentNode, string> => typeof child !== 'string' && child.tag === 'img');
    const unnamed = photo?.attrs.src === 'images/client-monument.jpg';
    return createElement('article', props, <div className="client-feature-media">{children[0]}</div>,
      unnamed ? <h4 className="unnamed-reference">{{ en: 'Unnamed project reference', ur: 'نام کے بغیر منصوبے کا حوالہ', tr: 'Adsız Proje Referansı' }[language]}</h4>
        : <h4>{translate(contentText(node.children.at(-1) || ''), language)}</h4>);
  }
  // Reserve refractive controls for secondary actions. Navigation, contact links
  // and the solid brand-gold primary CTA do not need nested glass surfaces.
  if (node.tag === 'a' && classes.includes('btn') && !classes.includes('red')) {
    return createElement(LiquidLink, props, ...children);
  }
  if (classes.includes('project-card') || classes.includes('portfolio-card')) {
    const photo = node.children.find(child => typeof child !== 'string' && child.tag === 'img');
    const slug = typeof photo === 'object' && featuredProjectSlug(photo.attrs.src || '');
    if (slug) return <LiquidCard {...props} as="article">
      <a className="featured-card-link" href={featuredProjectHref(slug)}>{children}</a>
    </LiquidCard>;
    if (contentText(node).includes('Perfect Foods Head Office')) {
      const overlay = node.children[1];
      if (typeof overlay === 'object') return <LiquidCard {...props} as="article">
        {children[0]}
        <div className={overlay.attrs.class || 'portfolio-overlay'}>
          {overlay.children.filter(child => typeof child === 'object' && child.tag === 'span').map((child, index) => <Content key={index} node={child} language={language} />)}
          <h3>{perfectFoodsProjectCopy.title[language]}</h3>
          <p>{perfectFoodsProjectCopy.description[language]}</p>
        </div>
      </LiquidCard>;
    }
    return createElement(LiquidCard, { ...props, as: 'article' }, ...children);
  }
  if (classes.includes('service-card') || classes.includes('expertise-card')) {
    const MobileIcon = cardIcon || Building2;
    const title = node.children.find(child => typeof child !== 'string' && child.tag === 'h3');
    const photo = title && servicePhotography.find(([pattern]) => pattern.test(contentText(title)))?.[1];
    const description = node.children.find(child => typeof child !== 'string' && child.tag === 'p');
    const reference = servicesOnly && title && projectCatalog.find(project => project.slug === workReferences[contentText(title).trim()]);
    const workLink = reference && <a className="service-work-link" href={featuredProjectHref(reference.slug)}>
      {{ en: 'Related work', ur: 'متعلقہ کام', tr: 'İlgili çalışma' }[language]} <span aria-hidden="true">↗</span>
    </a>;
    return <SpotlightCard className={`${props.className} glass`}>
      {photo && <img className="service-photo" src={photo} alt="" loading="lazy" decoding="async" />}
      <ServiceLayout desktop={<article>{children}{workLink}</article>} mobile={title && description ? <details className="mobile-service">
        <summary><span><MobileIcon size={20} aria-hidden="true" />{translate(contentText(title), language)}</span></summary>
        <Content node={description} language={language} />
        {workLink}
      </details> : <article>{children}</article>} />
    </SpotlightCard>;
  }
  if (classes.includes('project-grid') || classes.includes('portfolio-grid')) {
    if (!projectsOnly) return <div {...props} className="portfolio-grid profile-portfolio">{children}</div>;
    return <ImmersiveProjects language={language} showGallery={projectsOnly}>
      <ProjectIndex language={language} />
    </ImmersiveProjects>;
  }
  if (classes.includes('contact-band')) {
    return <section id={String(props.id)} className="contact-section">
      <GlassCard className="contact-band" gradient>
        {children.map((child, index) => index === 0 ? <div key={index}>{child}<p className="contact-enquiry-hint">{enquiryInstructions[language]}</p></div> : child)}
      </GlassCard>
    </section>;
  }
  if (node.tag === 'h1' && /^AL Mughal\s+Associates$/i.test(contentText(node).trim())) {
    return <h1 {...props}><strong>{children}</strong></h1>;
  }
  if (node.tag === 'h2') {
    const heading = contentText(node).replace(/\s+/g, ' ').trim();
    if (heading === "Let's Build the Future Together") {
      const ContactHeading = route.section === 'contact' ? 'h1' : 'h2';
      return <ContactHeading {...props}>{{ en: 'Discuss Your Construction Project', ur: 'اپنے تعمیراتی منصوبے پر بات کریں', tr: 'İnşaat Projenizi Görüşelim' }[language]}</ContactHeading>;
    }
    if (heading === 'Building Tomorrow: Where Experience Meets Excellence') return <h2 {...props}>{storyHeading[language]}</h2>;
    if (heading === 'Leadership with Vision & Integrity') return <h2 {...props}>{leadershipHeading[language]}</h2>;
    if (servicesOnly && heading === 'Services & Areas of Expertise') return <h1 {...props}>{capabilitiesHeading[language]}</h1>;
  }
  return createElement(route.section && node.tag === 'h2' ? 'h1' : node.tag, props, ...(node.tag === 'img' || node.tag === 'br' ? [] : children));
}

function Header({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(window.scrollY > 40);
  const ref = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const scroll = () => setCompact(window.scrollY > 40);
    let frame = 0;
    const adapt = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const header = ref.current;
        if (!header) return;
        const rect = header.getBoundingClientRect();
        const section = document.elementsFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2)
          .filter(element => !header.contains(element))
          .map(element => element.closest('.turkiye-hero,.immersive-portfolio,.international-stage,.logo-tile,.client-feature,main section,footer'))
          .find(Boolean);
        let surface: Element | null = section || document.body;
        let color = '';
        while (surface) {
          color = getComputedStyle(surface).backgroundColor;
          if (color !== 'rgba(0, 0, 0, 0)' && color !== 'transparent') break;
          surface = surface.parentElement;
        }
        const rgb = color.match(/[\d.]+/g)?.map(Number) || [244, 242, 237];
        header.dataset.tone = (rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722) > 150 ? 'light' : 'dark';
      });
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && buttonRef.current?.getAttribute('aria-expanded') === 'true') {
        setOpen(false); buttonRef.current.focus();
      }
    };
    const outside = (event: Event) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const media = window.matchMedia(siteMedia.drawer);
    const resize = () => setOpen(false);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('scroll', adapt, { passive: true });
    window.addEventListener('resize', adapt);
    adapt();
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    media.addEventListener('change', resize);
    return () => {
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('scroll', adapt);
      window.removeEventListener('resize', adapt);
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      media.removeEventListener('change', resize);
    };
  }, []);
  const label = translate(open ? 'Close menu' : 'Open menu', language);
  return <header ref={ref} {...liquidProps({ role: 'bar', material: 'clear', webgl: false }, { className: `navbar glass liquid-surface ${compact ? 'is-compact' : ''} ${open ? 'menu-open' : ''}` })}>
    <GlassLayer />
    <a className="brand" href="/"><img src="/images/company-mark-trimmed.png" width="108" height="54" alt={translate('AL Mughal Associates logo', language)} /></a>
    <button ref={buttonRef} className="menu-toggle" aria-label={label} aria-controls="navigation-panel" aria-expanded={open} onClick={() => setOpen(!open)}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
      </svg>
    </button>
    <div id="navigation-panel" className="nav-panel liquid-surface" onClick={event => {
      if ((event.target as HTMLElement).closest('a')) { setOpen(false); if (open) buttonRef.current?.focus(); }
    }}>
      <GlassLayer />
      <nav className="nav-links" aria-label={translate('Main navigation', language)}>
        {siteLinks.map(([href, label]) => <a key={href} href={href} className={routePath === href ? 'is-active' : undefined}
          aria-current={routePath === href ? 'page' : undefined}>{translate(label, language)}</a>)}
      </nav>
      <div className="nav-actions">
        <div className="desktop-language"><LiquidSelect label={translate('Choose language', language)} value={language} onChange={setLanguage} compact /></div>
        <div className="mobile-only mobile-languages" role="group" aria-label={translate('Choose language', language)}>
          {(['en', 'ur', 'tr'] as const).map((option, index) => <button type="button" key={option} lang={option} aria-pressed={language === option} onClick={() => setLanguage(option)}>{['English', 'اردو', 'Türkçe'][index]}</button>)}
        </div>
      </div>
    </div>
  </header>;
}

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try { const saved = localStorage.getItem('al-mughal-language'); return saved === 'ur' || saved === 'tr' ? saved : 'en'; } catch { return 'en'; }
  });
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
    document.title = `${selectedProject?.localized?.title[language] || translate(selectedProject?.title || route.title, language)} | ${language === 'ur' ? 'ال مغل ایسوسی ایٹس' : 'AL Mughal Associates'}`;
    try { localStorage.setItem('al-mughal-language', language); } catch { /* Optional browser storage. */ }
  }, [language]);
  useEffect(() => {
    document.body.classList.toggle('profile-page', isProfile);
  }, []);
  useEffect(() => {
    // React creates anchors after the initial document navigation.
    if (!window.location.hash) return;
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (!target) return;
    let frame = 0;
    let correctionFrame = 0;
    let cancelled = false;
    let aligned = false;
    const root = document.getElementById('root');
    const rootObserver = root && typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
        if (!aligned || cancelled) return;
        cancelAnimationFrame(correctionFrame);
        correctionFrame = requestAnimationFrame(correctOffset);
      })
      : undefined;
    if (root) rootObserver?.observe(root);
    const correctOffset = () => {
      if (cancelled) return;
      const offset = (Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0)
        + (Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
      const delta = target.getBoundingClientRect().top - offset;
      if (Math.abs(delta) > 2) window.scrollBy({ top: delta, behavior: 'instant' });
    };
    const cancelForUserInput = () => {
      cancelled = true;
      rootObserver?.disconnect();
    };
    const align = () => {
      if (cancelled) return;
      frame = requestAnimationFrame(() => {
        // Initial deep links should settle at the sticky-header offset once fonts
        // are ready. In-page anchor clicks remain smoothly animated by CSS.
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
        aligned = true;
        correctionFrame = requestAnimationFrame(correctOffset);
      });
    };
    const fontsReady = document.fonts?.ready;
    if (fontsReady) void fontsReady.then(align); else align();
    const inputOptions = { passive: true };
    window.addEventListener('wheel', cancelForUserInput, inputOptions);
    window.addEventListener('touchstart', cancelForUserInput, inputOptions);
    window.addEventListener('pointerdown', cancelForUserInput, inputOptions);
    window.addEventListener('keydown', cancelForUserInput);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(correctionFrame);
      rootObserver?.disconnect();
      window.removeEventListener('wheel', cancelForUserInput);
      window.removeEventListener('touchstart', cancelForUserInput);
      window.removeEventListener('pointerdown', cancelForUserInput);
      window.removeEventListener('keydown', cancelForUserInput);
    };
  }, []);
  useVisualMotion(language);
  useHeroCamera();
  return <>
    <a href="#main-content" className="skip-link">{translate('Skip to content', language)}</a>
    <Header language={language} setLanguage={setLanguage} />
    <Content node={main} language={language} />
    <Content node={page.footer} language={language} />
    <WhatsAppDock language={language} />
  </>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><LiquidGlassProvider><App /></LiquidGlassProvider></StrictMode>);
