import { catalog, cases } from './catalog.mjs';
import { sha } from './evidence.mjs';

const [changeId, baselineSha, candidateSha] = process.argv.slice(2);
if (!changeId || ![baselineSha, candidateSha].every(sha)) {
  console.error('Uso: prepare.mjs change-id baseline-sha candidato-sha');
  process.exitCode = 2;
} else {
  const identity = { changeId, baselineSha, candidateSha };
  const matrix = {
    ...identity, normVersion: catalog.normVersion, risk: null, implementer: null,
    objective: null, recovery: null, approval: null,
    controls: catalog.controls.map(({ id, proposedGate, acceptance, evidence }) => ({
      id, phase: proposedGate, applicability: 'APPLICABLE',
      cases: [...Array.from(cases).filter(([test, controls]) => controls.includes(id) && (id !== 'NQS-906' || test === 'FD-08')).map(([test]) => test), 'MANUAL-' + id],
      manualProcedure: acceptance + ' Evidência requerida: ' + evidence,
    })),
  };
  console.log(JSON.stringify({ matrix, manifest: { ...identity, defects: [], results: [] } }, null, 2));
}
