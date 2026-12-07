import { createHash } from 'node:crypto';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { isAbsolute, relative, resolve, sep } from 'node:path';

export const filled = (value) => typeof value === 'string' && value.trim() === value && value.length > 0;
export const sha = (value) => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
export const utc = (value) => typeof value === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(value)
  && !Number.isNaN(Date.parse(value))
  && new Date(value).toISOString().replace('.000Z', 'Z') === value.replace('.000Z', 'Z');
export const independent = (review, executor) => filled(review?.actor) && filled(executor)
  && review.actor.toLowerCase() !== executor.toLowerCase()
  && filled(review.record) && utc(review.timestampUtc);

export function verifyArtifact(root, artifact) {
  if (!filled(artifact?.path) || isAbsolute(artifact.path)
    || !/^[a-f0-9]{64}$/.test(artifact.sha256 ?? '')) return false;
  try {
    const base = realpathSync(root);
    const target = realpathSync(resolve(base, artifact.path));
    const local = relative(base, target);
    if (!local || local === '..' || local.startsWith('..' + sep) || isAbsolute(local) || !statSync(target).isFile()) return false;
    return createHash('sha256').update(readFileSync(target)).digest('hex') === artifact.sha256;
  } catch {
    return false;
  }
}

export function validEvidence(row, matrix, root) {
  const requiredText = [row.testVersion, row.expected, row.observed, row.executor, row.environment?.os];
  return row.candidateSha === matrix.candidateSha && row.baselineSha === matrix.baselineSha
    && requiredText.every(filled) && utc(row.timestampUtc)
    && Date.parse(row.timestampUtc) >= Date.parse(matrix.approval.timestampUtc)
    && independent(row.review, row.executor) && independent(row.review, matrix.implementer)
    && Date.parse(row.review.timestampUtc) >= Date.parse(row.timestampUtc)
    && (row.command === null ? row.exitCode === null : filled(row.command) && Number.isInteger(row.exitCode))
    && !(row.status === 'PASS' && row.exitCode !== null && row.exitCode !== 0)
    && Array.isArray(row.limitations) && row.limitations.every(filled)
    && Array.isArray(row.artifacts) && row.artifacts.length > 0
    && row.artifacts.every(artifact => verifyArtifact(root, artifact));
}
