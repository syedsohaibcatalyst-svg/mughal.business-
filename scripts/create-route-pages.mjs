import { readFile, writeFile } from 'node:fs/promises';

const routes = JSON.parse(await readFile(new URL('../src/content/routes.json', import.meta.url), 'utf8'));
const home = await readFile('dist/index.html', 'utf8');
const profile = await readFile('dist/profile.html', 'utf8');

await Promise.all(Object.entries(routes).map(([path, route]) => {
  const template = route.source === 'home' ? home : profile;
  const html = template
    .replace(/<meta name="description"[^>]*>\s*/g, '')
    .replace(/<title>[^<]*<\/title>/, `<meta name="description" content="${route.description}" />\n  <title>${route.title} | AL Mughal Associates</title>`);
  return writeFile(path === '/' ? 'dist/index.html' : `dist${path}.html`, html);
}));

// Keep the legacy HTML entry available to hosts that normalize file extensions.
await writeFile('dist/turkiye.html', '<!doctype html><html lang="en"><meta charset="utf-8"><title>Türkiye Projects | AL Mughal Associates</title><meta http-equiv="refresh" content="0;url=/projects#turkiye"><a href="/projects#turkiye">Türkiye Projects</a></html>');
