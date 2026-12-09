import { pathToFileURL } from 'node:url';

export function checkCi(candidate, checks) {
  const required = ['technical', 'product'];
  if (!/^[a-f0-9]{40}$/.test(candidate ?? '') || !checks || Object.keys(checks).length !== required.length
    || !required.every(name => checks[name]?.result === 'success' && checks[name]?.sha === candidate)) {
    throw new Error('Job obrigatório ausente, malsucedido ou vinculado a outro SHA');
  }
  return { candidate, checks, decision: 'READY_FOR_INDEPENDENT_REVIEW', publicationAuthorized: false };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    const { QUALITY_SHA, TECHNICAL_RESULT, TECHNICAL_SHA, PRODUCT_RESULT, PRODUCT_SHA } = process.env;
    console.log(JSON.stringify(checkCi(QUALITY_SHA, {
      technical: { result: TECHNICAL_RESULT, sha: TECHNICAL_SHA },
      product: { result: PRODUCT_RESULT, sha: PRODUCT_SHA },
    }), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
