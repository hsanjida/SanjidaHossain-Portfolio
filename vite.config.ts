import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { projects } from './src/data/projects.ts';

/** Resolve the public site URL: VITE_SITE_URL, then Netlify's URL, then localhost. */
function siteUrl(env: Record<string, string>): string {
  const raw = env.VITE_SITE_URL || process.env.URL || 'http://localhost:4173';
  return raw.replace(/\/+$/, '');
}

/** Injects the site URL into index.html and emits sitemap.xml and robots.txt. */
function seoFiles(url: string): Plugin {
  return {
    name: 'seo-files',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', url),
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n  <url><loc>${url}/certifications</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>\n${projects.map((project) => `  <url><loc>${url}/projects/${project.id}</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>`).join('\n')}\n</urlset>\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return { plugins: [react(), seoFiles(siteUrl(env))] };
});
