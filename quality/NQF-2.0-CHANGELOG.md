# NQF 2.0 — Registro da revisão de governança

- Data: 07/12/2026
- Solicitação: eliminar aprovações humanas intermediárias, permitir execução autônoma e assegurar rollback.
- Baseline: 5351542d11e7b6be0e6f373ae692d9aba1ab3b11
- Risco: R3 (alteração de política de gates, não de código executável).
- Escopo: NQF, AGENTS, README e modelo de relatório; nenhum código, dado ou workflow alterado.
- Autorização: solicitação expressa do mantenedor nesta conversa.
- Preservação: catálogo NQS, pesos, limites NQI, requisitos MUST e bloqueios técnicos mantidos.
- Recuperação: reverter o commit desta revisão com git revert <SHA-da-revisão>; não usar reset destrutivo. Não há migração de dados.
- Validação: inspeção documental e comparação das alterações; CI, revisão independente adicional e NQI integral não demonstrados nesta execução. Não declarar PASS_PRE_RELEASE ou RELEASE_VALIDATED sem evidência.
