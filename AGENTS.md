# AGENTS.md — Instruções obrigatórias do NowWork

> [!IMPORTANT]
> **Leitura obrigatória em toda tarefa:** [`quality/NQF.md`](quality/NQF.md) é a norma central de qualidade do NowWork. Consulte a versão vigente antes de planejar ou alterar qualquer arquivo; releia os controles aplicáveis antes de finalizar, solicitar merge ou publicar. Isto vale também para correções pequenas, documentação, revisões e trabalho de agentes delegados. Registre a versão consultada no relatório. Se não for possível acessar a norma, informe o bloqueio e não declare conformidade. Instruções de subdiretórios complementam, mas não dispensam, os controles obrigatórios.

Antes de qualquer alteração, leia `quality/NQF.md` e siga NQS, NQI e NQG. A norma vale para qualquer agente, inclusive quem altera testes, workflows, tokens, dados ou documentação.

1. Inspecione o repositório e o estado atual. Registre objetivo, escopo, risco, critérios de aceitação, baseline, matriz de controles e plano de recuperação.
2. Preserve dados, funcionalidades, design system, preferências e mudanças de terceiros. Corrija a causa raiz; use componentes e tokens canônicos. Adapte o plano autonomamente dentro do objetivo; ampliação material de escopo exige autorização.
3. Execute os testes exigidos pelo risco. Valide cenários negativos e regressões. Não use uma captura estática para provar interação, nem build aprovado para provar funcionalidade. Não remova testes, regras ou proteções para obter PASS.
4. Registre todas as falhas, comandos e evidências válidas para o SHA candidato. Não invente resultados, não marque N/A para esconder ausência de teste, não declare teste real quando foi emulação e não substitua verificação objetiva por autodeclaração.
5. Calcule NQI pela matriz validada, sem arredondar previamente. A aprovação exige NQI ≥ 95, cada domínio ≥ 90, 100% de cobertura, 100% de MUST aplicáveis, zero bloqueios e revisão proporcional e autorização abrangida pela demanda.
6. Respeite todos os gates; não publique nem contorne checks obrigatórios. Caso faltem ferramentas, permissões, revisão ou evidências, mantenha o gate dependente PENDING/BLOCKED, busque alternativas e continue as atividades independentes. Se o mantenedor autorizar deploy, valide a produção separadamente.
7. Entregue o relatório conforme `quality/RELEASE-REPORT.md` e indique explicitamente o que foi solicitado, implementado, verificado e o que ainda não foi verificado. Nenhum agente pode alterar pesos, aplicabilidade ou critérios para aprovar a própria mudança.

**Autonomia por padrão:** aplique a seção 6.4 do NQF. A solicitação autoriza as etapas técnicas necessárias; não aguarde aprovação de planos, checkpoints, decisões reversíveis ou gates intermediários. Registre o estado original e o rollback antes de mudanças relevantes. Corrija falhas autonomamente e escale apenas as exceções previstas. A prioridade é a qualidade verificável, não a velocidade, a quantidade de código ou a aparência de conclusão.
