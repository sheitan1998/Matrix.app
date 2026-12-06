import { readFile } from 'node:fs/promises';

const root = new URL('../../', import.meta.url);
const asModule = (source) => `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;

// Charge le vrai code serveur et ses modules partages, sans reseau ni donnees reelles.
export async function loadSitemapModule(path, client = {}) {
  const key = `sitemap-test-${crypto.randomUUID()}`;
  globalThis[key] = client;
  const sdk = asModule(`const client = globalThis[${JSON.stringify(key)}]; export const createClientFromRequest = () => client;`);
  const modules = new Map();
  async function bundle(url) {
    if (modules.has(url.href)) return modules.get(url.href);
    let source = await readFile(url, 'utf8');
    const imports = [...source.matchAll(/from\s+(['"])([^'"]+)\1/g)];
    for (const match of imports) {
      const specifier = match[2];
      let replacement;
      if (specifier.startsWith('npm:@base44/sdk@')) replacement = sdk;
      else if (specifier.startsWith('.')) replacement = await bundle(new URL(specifier, url));
      else throw new Error(`Unexpected sitemap test dependency: ${specifier}`);
      source = source.replace(match[0], `from ${JSON.stringify(replacement)}`);
    }
    const bundled = asModule(source);
    modules.set(url.href, bundled);
    return bundled;
  }
  try {
    return await import(await bundle(new URL(path, root)));
  } finally {
    delete globalThis[key];
  }
}