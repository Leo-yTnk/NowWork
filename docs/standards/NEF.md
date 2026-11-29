# NEF 1.0 — NowWork Engineering Framework

Status: candidato à adoção · 29/11/2026. Norma interna, não certificação externa. Aplicação subordinada ao [NEF](NEF.md) e ao [NQF 1.0](../../quality/NQF.md). MUST = obrigatório quando aplicável; SHOULD = recomendado, com justificativa para desvio. A aprovação é determinada pelo NQF, sem pontuação paralela.

## 1. Constituição
O NEF organiza as normas técnicas; o NQF permanece a autoridade de avaliação, seus controles, pesos e gates não são alterados. O escopo autorizado pelo mantenedor e os controles de segurança, dados e qualidade orientam toda mudança. Conflitos normativos MUST ser registrados e resolvidos pelo mantenedor, não por precedência inventada. Regras de produto aprovadas e específicas prevalecem sobre sugestões genéricas sem dispensar o NQF.

| Norma | Responsabilidade | Protocolos |
|---|---|---|
| [NQF](../../quality/NQF.md) | NQS, NQI, NQG | Relatório existente |
| [NAS](NAS.md) | Arquitetura | [Editor](../protocols/editor.md), [ADR](../protocols/decision-records.md), [dívida](../protocols/technical-debt.md), [performance](../protocols/performance-budget.md) |
| [NDS](NDS.md) | Design | [Component](../protocols/component-system.md), [Motion](../protocols/motion-system.md), [acessibilidade](../protocols/accessibility.md) |
| [NCS](NCS.md) | Código | [agentes](../protocols/ai-agent.md) |
| [NDP](NDP.md) | Dados | [recuperação](../protocols/disaster-recovery.md) |
| [NSS](NSS.md) | Segurança | controles de ameaça e privacidade |
| [NLS](NLS.md) | Aprendizagem | arquitetura cognitiva existente |
| [NRS](NRS.md) | Release | recuperação e gates |
| [NOS](NOS.md) | Operações | performance e incidentes |

## 2. Aplicação
1. Ler AGENTS, NQF e normas/protocolos pertinentes; registrar versão, risco, baseline e matriz para G0.
2. Planejar com contratos, critérios de aceitação e reversão; registrar ADR quando houver decisão duradoura.
3. Implementar na fonte canônica, preservando compatibilidade; testar casos positivos, negativos e regressão.
4. Registrar evidências por controle NQS; revisão independente e decisão NQG antes da promoção.
5. Validar produção separadamente. Nenhuma existência de norma, teste ou documentação implica conformidade automaticamente.

## 3. Governança
Mantenedor aprova versões e exceções, implementador executa, revisor independente avalia, CI executa controles reproduzíveis. Cada mudança de norma MUST possuir versão, motivo, impacto, migração e revisão. SemVer para normas: major incompatível, minor adição compatível, patch editorial. Revisar em incidentes e mudanças estruturais. Não enfraquecer NQF, nem criar burocracia desnecessária: registrar apenas decisões e evidências úteis. A implantação é incremental; inventariar desvios, priorizar P0/P1 e corrigir no escopo, sem alegar auditoria integral.

## 4. Estado inicial
Este conjunto documenta requisitos, não instala enforcement automático. A referência de implementação é a árvore do NowWork na data de elaboração: React/TypeScript/Vite, Tiptap, Motion, armazenamento local e GitHub Pages. Componentes/tokens existentes devem ser reutilizados, e nomes de arquivos não comprovam aderência.
