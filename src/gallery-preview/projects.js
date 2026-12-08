import pages from '../content/pages.json';
import aspects from './aspects.json';

const thumbnails = import.meta.glob('./media/*.webp', { eager: true, query: '?url', import: 'default' });
const section = pages.profile.main.children.find(node => node.attrs?.id === 'projects');
const grid = section.children.find(node => node.attrs?.class?.includes('portfolio-grid'));

export const PROJECTS = grid.children.map(({ children: [image, overlay] }) => {
  const name = image.attrs.src.split('/').at(-1).replace(/\.jpg$/, '');
  const text = (tag) => overlay.children.find(node => node.tag === tag)?.children.join('') || '';
  return {
    src: thumbnails[`./media/${name}.webp`],
    aspect: aspects[name],
    alt: image.attrs.alt,
    brand: text('h3'),
    category: text('span'),
    desc: text('p'),
  };
});
