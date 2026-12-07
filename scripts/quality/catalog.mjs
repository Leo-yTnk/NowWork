import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (name) => readFileSync(new URL('../../quality/' + name, import.meta.url), 'utf8');
export const catalog = JSON.parse(read('controls.json'));
const norm = read('NQF.md');
assert.equal(catalog.normVersion, norm.match(/^# NowWork Quality Framework \(NQF\) (\d+\.\d+)$/m)?.[1]);
const domains = Array.from(norm.matchAll(/^### NQS-(\d{3}) — (.+?) \((\d+)%\)$/gm),
  ([, id, name, weight]) => ({ id, name, weight: Number(weight) }));
const controls = Array.from(norm.matchAll(/^\| (\d{3}) \| ([MS]) \| (.*?) \| (.*?) \|$/gm),
  ([, id, type, acceptance, evidence]) => ({
    id: 'NQS-' + id, domain: id[0] + '00', type, acceptance, evidence,
  }));

assert.deepEqual(catalog.domains, domains);
assert.deepEqual(catalog.controls.map(({ id, domain, type, acceptance, evidence }) =>
  ({ id, domain, type, acceptance, evidence })), controls);
assert.equal(new Set(controls.map(({ id }) => id)).size, controls.length);
assert.equal(domains.reduce((sum, { weight }) => sum + weight, 0), 100);
for (const { id, proposedGate } of catalog.controls) {
  assert.match(proposedGate, /^G[0-4]$/);
  assert.equal(proposedGate === 'G4', id === 'NQS-906');
}

export const cases = new Map();
for (const [, id, rest] of read('checklists/MATRIZ-DE-TESTES.md').matchAll(/^\| ([A-Z]{2}-\d{2}) \| (.+)$/gm)) {
  const columns = rest.trim().slice(0, -1).split('|').map((column) => column.trim());
  const refs = columns[id.startsWith('FD-') || columns.length === 3 ? columns.length - 1 : 2];
  const mapping = Array.from(refs.matchAll(/(\d{3})(?:–(\d{3}))?/g), ([, first, last]) =>
    Array.from({ length: Number(last ?? first) - Number(first) + 1 }, (_, offset) => 'NQS-' + (Number(first) + offset))).flat();
  assert(!cases.has(id) && mapping.length > 0, 'Caso sem mapeamento ou duplicado: ' + id);
  assert(mapping.every(control => controls.some(entry => entry.id === control)), 'Controle desconhecido: ' + id);
  cases.set(id, mapping);
}
