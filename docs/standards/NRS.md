# NRS 1.0 — NowWork Release Standard

Status: candidato à adoção · 29/11/2026. Norma interna, não certificação externa. Aplicação subordinada ao [NEF](NEF.md) e ao [NQF 1.0](../../quality/NQF.md). MUST = obrigatório quando aplicável; SHOULD = recomendado, com justificativa para desvio. A aprovação é determinada pelo NQF, sem pontuação paralela.

## 1. Cadeia de publicação
MUST identificar baseline, candidato e artefato por SHA, manter commits pequenos e mensagem clara (ex.: docs:, fix:, feat:, refactor:). SemVer para versão pública conforme contrato: major incompatível, minor compatível nova função, patch correção. Não aumentar versão do app por documentação sem razão. Changelog quando pertinente registra impacto, limitações e migração.
Workflow atual .github/workflows/pages.yml executa instalação, auditoria de produção, testes, build e deploy em push main; isso não equivale ao NQG completo. Não contornar checks ou promover sem G0–G3 aprovados para o SHA e autorização. Push direto só quando condições NQF forem atendidas antes da promoção. Preferir candidato fora de main quando faltarem evidências. Não alterar workflow/proteção sem aprovação.
Build com lockfile, Node e ambiente registrados; artefato produzido do candidato verificado. Após deploy, G4 verifica identificação, rota, carregamento, cache/upgrade e fluxos afetados. Se falhar, aplicar recuperação autorizada, não esconder logs.

## 2. Verificação
Relatório NQF, CI obrigatório, revisão independente, changelog, rollback, smoke publicado; NQS 501, 901–907. [Disaster Recovery](../protocols/disaster-recovery.md). Referência: [SemVer 2.0.0](https://semver.org/lang/pt-BR/).
