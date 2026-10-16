// Runs after `vite build` and `vite build --ssr`: writes real HTML for every route into dist/,
// so crawlers (including AI crawlers that do not run JavaScript) see the full page content,
// title, description and structured data without executing the app.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const serverDir = path.join(root, 'dist-server');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, ROUTES, headMarkup, sitemapXml } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);

const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
if (!SEO_BLOCK.test(template) || !template.includes('<div id="root"></div>')) {
    throw new Error('index.html is missing the seo markers or the empty #root element.');
}

function page(url, headPath) {
    return template
        .replace(SEO_BLOCK, `<!--seo:start-->\n    ${headMarkup(headPath)}\n    <!--seo:end-->`)
        .replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`);
}

for (const route of ROUTES) {
    const html = page(route.path, route.path);
    if (route.path === '/') {
        fs.writeFileSync(path.join(dist, 'index.html'), html);
    } else {
        const dir = path.join(dist, route.path);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), html);
    }
    console.log('prerendered', route.path);
}

// Unknown URLs: static hosts serve 404.html with a real 404 status.
fs.writeFileSync(path.join(dist, '404.html'), page('/page-not-found', '/page-not-found'));
console.log('prerendered 404.html');

fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemapXml(new Date().toISOString().slice(0, 10)));
console.log('wrote sitemap.xml');

fs.rmSync(serverDir, { recursive: true, force: true });
