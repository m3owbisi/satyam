import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Each page resolves links, images, and runtime chunks from the release root.
// Native anchors intentionally reload exported pages: Next's client router
// requires a fixed basePath and cannot discover an arbitrary upload directory.
const root = path.resolve('out');
async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '_next' && entry.name !== 'project-title' && entry.name !== 'tour-2bhk' && entry.name !== 'tour-4bhk' && entry.name !== 'flipbook') await visit(file);
    } else if (entry.name.endsWith('.html')) {
      const depth = path.relative(root, directory).split(path.sep).filter(Boolean).length;
      const base = depth ? '../'.repeat(depth) : './';
      let html = await readFile(file, 'utf8');
      if (html.includes('<base ')) throw new Error(`Unexpected base element: ${file}`);
      html = html.replace('<head>', `<head><base href="${base}">`);
      // Next Link needs a route-relative URL for in-page navigation; after it
      // reloads, the static fallback is relative to the release base instead.
      html = html.replaceAll('href="../2bhk/"', 'href="2bhk/"')
        .replaceAll('href="../3bhk1/"', 'href="3bhk1/"')
        .replaceAll('href="../4bhk/"', 'href="4bhk/"');
      await writeFile(file, html);
    }
  }
}
await visit(root);
console.log('Portable static pages prepared in out/.');
