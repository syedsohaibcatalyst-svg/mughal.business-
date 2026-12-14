import pages from './pages.json';
import { perfectFoodsDetails } from './turkiye';

export const perfectFoodsProjectCopy = {
  title: { en: 'Perfect Foods — Lahore', ur: 'پرفیکٹ فوڈز — لاہور', tr: 'Perfect Foods — Lahor' },
  description: perfectFoodsDetails,
};

type Node = { tag: string; attrs: Record<string, string | null>; children: (Node | string)[] };
const elements = (node: Node) => node.children.filter((child): child is Node => typeof child !== 'string');

export const featuredSlugs = {
  'images/profile-naya-nazimabad.jpg': 'naya-nazimabad',
  'images/project-mall-bahawalpur.jpg': 'mall-of-bahawalpur',
  'images/project-bath-island.jpg': 'bath-island-clifton',
} as const;

export function featuredProjectSlug(image: string) {
  return featuredSlugs[image as keyof typeof featuredSlugs];
}

export function featuredProjectHref(slug: string) {
  return `/projects?project=${encodeURIComponent(slug)}#project-detail`;
}

const projectSection = elements(pages.home.main as Node).find(node => node.attrs.id === 'projects');
const projectGrid = projectSection && elements(projectSection).find(node => node.attrs.class?.split(' ').includes('project-grid'));

const homeProjects = (projectGrid ? elements(projectGrid) : []).flatMap(card => {
  const image = elements(card).find(node => node.tag === 'img');
  const info = elements(card).find(node => node.attrs.class === 'project-info');
  const src = image?.attrs?.src;
  const slug = src && featuredProjectSlug(src);
  if (!src || !slug) return [];
  const text = (tag: string) => (info && elements(info).find(node => node.tag === tag)?.children.join('')) || '';
  return [{ slug, src: `/${src}`, alt: image?.attrs.alt || '', title: text('h3'), status: text('span'), description: text('p') }];
});

const portfolioSection = elements(pages.profile.main as Node).find(node => node.attrs.id === 'projects');
const portfolioGrid = portfolioSection && elements(portfolioSection).find(node => node.attrs.class === 'portfolio-grid');

export const projectCatalog = (portfolioGrid ? elements(portfolioGrid) : []).map(card => {
  const [image, info] = elements(card);
  const src = image.attrs.src || '';
  const imageKey = src.split('/').at(-1)!.replace(/\.jpg$/, '');
  const home = homeProjects.find(project => project.src === `/${src}`);
  const text = (tag: string) => elements(info).find(node => node.tag === tag)?.children.join('') || '';
  const localized = imageKey === 'project-perfect-foods' ? perfectFoodsProjectCopy : undefined;
  return {
    slug: home?.slug || imageKey.replace(/^project-/, ''),
    src: `/${src}`,
    imageKey,
    alt: image.attrs.alt || '',
    title: localized?.title.en || text('h3'),
    category: text('span'),
    status: home?.status || '',
    description: localized?.description.en || home?.description || text('p'),
    localized,
    named: !!home || imageKey === 'project-perfect-foods',
  };
});

export const featuredProjects = projectCatalog.filter(project => project.status);
