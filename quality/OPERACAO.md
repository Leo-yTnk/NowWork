# Operação do NowWork Quality Framework

A norma [NQF 2.0](NQF.md) estabelece os controles, requisitos e gates. O [catálogo](controls.json) espelha as condições e os pesos normativos. O [checklist](checklists/NQS.md) e a [matriz](checklists/MATRIZ-DE-TESTES.md) especificam a execução. Casos adicionais, capturas e auditorias de navegador apoiam os controles existentes.

## Verificar um candidato

1. Registre a decisão de G0 com escopo, risco, baseline, matriz, responsável e recuperação. Fixe o SHA do candidato. Comece com `npm run --silent quality:prepare -- ID BASELINE_SHA CANDIDATO_SHA` e separe os objetos `matrix` e `manifest` em arquivos de trabalho. Revise os casos sugeridos, o roteiro manual e a aplicabilidade antes de pontuar.
2. Execute `npm ci`, `npm audit --omit=dev --audit-level=high`, `npm test`, `npm run quality:test`, `npm run build`, `npx playwright install --with-deps chromium firefox webkit` e `npm run quality:browser`. Use perfis descartáveis e fixtures sintéticas. Guarde logs e códigos de saída, inclusive das tentativas falhas, e registre as versões.
3. Baixe artefatos da execução correspondente no GitHub e confirme SHA, tentativa, workflow, jobs e conclusões. O job **NQG CI** consulta os resultados de jobs obrigatórios e verifica que ambos reportam o SHA esperado. Seu resultado significa prontidão para revisão. Artefatos do CI têm retenção de 90 dias.
4. Registre cada caso como evidência conforme o [contrato](evidence.schema.json). Use caminhos relativos à pasta de evidências e SHA-256 dos arquivos. Casos automáticos precisam de execução e artefatos rastreáveis. Para inspeção manual, registre o roteiro executado, observado, ambiente e decisão do revisor. O autor da mudança não aprova seu próprio caso. Registre N/A na matriz com justificativa e revisão anterior à aprovação da matriz. Proponha ajustes de roteiros durante G0 quando necessário.
5. Rode `npm run --silent quality:score -- matriz.json manifesto.json pre-release BASELINE_SHA CANDIDATO_SHA PASTA_EVIDENCIAS`. Use `G0` a `G4` para avaliações individuais. Código 0 indica métricas suficientes para revisão. Código 1 indica bloqueio por pontuação ou evidência. Código 2 indica entrada rejeitada. O comando não concede autorização.
6. O revisor confere vídeos, traces, inspeções, evidência de ambiente real e artefatos a que o manifesto se refere. O checksum verifica bytes locais. Proveniência, identidade, independência e autorização precisam de registros verificáveis do GitHub e do mantenedor. Conserve o relatório, links e a decisão vinculados ao SHA.

## Gates e publicação manual

| Gate | Registro |
|---|---|
| G0 | Aprovação do escopo, matriz, risco, SHA de baseline e recuperação |
| G1 | Resultado técnico, artefatos, diff e análise de dependências |
| G2 | Resultados de produto, revisão de diffs visuais, dispositivos reais quando exigidos e verificação de dados |
| G3 | G0–G2 válidos para o SHA candidato, limiares NQI, zero bloqueios, revisão independente e autorização explícita do mantenedor |
| G4 | Identidade de build, smoke no endereço publicado e incidentes quando aplicáveis |

A configuração do Pages vigente dispara em push na main. Antes de merge, verifique as proteções efetivas da branch e do ambiente de produção. A implantação do enforcement em produção exige aprovação do mantenedor para a transição e validação separada. O workflow da Foundation não possui permissões Pages nem faz deploy.

Depois de uma promoção autorizada, execute `node scripts/quality/verify-build.mjs https dist URL_HTTPS_COM_BARRA_FINAL` com a cópia exata do artefato aprovado. Guarde o JSON de hashes. Em perfil descartável, confirme as quatro áreas, service worker, recarga e comportamento offline; registre URL, horário, SHA e resultado. Se o hash ou o smoke falhar, abra incidente e suspenda promoções. A identidade dos bytes por si só não valida G4.

## Recuperação

- Antes de produção, mantenha o commit de base, o artefato validado anterior e os logs do candidato. Se o trabalho estiver em branch isolada, interrompa a promoção e corrija na branch.
- Se a Foundation já tiver sido integrada, prepare uma reversão do commit da mudança em uma branch nova. Se o merge criou um commit de merge, use `git revert -m 1 SHA_DO_MERGE`. Para integração por squash ou commit simples, use `git revert SHA_INTEGRADO`. Revise o diff e rode o CI antes de promover. O baseline para esta integração é `2601b19a5e03cbaedba990049fa3b03df035393a`. O artefato original de recuperação foi produzido a partir de `5351542d11e7b6be0e6f373ae692d9aba1ab3b11`.
- Se houver incidente em produção, com autorização do mantenedor promova o artefato previamente validado e repita G4. A recuperação de dados exige caminho separado e backup compatível. Evite limpeza do IndexedDB ou do armazenamento local como parte da reversão do código.
