# NW-REFINEMENT-001 — Refinamento de interface

- Norma: NQF 2.0, Design System, Shared Element Transitions e arquitetura cognitiva vigentes no baseline.
- Baseline: `2601b19a5e03cbaedba990049fa3b03df035393a`. Cópia de trabalho isolada, reconstruída do checkout materializado de `e73da16` com os arquivos da comparação oficial até o baseline, conferidos por hash.
- Risco R2. A mudança atravessa navegação, Hoje, Matérias e controles compartilhados. A captura usa o modelo de registros e a transação local existentes.
- Aceitação: destaque ativo claro, captura com metadados, gráfico diário e indicadores verificáveis, agrupamento sem perda de ações, FLIP de ícone e título nos dois sentidos, selects acessíveis e costura estável desde a entrada.
- Recuperação: antes da promoção, descartar a branch candidata. Após merge, reverter o commit da mudança com `git revert <sha>` e validar a versão recuperada. Dados criados por esta versão usam o esquema anterior.
- Matriz inicial: NQS 101–107, 201–207, 301–307, 401–407, 501–507, 601–606, 701–706, 801–808 e 901–905 em triagem e validação pré-release. 906 pertence à etapa de produção. Nenhum N/A validado inicialmente.
- Revisor independente: agente `review` em duas rodadas. Verificador automatizado: GitHub Actions, workflow `UI quality`.
- Estado da promoção: PENDING. A descrição do PR registra o SHA final avaliado e os resultados da fase.

## Requisitos e evidências

| Requisito | Implementação | Evidência |
|---|---|---|
| Navegação | Fundo ativo mais evidente no claro, com indicador único. | Comparação de temas e contraste entre tokens. |
| Hoje | Captura com prazo, matéria, classificação, importância e duração. Resumo de sete dias e planejamento agrupado. | Registro persistido, indicadores com fixture, teclado/toque e modo offline em Chromium. |
| Matérias | FLIP simultâneo de ícone e título, com foco e fallback fora da viewport. | Ida, volta, interrupção, texto longo e movimento reduzido. |
| Controles | Select, SelectField, Disclosure, Collapse e LinkButton compartilhados. | Testes do editor, revisão, agenda, entrada e captura. |
| Costura | Movimento por posição e sem fade/blur no conteúdo das abas. | Estilo computado em quadros consecutivos e capturas. |

## Histórico

- `cfbb3b6` passou na fase técnica. A matriz parou por incompatibilidade de ambiente com o Playwright. [Execução 1](https://github.com/Leo-yTnk/NowWork/actions/runs/47930225186)
- `53344bf` gerou as capturas e a comparação de carregamento. O roteiro de captura e axe parou por ambiguidade do seletor e configuração do contexto. [Execução 2](https://github.com/Leo-yTnk/NowWork/actions/runs/47930622032)
- `a8a3048` passou nos 52 testes, build, auditoria de produção e matriz em Chromium, Firefox e WebKit. A revisão visual encontrou texto cortado ao lado de ícones e quebras ruins de títulos a 320 px. O ajuste seguinte cobre esses pontos. [Execução 3](https://github.com/Leo-yTnk/NowWork/actions/runs/47931322226)

## Movimento

A auditoria incluiu os indicadores principais, internos e segmentados, as trocas de rota, selects, recolhimentos, gavetas, valores de seleção, reordenação, menus de contexto e notificações. Os deslocamentos de rota preservam a costura, os painéis usam a mesma expansão e o sinal de edição do caderno tem duração finita. O arrasto e o indicador segmentado mantêm os padrões do sistema. O CI verifica a interrupção da transição de Matérias e a preferência de movimento reduzido.

## Limites e recuperação

O CI usa Ubuntu 24.04, Node 22, Playwright e dados sintéticos. Artefatos por motor incluem capturas comparativas em nove viewports e dois temas, resultados do axe e amostras de movimento. O carregamento foi medido em Chromium com cinco repetições por viewport e estado de cache, sem dados de campo ou medição completa de latência de interação. A verificação mobile usa emulação de viewport e toque. O armazenamento continua no esquema e nas chaves vigentes. Se houver futura promoção, recuperar a versão anterior por revert dos commits da mudança ou do squash e validar o build recuperado com o mesmo snapshot de teste.
