# Relatório NQF — NW-FOUNDATION-001

- **Norma:** NQF 1.0, blob `92ede2974d97ff02f393f1497a868346f69cfe70`.
- **Baseline:** `main` em [5351542d11e7b6be0e6f373ae692d9aba1ab3b11](https://github.com/Leo-yTnk/NowWork/commit/5351542d11e7b6be0e6f373ae692d9aba1ab3b11), confirmado no GitHub durante a inspeção.
- **Candidato:** commit desta entrega na branch `foundation/nqf`. O registro externo de evidências contém o SHA exato.
- **Implementador da proposta:** Codex. **Revisão independente e aprovação do mantenedor:** pendentes.
- **Risco proposto:** R3 para a mudança completa. A validação de regressões de dados, cache e upgrade, a proveniência dos resultados e a autorização do deploy são os pontos de maior risco. Os controles de editor, navegação, design system e movimento exigem cobertura transversal R2. O inventário original foi mantido abaixo e a execução foi acrescentada ao final.
- **Estado após implementação:** BLOCKED para promoção. Nenhuma publicação feita como parte da Foundation.
- **Solicitação:** operacionalizar o NQF vigente com critérios mensuráveis, testes, evidências, NQI e NQG. Preservar código de produto, dados, arquitetura cognitiva, navegação, identidade visual, componentes e Motion Design.

## Requisitos e resultados no inventário inicial

| Requisito | Entrega nesta fase | Verificação e limite |
|---|---|---|
| Consultar fontes vigentes | AGENTS, NQF, modelo de relatório, design system, Shared Element Transitions, arquitetura cognitiva, package.json, lockfile e workflow Pages consultados no SHA de referência | Leitura integral dos cinco documentos do ZIP local NowWork-Foundation.zip, começando pelo Prompt Mestre. O ZIP local tinha 19.952 bytes e SHA-256 `ce1a0646fa5807ae9c4e3f476744187f0accda2345bf674f5309cd571ec0a224`. O comparativo binário confirmou a igualdade entre os dois arquivos ZIP. |
| Checklists e rastreabilidade | [Checklist](../checklists/NQS.md), [catálogo derivado](../controls.json) e [matriz de testes](../checklists/MATRIZ-DE-TESTES.md) para revisão | Cada controle possui ID normativo, força, domínio, peso de domínio, aceitação, evidência e gate proposto. Casos de teste não pontuam. |
| Baseline reproduzível e testes | Inspeção do SHA, fontes e resultados de etapas da execução histórica de CI | Instalação limpa, execução independente e testes de produto reservados à Fase B. |
| Evidências, NQI, NQG e CI | Critérios de aceitação e casos negativos propostos na matriz | Código, esquema executável e integração sujeitos ao G0. |
| Preservar produto e publicação | Esta entrega é uma proposta documental | Sem candidato, alteração de configurações, merge ou deploy. |

## Inventário do baseline

| Área | Constatação no baseline |
|---|---|
| Interface | Quatro áreas, rotas por hash e deep links. Design system usa `src/styles/tokens.css`, componentes de `src/components/ui.tsx`, Inter no corpo, Inter Tight nos títulos e costura de 2 px no token. O README ainda descreve Plus Jakarta Sans como padrão geral. |
| Movimento | Diretriz Shared Element Transitions e configuração em `src/lib/motion.ts` existentes. O anexo de Motion Design 1.0 traz referências calibráveis. Comparação quadro a quadro, interrupção e preferência reduzida ainda não exercitadas para esta mudança. |
| Editor e domínio | React, TypeScript, Tiptap/ProseMirror e Vitest. Foram localizadas 10 suítes no SHA para cognição, coleções, documentos, blocos do editor, motor, navegação, tipografia da seleção, armazenamento, atalhos e tabelas. Há casos existentes de dependências, priorização, revisão, backups, migração e conflitos no fallback. |
| Persistência e PWA | IndexedDB com fallback local. A normalização lê snapshots v1/v2 e produz v2. Vite gera o service worker e a revisão do cache a partir dos recursos do build. O contrato prevê compatibilidade histórica e recuperação por backup. A atualização entre builds e a recuperação em navegador real ainda precisam de evidência para o candidato. |
| Instalação e CI | Ações com Node 22, `npm install`, auditoria de produção, auditoria de dev informativa, Vitest, TypeScript/build e Pages. Há lockfile v3. O package.json oferece os scripts dev, build, preview e test; não define lint separado. |
| Evidência histórica | No [run 46345543718](https://github.com/Leo-yTnk/NowWork/actions/runs/46345543718) do baseline, o GitHub reportou sucesso para os jobs build e deploy e para as etapas de auditoria de produção, testes unitários e build. A auditoria de dev usa `|| true`. Seu status de etapa não comprova ausência de achados. O workflow examinado não executa NQI, E2E, comparação visual ou smoke pós-deploy. |
| Limite de inspeção | O caminho de trabalho não era um checkout Git e `git ls-remote https://github.com/leo-ytnk/NowWork HEAD` encerrou com código 1, erro de resolução. A inspeção usou arquivos e metadados do GitHub no SHA fixado. Uma cópia de trabalho vizinha tinha alterações de terceiros e foi deixada intacta. A enumeração remota integral e as proteções efetivas de main/Pages não foram confirmadas. |

## Escopo e critérios de aceitação para G0

1. Derivar os 62 controles, com pesos e forças da norma, em formato consumível. Aprovar a matriz e preservar a autoridade do NQF. Confirmar cobertura por controle com evidência da totalidade de suas condições.
2. Fixar baseline e ambiente, registrar versões, comandos, códigos de saída e logs, e reproduzir casos críticos com fixtures sintéticas. Prioridade inicial: dados, caderno, navegação, planejamento e revisão. O restante da matriz é validado conforme o risco e a aplicabilidade revisada.
3. Validar manifestos e proveniência em CI. Exigir associação a SHA, fase, caso, artefato, executor e revisão. Testar recusa de inconsistências, resultados obsoletos e ausência de jobs. Conservar falhas e tentativas anteriores.
4. Calcular NQI e mínimos sem arredondamento prévio. Exigir NQI ≥ 95, domínio aplicável ≥ 90, cobertura válida e conformidade MUST de 100%, ausência de bloqueios e revisão/autorização adequadas. Separar NQS-906 e G4 da autorização pré-deploy.
5. Implantar primeiro CI de PR sem publicação. Validar transição do Pages em ambiente isolado, preservar controles vigentes e exigir autorização antes de alterar proteções ou promover artefatos. Alterações de aplicação, migrações de dados, novos módulos e redesenho ficam fora desta proposta.

## Matriz de controles para aprovação

| Gate primário proposto | Controles | Estado |
|---|---|---|
| G0 | 901 | PENDING |
| G1 | 501–507, 806 | PENDING |
| G2 | 101–107, 201–207, 301–307, 401–407, 601–606, 701–706, 801–803, 805, 807–808 | PENDING |
| G3 | 804, 902–905, 907 | PENDING |
| G4 | 906 | PENDING |

A proposta mantém todos os controles pendentes e reserva NQS-906 ao pós-deploy. Aprovar a aplicabilidade por condição após verificar os recursos do baseline. Em especial, confirmar se o produto possui autenticação para DT-09 e avaliar a autorização de promoção do CI em FD-04/05. A existência de telemetria de campo e a exigência de iOS físico estão por confirmar. Ausência de ferramenta, ambiente ou execução não exclui controle. O mesmo artefato pode comprovar condições de mais de um controle ou apoiar fases seguintes quando permanecer válido para o SHA.

## Defeitos, riscos e recuperação

| ID | Severidade proposta | Origem | Constatação e tratamento |
|---|---|---|---|
| B-01 | P2, bloqueante para G3 enquanto NQS-905 estiver sem evidência | Baseline | O YAML Pages permite build/deploy via push em main ou dispatch sem NQI/G3 explícito. Verificar proteções e permissões externas ao YAML antes de concluir se há bypass efetivo. Projetar transição com proteção e gate final obrigatório. |
| B-02 | P2, bloqueante para G4 enquanto NQS-906 estiver sem evidência | Baseline | Workflow examinado termina no deploy da ação Pages. Adicionar verificação de identidade e smoke pós-deploy somente no fluxo autorizado. |
| B-03 | P3 | Baseline | Tipografia descrita no README diverge dos tokens e da diretriz de design. Usar os tokens como referência da inspeção. Qualquer correção documental entra no diff revisado após G0. |
| B-04 | P2, evidência pendente | Baseline | Ausência de matriz ampla e de proveniência NQF no workflow examinado. Reaproveitar Vitest e validar fluxos de navegador, instalação determinística e evidências. Confirmar outros workflows e ferramentas por inspeção de checkout exato. |

Nenhum P0/P1 foi confirmado pela inspeção documental. A avaliação de segurança e de produto ainda está pendente. O responsável pela correção dos achados será definido após G0.

**Plano de recuperação proposto:** manter alterações em branch de trabalho após aprovação, com baseline e artefato anterior identificados. Se o gate falhar, interromper a promoção e corrigir na branch, mantendo os logs. Se o G4 falhar após um deploy autorizado, registrar incidente, interromper novas promoções e, com autorização, voltar ao artefato anteriormente validado e repetir o smoke. Para problemas de dados, preservar a cópia local e validar restauração via backup sintético antes de orientar a recuperação. Reverter código não restaura dados.

## NQI e decisão NQG no inventário inicial

NQI_scope, NQI_product, cobertura válida e conformidade MUST ainda indefinidos para esta mudança. Abrangência documental: 62 controles em 9 domínios. A contagem não é cobertura de execução. Nenhuma exclusão N/A foi aprovada e nenhuma exceção foi solicitada.

| Gate | Estado | Condição para prosseguir |
|---|---|---|
| G0 Scope | PENDING | Revisão independente e aprovação de escopo, risco, baseline, matriz e recuperação |
| G1 Technical | PENDING | G0 e verificações técnicas para o candidato |
| G2 Product | PENDING | G0 e testes/evidências do candidato conforme matriz |
| G3 Release | PENDING | G0 a G2 válidos, NQI, mínimos, revisão e autorização |
| G4 Production | PENDING | Deploy previamente autorizado, identidade e smoke na URL publicada |

**Decisão final da Fase A:** PENDING. A solicitação da Fundação não equivale à aprovação do escopo e matriz exigida antes da Fase B. Sem branch ou candidato da Foundation, a execução histórica do baseline não credencia uma publicação nova.

### Verificação documental local da Fase A

A primeira conferência estrutural com PowerShell rejeitou a contagem esperada de 49 casos. A recontagem por IDs mostrou 51, incluindo oito casos complementares. A segunda conferência encerrou com código 0 e confirmou 62 IDs distintos, nove domínios, soma de pesos de 100%, correspondência de força com o checklist, 51 IDs de caso distintos e NQS-906 como único controle em G4. Essa verificação se aplica aos documentos de proposta. Nenhum teste de aplicativo ou de gate executável foi realizado.
## Execução após o inventário

O mantenedor solicitou prosseguir integralmente e reservou a aplicação ao site para si. O pedido foi interpretado como autorização de implementação na branch de trabalho para o escopo R3 da Fase A. Nenhum resultado técnico é tratado como revisão independente ou autorização de publicação.

| Entrega | Resultado observado | Limitação |
|---|---|---|
| Catálogo, matriz e manifesto | 62 controles e 51 casos com mapeamento. O validador confirma pesos, tipos e textos contra a norma. O manifesto valida campos, SHA, artefatos por checksum e independência declarada. | Confirmação da pessoa revisora e proveniência dependem dos registros externos. |
| Pontuação e gate de CI | Pontuação por domínio e escopo com limiares exatos, cobertura, MUST, bloqueios e distinção de G4. O CI de PR exige jobs técnicos e de produto do SHA esperado. | A decisão de release continua condicionada às evidências e à autorização verificadas pelo mantenedor. As proteções do GitHub e a transição do Pages não foram alteradas. |
| Baseline e candidato | Node 22.23.5, npm 11.19.1, instalação pelo lockfile. 52 testes de domínio passaram em ambos. Build passou em ambos, com aviso preexistente de tamanho de chunk. Os 107 arquivos de saída têm SHA-256 idênticos. | Identidade de bytes cobre o build comparado, sem inferir desempenho de campo ou compatibilidade em aparelho físico. |
| Testes de navegador | Chromium e Firefox passaram nos seis testes de cada motor. Incluem nove viewports, dois temas, teclado, tarefas offline, caderno, flashcard e axe nas quatro áreas. | WebKit Linux não iniciou por falta de bibliotecas GTK 4/Graphene. O Chromium do sistema estava incompleto e o download padrão do Playwright foi barrado, então a execução local usou Chromium avulso. Safari/iOS real, revisão manual ampla de acessibilidade, traces de movimento e métricas de campo seguem pendentes. |
| Segurança | Auditoria de produção do baseline reportou zero achados. O CI do candidato repete a auditoria e preserva o workflow Pages original. | Conclusão de scanner é limitada à fonte e ao momento da consulta. |
| Reversão | Guia com verificação SHA-256 de build, interrupção de promoção, reversão via Git, retomada de artefato anterior e validação de G4. | Rollback em produção e recuperação real não foram acionados. |

Dependências novas de desenvolvimento: Playwright para interação em motores de navegador, screenshots e traces (Apache-2.0) e axe-core para auditorias automatizadas (MPL-2.0). A comparação de builds confirma ausência de aumento nos arquivos distribuídos neste ambiente.

**Estado NQG do candidato:** G0 autorizado para preparação conforme pedido registrado acima. G1 tem evidência técnica local, com revisão pendente. G2 segue bloqueado pela cobertura incompleta. G3 bloqueado enquanto faltarem evidências, revisão e autorização. G4 aguarda publicação autorizada. NQI de escopo e NQI de produto permanecem indefinidos até existir manifesto válido revisado. A branch principal e o site não foram modificados por esta entrega.

## Preparação da integração com o NQF 2.0

A main avançou para `2601b19a5e03cbaedba990049fa3b03df035393a`. O candidato foi reaplicado sobre esse SHA, preservando a revisão de governança. O catálogo, o esquema, o guia e o teste de versão foram sincronizados com o NQF 2.0. Os pesos e limiares foram mantidos. Para reverter a Foundation após uma eventual integração, reverta apenas o commit que a introduzir, preservando o NQF 2.0. O CI do candidato anterior constitui histórico. A liberação depende da avaliação no novo SHA e da verificação independente proporcional ao risco.
