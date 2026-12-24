import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distHtmlPath = path.join(rootDir, 'dist', 'index.html');
const ssrOutDir = path.join(rootDir, 'dist-ssr');

async function prerender() {
  if (!fs.existsSync(distHtmlPath)) {
    throw new Error(`Expected built HTML at ${distHtmlPath}`);
  }

  try {
    await build({
      root: rootDir,
      logLevel: 'silent',
      build: {
        ssr: path.join(rootDir, 'src', 'prerender.jsx'),
        outDir: ssrOutDir,
        emptyOutDir: true,
      },
    });

    const ssrEntryPath = path.join(ssrOutDir, 'prerender.js');
    const { render } = await import(pathToFileURL(ssrEntryPath).href);
    const appHtml = render();

    const template = fs.readFileSync(distHtmlPath, 'utf8');
    const marker = '<div id="root"></div>';
    if (!template.includes(marker)) {
      throw new Error('Could not find <div id="root"></div> in dist/index.html');
    }

    const updatedHtml = template.replace(marker, `<div id="root">${appHtml}</div>`);
    fs.writeFileSync(distHtmlPath, updatedHtml, 'utf8');
    console.log(`Prerendered LandingPage into dist/index.html (${appHtml.length} chars)`);
  } finally {
    fs.rmSync(ssrOutDir, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
