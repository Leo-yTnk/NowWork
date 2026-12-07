import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const digest = content => createHash('sha256').update(content).digest('hex');

async function list(root, prefix = '') {
  const entries = await readdir(resolve(root, prefix), { withFileTypes: true });
  const files = await Promise.all(entries.map(entry => {
    const name = prefix + entry.name;
    if (entry.isDirectory()) return list(root, name + '/');
    if (!entry.isFile()) throw new Error('Entrada inesperada no build: ' + name);
    return [name];
  }));
  return files.flat().sort();
}

async function main(kind, path, target) {
  const local = resolve(path);
  const files = await list(local);
  if (!['index.html', 'offline.js'].every(file => files.includes(file))) throw new Error('Build sem HTML ou offline.js');
  let readTarget;
  if (kind === 'local') {
    const compared = await list(target);
    if (JSON.stringify(files) !== JSON.stringify(compared)) throw new Error('Inventário de arquivos divergente');
    readTarget = file => readFile(resolve(target, file));
  } else if (kind === 'https') {
    const url = new URL(target);
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || !url.pathname.endsWith('/')) {
      throw new Error('Informe uma URL HTTPS sem credenciais e com barra final');
    }
    readTarget = async file => {
      const path = new URL(file.split('/').map(encodeURIComponent).join('/'), url);
      const response = await fetch(path, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error(file + ': HTTP ' + response.status);
      return Buffer.from(await response.arrayBuffer());
    };
  } else {
    throw new Error('Uso: verify-build.mjs local|https dist pasta-ou-url');
  }
  const hashes = {};
  for (const file of files) {
    hashes[file] = digest(await readFile(resolve(local, file)));
    if (hashes[file] !== digest(await readTarget(file))) throw new Error('SHA-256 divergente: ' + file);
  }
  console.log(JSON.stringify({ kind, verifiedAt: new Date().toISOString(), count: files.length, hashes }, null, 2));
}

const [kind, path, target] = process.argv.slice(2);
try {
  if (!kind || !path || !target) throw new Error('Uso: verify-build.mjs local|https dist pasta-ou-url');
  await main(kind, path, target);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
