import {readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const projectRoot = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
export const fixedPublicFiles = ['index.html', 'offline.html', 'styles.css', 'responsive.css', 'plus.css', 'manifest.webmanifest', 'source-text.json', '.nojekyll'];

export async function publicFiles() {
  const files = [...fixedPublicFiles];
  for (const file of await readdir(projectRoot)) {
    if (file.endsWith('.js') && file !== 'precache-manifest.js') files.push(file);
  }
  async function walk(folder) {
    for (const entry of await readdir(path.join(projectRoot, folder), {withFileTypes: true})) {
      const name = `${folder}/${entry.name}`;
      if (entry.isDirectory()) await walk(name);
      else if (entry.isFile()) files.push(name);
    }
  }
  for (const folder of ['assets', 'vendor', 'icons']) await walk(folder);
  return [...new Set(files)].sort();
}
