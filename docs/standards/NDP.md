# NDP 1.0 — NowWork Data Protocol

Status: candidato à adoção · 29/11/2026. Norma interna, não certificação externa. Aplicação subordinada ao [NEF](NEF.md) e ao [NQF 1.0](../../quality/NQF.md). MUST = obrigatório quando aplicável; SHOULD = recomendado, com justificativa para desvio. A aprovação é determinada pelo NQF, sem pontuação paralela.

## 1. Local-first e contrato
Dados pertencem ao usuário. MUST manter leitura, edição e salvamento local offline após cache instalado. O armazenamento atual usa IndexedDB (brisa-app/snapshots/current), fallback brisa-fallback-v1 e snapshots v1/v2; não trocar chaves, origem ou formato silenciosamente. Manter IDs, relações, documentos e preferências. Alteração de esquema exige versão, fixtures antigas e novas, validação e recuperação testadas.
Salvar com confirmação de transação efetiva, estado de erro acionável, possibilidade de tentar novamente/exportar; nunca mostrar sucesso prematuro. Conflitos entre abas não podem sobrescrever silenciosamente edições. Importação valida e apresenta impacto antes de substituir, preserva backup recuperável e identifica registros rejeitados/transformados. Não coletar dados do aluno por padrão.
Sincronização remota não é presumida existente. Se autorizada no futuro: identidade, isolamento por conta, consentimento, política de conflitos por entidade/campo, tombstones, filas offline, retry idempotente, clocks/versionamento e exportação. Não adotar last-write-wins para texto rico sem análise de perda.

## 2. Aceitação
Round-trip de export/import e documento; upgrade v1→v2 e versões futuras; recarga; quota/IndexedDB indisponível; transação abortada; concorrência; reconexão; backup restaurado; cache update sem apagar registros. [Disaster Recovery](../protocols/disaster-recovery.md). NQS 203, 405–406, 801–808.
Referência: [Kleppmann et al., Local-first software, 2019](https://www.inkandswitch.com/local-first-software/).
