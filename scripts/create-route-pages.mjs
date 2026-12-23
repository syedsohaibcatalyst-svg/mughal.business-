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

// A previous permanent redirect sent /profile to /company. Normalize the legacy
// address before React mounts without another HTTP redirect that could loop.
const canonical = await readFile('dist/profile.html', 'utf8');
await writeFile('dist/company.html', canonical.replace('<head>', `<head>
  <script>history.replaceState(history.state, '', '/profile' + location.search + location.hash)</script>`));
