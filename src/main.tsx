import { StrictMode, createElement, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpDown, Blocks, Building2, Factory, Fence, Hammer, House, Route, Scale, Trees, Wrench, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import pageData from './content/pages.json';
import urduData from './content/urdu.json';
import turkishData from './content/turkish.json';
import { BentoGrid, GlassCard, SpotlightCard } from './components/vendor';
import { GlassLayer, LiquidCard, LiquidGlassProvider, LiquidLink, LiquidSelect } from './components/liquid/LiquidGlass';
import { liquidProps } from './components/liquid/material';
import { HomeHero } from './components/HomeHero';
import './style.css';
import './components/liquid/liquid.css';
import './navbar.css';
import './brand.css';
import './experience.css';
import { ContactLink } from './components/ContactLink';
import { useVisualMotion } from './components/useVisualMotion';
import { ClientCarousel } from './components/ClientCarousel';
import { ProjectOpportunities, WhatsAppDock } from './components/ProjectOpportunities';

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
const routePath = window.location.pathname.replace(/\/$/, '') || '/';
const isProfile = routePath === '/profile' || routePath === '/company' || routePath === '/services' || routePath === '/projects' || routePath === '/contact';
const routeTargets: Record<string, string> = { '/services': 'services', '/projects': 'projects', '/contact': 'contact' };
const page = isProfile ? pages.profile : pages.home;
function publicHref(href: string, profileContext = isProfile) {
  if (href === 'index.html' || href === '/index.html') return '/';
  const legacy = href.match(/^(?:\/?profile\.html)(?:#([\w-]+))?$/);
  if (legacy) {
    const target = legacy[1];
    return target === 'services' ? '/services' : target === 'projects' ? '/projects'
      : target === 'contact' ? '/contact' : target ? `/company#${target}` : '/company';
  }
  if (profileContext && href.startsWith('#')) {
    const target = href.slice(1);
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
  const key = text.replace(/\s+/g, ' ').trim();
  const translated = language === 'ur' ? urdu[key] : language === 'tr' ? turkish[key] : undefined;
  return translated ? text.replace(/\S[\s\S]*\S|\S/, translated) : text;
};

function contentText(node: ContentNode): string {
  return typeof node === 'string' ? node : node.children.map(contentText).join(' ');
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

// Render preserved semantic content as React elements, not injected HTML.
function Content({ node, language, navigation = false, serviceIcon }: { node: ContentNode; language: Language; navigation?: boolean; serviceIcon?: LucideIcon }): ReactNode {
  if (typeof node === 'string') return translate(node, language);
  const props: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(node.attrs)) {
    if (name.startsWith('on')) continue;
    props[name === 'class' ? 'className' : name === 'tabindex' ? 'tabIndex' : name] =
      name === 'alt' || name === 'aria-label' ? translate(value || '', language) : value;
  }
  if (node.tag === 'img') {
    const source = String(props.src).replace(/^\//, '');
    props.src = clientLogoSources[source] || `/${source}`;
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
  if (classes.includes('home-hero')) return <HomeHero language={language} />;
  const cardIcon = classes.includes('service-card') || classes.includes('expertise-card') ? serviceIconFor(node) : serviceIcon;
  if (classes.includes('service-icon') || classes.includes('expertise-icon')) {
    const Icon = serviceIcon || Building2;
    return <span {...props} aria-hidden="true"><Icon size={23} strokeWidth={1.7} /></span>;
  }
  if (node.tag === 'a' && /^(tel:|mailto:)/.test(String(props.href))) {
    const label = node.children.every(child => typeof child === 'string') ? node.children.map(child => translate(child as string, language)).join('') : null;
    return createElement(ContactLink, props, label ?? node.children.map((child, index) => <Content key={index} node={child} language={language} />));
  }
  const children = node.children.map((child, index) => <Content key={index} node={child} language={language} navigation={navigation || node.tag === 'nav'} serviceIcon={cardIcon} />);
  if (classes.includes('client-feature-grid')) return <ClientCarousel language={language}>{children}</ClientCarousel>;
  if (classes.includes('client-feature')) {
    const photo = node.children.find((child): child is Exclude<ContentNode, string> => typeof child !== 'string' && child.tag === 'img');
    const logo = photo ? clientProjectLogos[String(photo.attrs.src || '')] : undefined;
    const media = createElement('div', { className: 'client-feature-media' }, children[0], logo && createElement('img', {
      className: 'client-feature-logo', src: logo, alt: '', 'aria-hidden': true, loading: 'lazy', decoding: 'async', draggable: false,
    }));
    return createElement('article', props, media, ...children.slice(1));
  }
  // Reserve refractive controls for secondary actions. Navigation, contact links
  // and the solid brand-gold primary CTA do not need nested glass surfaces.
  if (node.tag === 'a' && classes.includes('btn') && !classes.includes('red')) {
    return createElement(LiquidLink, props, ...children);
  }
  if (classes.includes('project-card') || classes.includes('portfolio-card')) {
    return createElement(LiquidCard, { ...props, as: 'article' }, ...children);
  }
  if (classes.includes('service-card') || classes.includes('expertise-card')) {
    return <SpotlightCard className={`${props.className} glass`}>
      <article>{children}</article>
    </SpotlightCard>;
  }
  if (classes.includes('project-grid') || classes.includes('portfolio-grid')) {
    return <BentoGrid className={String(props.className)}>{children}<ProjectOpportunities language={language} /></BentoGrid>;
  }
  if (classes.includes('contact-band')) {
    return <section id={String(props.id)} className="contact-section">
      <GlassCard className="contact-band" gradient>{children}</GlassCard>
    </section>;
  }
  return createElement(node.tag, props, ...(node.tag === 'img' || node.tag === 'br' ? [] : children));
}

function Header({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(window.scrollY > 40);
  const [activeSection, setActiveSection] = useState(isProfile ? 'company' : 'home');
  const ref = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const links = (typeof page.navigation === 'string' ? [] : page.navigation.children)
    .filter((node): node is Exclude<ContentNode, string> => typeof node !== 'string' && node.tag === 'a');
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
          .filter(element => !header.contains(element)).map(element => element.closest('.logo-tile,.client-feature,main section')).find(Boolean);
        let surface: Element | null = section || document.body;
        let color = '';
        while (surface) {
          color = getComputedStyle(surface).backgroundColor;
          if (color !== 'rgba(0, 0, 0, 0)' && color !== 'transparent') break;
          surface = surface.parentElement;
        }
        const rgb = color.match(/[\d.]+/g)?.map(Number) || [244, 242, 237];
        header.dataset.tone = (rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722) > 150 ? 'light' : 'dark';
        // Follow the section beneath the floating header without changing the URL.
        let current = isProfile ? 'company' : 'home';
        for (const anchor of header.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]')) {
          const id = anchor.getAttribute('href')!.slice(1);
          const target = document.getElementById(id);
          if (target && target.getBoundingClientRect().top <= rect.bottom + 32) current = id;
        }
        // The final contact section can be too short to reach the header line.
        if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2) current = 'contact';
        setActiveSection(current);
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
    const media = window.matchMedia('(max-width: 1180px)');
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
    <a className="brand" href="/"><img src="/images/company-mark-navbar.png" width="108" height="54" alt={translate('AL Mughal Associates logo', language)} />
      <span>AL MUGHAL <b>ASSOCIATES</b></span></a>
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
        {links.map(node => {
          const original = node.attrs.href || '#';
          const profileRoutes: Record<string, string> = { '#company': '/company', '#leadership': '/company#leadership', '#services': '/services', '#projects': '/projects', '#clients': '/company#clients', '#contact': '/contact' };
          const href = isProfile ? (profileRoutes[original] || publicHref(original)) : publicHref(original, false);
          const section = original.startsWith('#') ? original.slice(1) : original.startsWith('index.html') ? 'home' : 'company';
          const active = section === activeSection;
          return <a key={original} href={href} className={active ? 'is-active' : undefined}
            aria-current={active ? (section === 'home' ? 'page' : 'location') : undefined}>
            {node.children.map((child, index) => <Content key={index} node={child} language={language} />)}
          </a>;
        })}
      </nav>
      <div className="nav-actions">
        <a className="quote-cta" href={isProfile ? '/contact' : '#contact'}>{translate('Request a Quote', language)}</a>
        <LiquidSelect label={translate('Choose language', language)} value={language} onChange={setLanguage} compact />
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
    document.title = language === 'en' ? page.title : language === 'ur'
      ? `${isProfile ? 'کمپنی پروفائل' : 'ہوم'} | ال مغل ایسوسی ایٹس`
      : `${isProfile ? 'Şirket Profili' : 'Ana Sayfa'} | AL Mughal Associates`;
    try { localStorage.setItem('al-mughal-language', language); } catch { /* Optional browser storage. */ }
  }, [language]);
  useEffect(() => {
    document.body.classList.toggle('profile-page', isProfile);
  }, []);
  useEffect(() => {
    // React creates anchors after the initial document navigation.
    if (!window.location.hash && !routeTargets[routePath]) return;
    const hashTarget = window.location.hash ? decodeURIComponent(window.location.hash.slice(1)) : '';
    const target = document.getElementById(hashTarget || routeTargets[routePath] || '');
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
      const offset = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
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
  return <>
    <a href="#main-content" className="skip-link">{translate('Skip to content', language)}</a>
    <Header language={language} setLanguage={setLanguage} />
    <Content node={page.main} language={language} />
    <Content node={page.footer} language={language} />
    <WhatsAppDock language={language} />
  </>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><LiquidGlassProvider><App /></LiquidGlassProvider></StrictMode>);
