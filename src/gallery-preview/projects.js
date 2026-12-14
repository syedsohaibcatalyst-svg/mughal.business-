import { projectCatalog } from '../content/featured-projects';
import aspects from './aspects.json';

const thumbnails = import.meta.glob('./media/*.webp', { eager: true, query: '?url', import: 'default' });
export const PROJECTS = projectCatalog.map(project => ({
  slug: project.slug,
  src: thumbnails[`./media/${project.imageKey}.webp`] || project.src,
  fullSrc: project.src,
  aspect: aspects[project.imageKey],
  alt: project.alt,
  brand: project.title,
  category: project.category,
  desc: project.description,
  localized: project.localized,
}));
