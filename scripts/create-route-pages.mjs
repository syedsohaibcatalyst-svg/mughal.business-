import { copyFile } from 'node:fs/promises';

// The profile page remains the single source for company, services, projects,
// and contact routes. Vercel cleanUrls exposes these HTML entries without .html.
await Promise.all(['company.html', 'services.html', 'projects.html', 'contact.html']
  .map(file => copyFile('dist/profile.html', `dist/${file}`)));
