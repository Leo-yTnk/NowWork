# AGENTS.md — Instruções obrigatórias do NowWork

> [!IMPORTANT]
> **Leitura obrigatória em toda tarefa:** [`quality/NQF.md`](quality/NQF.md) é a norma central de qualidade do NowWork. Consulte a versão vigente antes de planejar ou alterar qualquer arquivo; releia os controles aplicáveis antes de finalizar, solicitar merge ou publicar. Isto vale também para correções pequenas, documentação, revisões e trabalho de agentes delegados. Registre a versão consultada no relatório. Se não for possível acessar a norma, informe o bloqueio e não declare conformidade. Instruções de subdiretórios complementam, mas não dispensam, os controles obrigatórios.

> **Padrões técnicos complementares (NEF):** consulte [NEF 1.0](docs/standards/NEF.md) e as normas/protocolos pertinentes, em especial [Component System](docs/protocols/component-system.md) e [Motion System](docs/protocols/motion-system.md) para UI. O NQF permanece soberano para avaliação e gates. Os documentos candidatos só entram em vigor após adoção e revisão pelo mantenedor.

Antes de qualquer alteração, leia `quality/NQF.md` e siga NQS, NQI e NQG. A norma vale para qualquer agente, inclusive quem altera testes, workflows, tokens, dados ou documentação.

1. Inspecione o repositório e o estado atual. Registre objetivo, escopo, risco, critérios de aceitação, baseline, matriz de controles e plano de recuperação.
2. Preserve dados, funcionalidades, design system, preferências e mudanças de terceiros. Corrija a causa raiz; use componentes e tokens canônicos. Não expanda escopo sem justificativa e autorização.
3. Execute os testes exigidos pelo risco. Valide cenários negativos e regressões. Não use uma captura estática para provar interação, nem build aprovado para provar funcionalidade. Não remova testes, regras ou proteções para obter PASS.
4. Registre todas as falhas, comandos e evidências válidas para o SHA candidato. Não invente resultados, não marque N/A para esconder ausência de teste, não declare teste real quando foi emulação e não se aprove como único revisor.
5. Calcule NQI pela matriz aprovada, sem arredondar previamente. A aprovação exige NQI ≥ 95, cada domínio ≥ 90, 100% de cobertura, 100% de MUST aplicáveis, zero bloqueios e revisão/autorização apropriadas.
6. Respeite todos os gates; não publique nem contorne checks obrigatórios. Caso faltem ferramentas, permissões, revisão ou evidências, mantenha o estado PENDING/BLOCKED e informe o que foi efetivamente feito. Se o mantenedor autorizar deploy, valide a produção separadamente.
7. Entregue o relatório conforme `quality/RELEASE-REPORT.md` e indique explicitamente o que foi solicitado, implementado, verificado e o que ainda não foi verificado. Nenhum agente pode alterar pesos, aplicabilidade ou critérios para aprovar a própria mudança.

A prioridade é a qualidade verificável, não a velocidade, a quantidade de código ou a aparência de conclusão.
