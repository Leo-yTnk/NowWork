import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { catalog } from './catalog.mjs';
import { checkCi } from './quality-gate.mjs';
import { evaluate } from './score.mjs';

const root = mkdtempSync(join(tmpdir(), 'nowwork-nqf-'));
const path = 'fixture.log';
const body = 'Synthetic evidence, never a product result.';
writeFileSync(join(root, path), body);
after(() => rmSync(root, { recursive: true }));
const digest = createHash('sha256').update(body).digest('hex');
const baselineSha = 'a'.repeat(40);
const candidateSha = 'b'.repeat(40);
const review = { actor: 'Reviewer', record: 'fixture', timestampUtc: '2026-12-07T14:00:00Z' };

function fixture(phase = 'pre-release') {
  const identity = { changeId: 'FIXTURE', baselineSha, candidateSha };
  const matrix = {
    ...identity, normVersion: '1.0', implementer: 'Author', objective: 'Fixture', risk: 'R3',
    recovery: 'Fixture', approval: review,
    controls: catalog.controls.map(({ id, proposedGate }) => ({
      id, phase: proposedGate, applicability: 'APPLICABLE', cases: ['MANUAL-' + id], manualProcedure: 'Synthetic check',
    })),
  };
  const manifest = { ...identity, defects: [], results: matrix.controls.map(row => ({
    baselineSha, candidateSha, phase: row.phase, controlId: row.id, testId: row.cases[0],
    status: 'PASS', testVersion: '1.0', expected: 'fixture', observed: 'fixture',
    timestampUtc: review.timestampUtc, environment: { os: 'fixture' }, executor: 'Runner',
    review, command: 'fixture', exitCode: 0, artifacts: [{ path, sha256: digest }], limitations: [],
  })) };
  return { matrix, manifest, run: () => evaluate(matrix, manifest, { phase, baselineSha, candidateSha, artifactRoot: root }) };
}

test('calcula a nota e mantém 906 exclusivamente em G4', () => {
  const pre = fixture().run();
  assert.equal(pre.nqi, 100);
  assert.equal(pre.breadth.controls, 61);
  assert.equal(pre.publicationAuthorized, false);
  assert.deepEqual(fixture('G4').run().rows.map(row => row.id), ['NQS-906']);
});

test('SHOULD falho pode bloquear um domínio apesar do NQI global alto', () => {
  const f = fixture();
  f.manifest.results.find(row => row.controlId === 'NQS-106').status = 'FAIL';
  const result = f.run();
  assert(result.nqi > 95);
  assert.equal(result.coverage, 100);
  assert.equal(result.mustCompliance, 100);
  assert(result.blockers.includes('Domínio abaixo de 90'));
});

test('MUST falho, pendência e defeito alto bloqueiam independentemente', () => {
  const f = fixture();
  f.manifest.results.find(row => row.controlId === 'NQS-101').status = 'FAIL';
  f.manifest.results.find(row => row.controlId === 'NQS-102').status = 'PENDING';
  f.manifest.defects.push({ id: 'T-1', severity: 'P1', status: 'OPEN', blocks: false, reason: 'fixture' });
  const result = f.run();
  assert(result.mustCompliance < 100);
  assert(result.coverage < 100);
  assert(result.blockers.includes('T-1'));
});

test('resultados faltantes ou evidência ausente, adulterada ou fora da pasta bloqueiam', () => {
  const f = fixture();
  f.manifest.results.pop();
  f.manifest.results[0].artifacts[0].sha256 = '0'.repeat(64);
  f.manifest.results[1].artifacts[0].path = '../fixture.log';
  f.manifest.results[2].artifacts = [];
  const result = f.run();
  assert.equal(result.rows[0].status, 'INVALID');
  assert.equal(result.rows[1].status, 'INVALID');
  assert.equal(result.rows[2].status, 'INVALID');
  assert.equal(fixture('G4').run().coverage, 100);
  const missing = fixture('G4');
  missing.manifest.results = missing.manifest.results.filter(row => row.controlId !== 'NQS-906');
  assert.equal(missing.run().coverage, 0);
});

test('rejeita controles desconhecidos, duplicados, em fase errada e SHA divergente', () => {
  for (const fields of [{ controlId: 'NQS-999' }, { phase: 'G4' }, { candidateSha: baselineSha }]) {
    const f = fixture();
    Object.assign(f.manifest.results[0], fields);
    assert.throws(f.run);
  }
  const duplicate = fixture();
  duplicate.manifest.results.push(duplicate.manifest.results[0]);
  assert.throws(duplicate.run);
  const incomplete = fixture();
  incomplete.matrix.controls.pop();
  assert.throws(incomplete.run);
});

test('N/A requer aprovação independente e elimina um domínio vazio', () => {
  const f = fixture();
  const exclude = row => {
    Object.assign(row, { applicability: 'N/A', reason: 'fixture', review, cases: [] });
    f.manifest.results = f.manifest.results.filter(result => result.controlId !== row.id);
  };
  f.matrix.controls.filter(row => row.id.startsWith('NQS-1')).forEach(exclude);
  assert.equal(f.run().domains[0].score, null);
  assert.equal(f.run().nqi, 100);
  f.matrix.controls.forEach(exclude);
  assert.equal(f.run().nqi, null);
  assert.equal(f.run().metrics, 'BLOCKED');
  f.matrix.controls[0].review = { ...review, actor: 'Author' };
  assert.throws(f.run, /N\/A/);
});

test('rejeita SHA desalinhado e jobs ausentes, ignorados, neutros ou falhos', () => {
  const success = { result: 'success', sha: candidateSha };
  assert.equal(checkCi(candidateSha, { technical: success, product: success }).publicationAuthorized, false);
  assert.throws(() => checkCi(candidateSha, { technical: success }));
  assert.throws(() => checkCi(candidateSha, { technical: success, product: { ...success, sha: baselineSha } }));
  for (const result of ['skipped', 'cancelled', 'neutral', 'failure']) {
    assert.throws(() => checkCi(candidateSha, { technical: success, product: { ...success, result } }));
  }
});

test('não arredonda NQI de 94,64 para aprovação', () => {
  const f = fixture();
  for (const id of ['NQS-401', 'NQS-601', 'NQS-904']) {
    f.manifest.results.find(row => row.controlId === id).status = 'FAIL';
  }
  const result = f.run();
  assert.equal(Math.round(result.nqi), 95);
  assert(result.nqi < 95);
  assert(result.blockers.includes('NQI abaixo do mínimo ou indefinido'));
});

test('exige todos os casos previstos para um controle passar', () => {
  const f = fixture();
  f.matrix.controls.find(row => row.id === 'NQS-101').cases.push('UI-01');
  assert.equal(f.run().rows[0].status, 'PENDING');
});
