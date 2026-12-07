import { catalog, cases } from './catalog.mjs';
import { filled, independent, sha, utc, validEvidence } from './evidence.mjs';

const phases = ['G0', 'G1', 'G2', 'G3', 'G4'];
const statuses = ['PASS', 'FAIL', 'PENDING', 'INVALID'];
const percent = (count, total) => total ? 100 * count / total : null;

export function evaluate(matrix, manifest, { phase, baselineSha, candidateSha, artifactRoot }) {
  if (!phases.includes(phase) && phase !== 'pre-release') throw new Error('Fase desconhecida');
  if (![baselineSha, candidateSha].every(sha)) throw new Error('Informe os SHAs esperados, obtidos de fonte confiável');
  if (![matrix, manifest].every(entry => entry?.baselineSha === baselineSha && entry.candidateSha === candidateSha)
    || !filled(matrix?.changeId) || manifest.changeId !== matrix.changeId
    || matrix.normVersion !== catalog.normVersion || !filled(matrix.implementer)
    || !['R0', 'R1', 'R2', 'R3'].includes(matrix.risk)
    || ![matrix.objective, matrix.recovery].every(filled)
    || !independent(matrix.approval, matrix.implementer)
    || !Array.isArray(matrix.controls) || !Array.isArray(manifest.results) || !Array.isArray(manifest.defects)) {
    throw new Error('Matriz, aprovação, manifesto ou vínculo ao SHA inválido');
  }
  const expected = new Map(catalog.controls.map(entry => [entry.id, entry]));
  const scope = new Map();
  for (const row of matrix.controls) {
    const control = expected.get(row?.id);
    if (!control || scope.has(row.id) || row.phase !== control.proposedGate) throw new Error('Controle desconhecido, duplicado ou em fase divergente');
    if (row.applicability === 'N/A') {
      if (!filled(row.reason) || !independent(row.review, matrix.implementer)
        || Date.parse(row.review.timestampUtc) > Date.parse(matrix.approval.timestampUtc)
        || row.cases?.length !== 0) throw new Error('N/A sem justificativa ou aprovação prévia: ' + row.id);
    } else if (row.applicability !== 'APPLICABLE' || !Array.isArray(row.cases) || !row.cases.length
      || new Set(row.cases).size !== row.cases.length
      || !row.cases.every(id => cases.get(id)?.includes(row.id) || (id === 'MANUAL-' + row.id && filled(row.manualProcedure)))) {
      throw new Error('Roteiros obrigatórios inválidos: ' + row.id);
    }
    scope.set(row.id, row);
  }
  if (scope.size !== expected.size) throw new Error('Matriz incompleta');
  const evidence = new Map();
  for (const row of manifest.results) {
    const rule = scope.get(row?.controlId);
    const key = row?.controlId + '/' + row?.testId;
    if (!rule || rule.applicability !== 'APPLICABLE' || !rule.cases.includes(row.testId)
      || rule.phase !== row.phase || !statuses.includes(row.status) || evidence.has(key)
      || row.candidateSha !== candidateSha || row.baselineSha !== baselineSha) throw new Error('Resultado inválido, desalinhado ou duplicado: ' + key);
    const verified = !['PASS', 'FAIL'].includes(row.status) || validEvidence(row, matrix, artifactRoot);
    evidence.set(key, verified ? row.status : 'INVALID');
  }
  const open = [];
  const defectIds = new Set();
  for (const defect of manifest.defects) {
    if (!filled(defect?.id) || defectIds.has(defect.id) || !/^P[0-3]$/.test(defect.severity)
      || !['OPEN', 'RESOLVED'].includes(defect.status) || typeof defect.blocks !== 'boolean' || !filled(defect.reason)
      || (defect.status === 'RESOLVED' && (!independent(defect.review, matrix.implementer)
        || !verifyResolution(defect, manifest, evidence)))) throw new Error('Registro de defeito inválido');
    defectIds.add(defect.id);
    if (defect.status === 'OPEN' && (defect.blocks || ['P0', 'P1'].includes(defect.severity)
      || (defect.severity === 'P2' && !independent(defect.review, matrix.implementer)))) open.push(defect.id);
  }
  const selected = catalog.controls.filter(control => phase === 'pre-release' ? control.proposedGate !== 'G4' : control.proposedGate === phase);
  const rows = selected.map(control => {
    const row = scope.get(control.id);
    const states = row.cases.map(id => evidence.get(control.id + '/' + id) ?? 'PENDING');
    return { ...control, status: row.applicability === 'N/A' ? 'N/A'
      : states.includes('INVALID') ? 'INVALID'
        : states.includes('FAIL') ? 'FAIL' : states.includes('PENDING') ? 'PENDING' : 'PASS' };
  });
  const applicable = rows.filter(row => row.status !== 'N/A');
  const must = applicable.filter(row => row.type === 'M');
  const passed = rows.filter(row => row.status === 'PASS');
  const executed = rows.filter(row => row.status === 'PASS' || row.status === 'FAIL');
  const domains = catalog.domains.map(domain => {
    const inDomain = rows.filter(row => row.domain === domain.id);
    const counts = Object.fromEntries([...statuses, 'N/A'].map(status => [status, inDomain.filter(row => row.status === status).length]));
    const total = inDomain.length - counts['N/A'];
    return { ...domain, total, counts, score: percent(counts.PASS, total) };
  });
  const active = domains.filter(domain => domain.total > 0);
  const scale = active.reduce((product, domain) => product * BigInt(domain.total), 1n);
  const numerator = active.reduce((sum, domain) =>
    sum + 100n * BigInt(domain.weight * domain.counts.PASS) * (scale / BigInt(domain.total)), 0n);
  const denominator = active.reduce((sum, domain) => sum + BigInt(domain.weight), 0n) * scale;
  const blockers = [...open];
  if (!denominator || numerator < 95n * denominator) blockers.push('NQI abaixo do mínimo ou indefinido');
  if (active.some(domain => 100 * domain.counts.PASS < 90 * domain.total)) blockers.push('Domínio abaixo de 90');
  if (executed.length !== applicable.length) blockers.push('Cobertura incompleta');
  const mustPassed = must.filter(row => row.status === 'PASS').length;
  if (mustPassed !== must.length) blockers.push('MUST sem aprovação');
  return {
    phase, candidateSha, baselineSha, changeId: matrix.changeId,
    nqi: denominator ? Number(numerator) / Number(denominator) : null,
    coverage: percent(executed.length, applicable.length),
    mustCompliance: percent(mustPassed, must.length),
    breadth: { controls: applicable.length, catalogControls: selected.length, domains: active.length,
      catalogDomains: new Set(selected.map(row => row.domain)).size },
    domains, rows, blockers,
    metrics: blockers.length ? 'BLOCKED' : 'ELIGIBLE_FOR_REVIEW',
    publicationAuthorized: false,
  };
}

function verifyResolution(defect, manifest, evidence) {
  const linked = manifest.results.find(row => row.controlId === defect.controlId && row.testId === defect.testId);
  return linked && utc(linked.timestampUtc) && Date.parse(defect.review.timestampUtc) >= Date.parse(linked.timestampUtc)
    && evidence.get(defect.controlId + '/' + defect.testId) === 'PASS';
}
