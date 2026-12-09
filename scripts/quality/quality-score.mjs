import { readFileSync } from 'node:fs';
import { evaluate } from './score.mjs';

const [matrix, manifest, phase, baselineSha, candidateSha, artifactRoot] = process.argv.slice(2);
try {
  if (!artifactRoot) throw new Error('Uso: quality-score.mjs matriz.json manifesto.json fase baseline-sha candidato-sha pasta-artefatos');
  const json = path => JSON.parse(readFileSync(path, 'utf8'));
  const result = evaluate(json(matrix), json(manifest), { phase, baselineSha, candidateSha, artifactRoot });
  console.log(JSON.stringify(result, null, 2));
  if (result.blockers.length) process.exitCode = 1;
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
