# NowWork Quality Framework (NQF) 2.0

**Status:** norma interna revisada · 07/12/2026  
**Abrangência:** código, interface, conteúdo, dados, infraestrutura, dependências, documentação e publicação do NowWork.  
**Autoridade:** mantenedor do projeto. Vigente a partir da integração ao repositório por solicitação do mantenedor. Não constitui certificação externa.

> [!IMPORTANT]
> **Leitura obrigatória antes de qualquer trabalho no NowWork.** Todos os agentes e colaboradores devem consultar a versão vigente deste documento no início de cada tarefa, antes de implementar alterações e novamente antes de solicitar aprovação, merge ou publicação. Não presumir conformidade sem evidências. Se algum controle obrigatório não puder ser validado, informar PENDING/BLOCKED; não contornar o NQG.
>
> Instruções operacionais: [`AGENTS.md`](../AGENTS.md). Modelo de evidências: [`RELEASE-REPORT.md`](RELEASE-REPORT.md). Diretriz de movimento complementar: [`Shared Element Transitions`](../docs/shared-element-transitions.md).

## 1. Constituição da qualidade

O NQF é composto pelo NQS (requisitos), NQI (medição) e NQG (decisão). Nenhum agente pode declarar uma tarefa concluída, aprovada ou publicada sem distinguir esses três estados. Qualidade deve ser demonstrada, não presumida.

- **MUST (M):** requisito obrigatório quando aplicável; falha, pendência, evidência inválida ou não execução bloqueia o gate correspondente.
- **SHOULD (S):** requisito de qualidade pontuado; seu descumprimento exige registro, não é automaticamente eliminatório, salvo quando caracteriza uma falha bloqueante.
- **MAY:** recomendação opcional; não pontua sem ser formalizada em controle.
- A solicitação específica do mantenedor define o escopo funcional, mas não dispensa controles de integridade, segurança ou honestidade das evidências.
- Regras específicas do design system e arquitetura aprovados complementam o NQS. Em caso de conflito, documentar e resolver autonomamente quando houver solução compatível; escalar apenas conflitos normativos insolúveis.
- Não confundir ausência de defeitos observados com prova de ausência de todos os defeitos.
- Não declarar teste, aprovação humana, publicação ou uso de ferramentas que não ocorreram.
- O mantenedor define objetivos, política e exceções; o implementador executa autonomamente; a revisão independente pode ser realizada por outro agente ou por CI para critérios objetivamente verificáveis. Agentes não podem simular identidades ou revisões inexistentes.

## 2. Ciclo obrigatório de mudança

1. Inspecionar instruções do repositório, branch, diff inicial, dependências, design system e fluxos afetados. Preservar alterações de terceiros.
2. Registrar identificador, objetivo, critérios de aceitação verificáveis, risco, impacto direto/indireto, matriz de controles, baseline e plano de reversão.
3. Reproduzir defeitos quando possível; preservar a evidência anterior à mudança. Para uma funcionalidade nova, documentar o comportamento anterior ou a inexistência dela.
4. Implementar a menor solução coerente com a arquitetura. Alterar o componente/token canônico antes de criar exceções locais. Evitar mudanças fora do escopo.
5. Executar verificações estáticas, testes unitários, integração, fluxos reais, regressão visual, segurança e desempenho conforme a matriz. Corrigir e repetir até obter resultado válido. Não mascarar erros nem alterar expectativas apenas para fazer testes passarem.
6. Emitir relatório com SHA, resultados, artefatos, defeitos restantes, pontuação e decisão proposta. Resultados anteriores ficam inválidos se o código relevante ou o ambiente mudar.
7. Validar autonomamente NQG pré-merge/pré-deploy, com revisão independente proporcional ao risco. Publicar quando a demanda autorizar e os controles estiverem satisfeitos, respeitando proteções existentes.
8. Validar a versão publicada, conferir SHA/identificador do build, cache/PWA, rotas e fluxos essenciais. Se falhar, registrar incidente, interromper promoção e executar recuperação segura já abrangida pela autorização da demanda.

### 2.1 Risco e extensão mínima

| Nível | Exemplo | Validação mínima |
|---|---|---|
| R0 | Documentação sem efeito executável | Diff, links/referências, regras normativas e CI obrigatório existente |
| R1 | Correção isolada de componente | Build, tipos/lint aplicáveis, testes afetados, smoke de fluxos essenciais, estados e viewports pertinentes |
| R2 | Alteração de navegação, design system, editor ou funcionalidade transversal | R1 + regressão integrada, matriz visual completa para áreas afetadas, teclado/toque, acessibilidade, desempenho quando afetado, revisão independente |
| R3 | Persistência, migração, sincronização, autenticação, PWA/cache, segurança ou reestruturação crítica | R2 + testes de falha, upgrade de versão anterior, recuperação/backup/rollback, inspeção de segurança, revisão independente reforçada antes da publicação; autorização humana apenas nas exceções da seção 6.4 |

O maior risco identificado governa a mudança. Mudança em testes, snapshots, gates ou políticas não pode ser classificada R0 por ser “só documentação/configuração”. Redução de risco exige justificativa independente. A matriz de aplicabilidade é registrada e validada antes da implementação, sem espera por aprovação humana; achados novos podem ampliar a matriz com justificativa.

## 3. NQS — catálogo de controles

Cada linha possui ID estável, força normativa, condição de aceitação e evidência mínima. Em controles com múltiplas condições, todas as condições aplicáveis devem passar. Os exemplos de ferramentas não prescrevem uma dependência nova: usar ferramentas já presentes quando adequadas. Os controles MUST são cumulativos, não alternativas. Controles de UX qualitativa exigem roteiro e observação verificável, não somente opinião do implementador.

### NQS-100 — Design & Visual Quality (15%)

| ID | Tipo | Requisito e aceitação | Evidência mínima |
|---|---|---|---|
| 101 | M | Usar tokens canônicos de cor, tipografia, espaçamento, raio, elevação, borda e movimento. Sem valores locais divergentes não autorizados. | Diff, inventário de tokens e verificação de estilos computados |
| 102 | M | Reutilizar componentes canônicos. Variantes e estados compartilhados são definidos na origem; não duplicar CSS/JS para reproduzi-los. | Mapa componente→uso, diff e testes da variante |
| 103 | M | Preservar identidade aprovada, incluindo costura nos cards elegíveis, consistência do contorno e estados de interação, sem bordas duplas indevidas. | Capturas claro/escuro e estados relevantes; comparação com referência |
| 104 | M | Layout adaptável sem sobreposição, truncamento indevido, distorção, salto não intencional ou overflow horizontal da página; áreas roláveis intencionais são permitidas. | Capturas e asserções geométricas por viewport |
| 105 | M | Validar contraste, legibilidade, hierarquia, foco e estados normal, hover quando disponível, pressed, selected, disabled, loading, erro e vazio quando aplicáveis. | Matriz de estados, capturas e testes de contraste |
| 106 | S | Otimizar alinhamento, ritmo visual e densidade; evitar níveis redundantes de containers, ornamentos e textos. | Revisão visual com anotações antes/depois |
| 107 | S | Demonstrar coerência entre telas com componentes equivalentes e preservar referências visuais já aprovadas. | Comparativo de telas e revisão independente |

### NQS-200 — User Experience & Learning (15%)

| ID | Tipo | Requisito e aceitação | Evidência mínima |
|---|---|---|---|
| 201 | M | Preservar as áreas Hoje, Planejar, Matérias e Estudar e seus fluxos principais, salvo mudança explícita autorizada. | Teste de navegação e mapa de rotas |
| 202 | M | Toda ação relevante tem feedback, estado de progresso quando necessário e tratamento de erro acionável; não exibir sucesso falso. | Testes de sucesso, erro e latência |
| 203 | M | Ações destrutivas exigem confirmação proporcional ou desfazer confiável quando reversível; não perder edições não salvas silenciosamente. | Cenários de confirmação/cancelamento/desfazer |
| 204 | M | Navegação respeita voltar/avançar, links diretos, recarga e posição/foco quando pertinente. Sem armadilhas de navegação. | E2E de histórico, deep link e recarga |
| 205 | M | Alterações educacionais preservam conteúdo e objetivos de aprendizagem; não inventar fontes, respostas ou resultados; validar gabaritos e regras alteradas. | Revisão de conteúdo, casos de cálculo e fontes quando pertinentes |
| 206 | S | Não aumentar etapas obrigatórias em fluxos existentes sem justificativa; comparar ações, tempo e decisões do usuário antes/depois. | Roteiro cronometrado e contagem de ações |
| 207 | S | Reduzir carga cognitiva extrínseca com hierarquia, agrupamento, ações claras e redução de tarefas administrativas redundantes. | Avaliação heurística, roteiro e limitações registradas |

### NQS-300 — Motion & Interaction (10%)

A Diretriz de Animações e Interações Físicas 1.0 é referência subordinada. Sua integração deve preservar os princípios e valores de referência; parâmetros de mola e limiares de gesto são calibráveis, não constantes obrigatórias universais.

| ID | Tipo | Requisito e aceitação | Evidência mínima |
|---|---|---|---|
| 301 | M | Preservar continuidade espacial e identidade visual nas transições elegíveis; elementos compartilhados não devem aparecer duplicados ao usuário nem teleportar sem necessidade. | Gravação de ida e volta; inspeção quadro a quadro quando necessário |
| 302 | M | Animações interativas são interrompíveis e reversíveis quando aplicável; novo gesto parte do estado atual sem espera artificial. | Teste de interação rápida/reversa durante a animação |
| 303 | M | Gestos diretos seguem o apontador, respeitam áreas seguras, não bloqueiam rolagem normal e possuem alternativa acessível. | Testes toque/mouse/teclado e limites |
| 304 | M | Respeitar prefers-reduced-motion; manter o resultado funcional sem parallax, oscilações ou deslocamentos desnecessários. | Teste automatizado da preferência e gravação |
| 305 | M | Não deformar texto/ícones, congelar ações, causar oscilações prolongadas nem criar animação contínua sem necessidade. | Gravação, trace e cenários de interrupção |
| 306 | S | Preferir transform/opacity e técnicas eficientes; comparar frame pacing e tarefas longas sob ambiente documentado. Buscar 60 FPS em dispositivo capaz, sem prometer taxa fixa universal. | Trace de desempenho e comparação com baseline |
| 307 | S | Calibrar molas, resistência progressiva, duração e aceleração conforme a diretriz; justificar exceções com evidência visual. | Parâmetros, gravação e avaliação comparativa |

### NQS-400 — Functional Quality (20%)

| ID | Tipo | Requisito e aceitação | Evidência mínima |
|---|---|---|---|
| 401 | M | Todos os critérios de aceitação explícitos passam, inclusive casos limites e estados alternativos. | Matriz requisito→teste→resultado |
| 402 | M | Defeitos corrigidos têm teste de regressão quando automatizável; demonstrar falha no baseline e sucesso após correção ou justificar por que não foi possível reproduzir. | Teste e logs antes/depois |
| 403 | M | Fluxos críticos existentes continuam funcionando: navegação, criação/edição/remoção de conteúdo, tarefas e revisão conforme funções presentes. | Smoke E2E e testes afetados |
| 404 | M | Estados vazio, carregando, erro, offline e recuperação são tratados quando pertinentes. | Simulação dos estados e resultado esperado |
| 405 | M | Entradas inválidas, concorrência, toques repetidos, ações interrompidas e recarga não criam corrupção, duplicação ou inconsistência. | Casos negativos e de concorrência pertinentes |
| 406 | M | Editor preserva formatação, seleção e conteúdo em serialização/recarga, colagem e operações relevantes quando afetado. | Round-trip de documentos e E2E do editor |
| 407 | S | Aumentar cobertura de casos relevantes sem testes frágeis, redundantes ou dependentes de tempos arbitrários. | Diff de testes e relatório de cobertura pertinente |

### NQS-500 — Technical Quality (10%)

| ID | Tipo | Requisito e aceitação | Evidência mínima |
|---|---|---|---|
| 501 | M | Build de produção, tipos, lint e testes configurados obrigatórios passam. Não introduzir novos avisos relevantes sem resolução. | Comandos, códigos de saída e logs |
| 502 | M | Respeitar arquitetura existente; separar domínio, dados e apresentação; não introduzir duplicação ou dependência circular injustificada. | Diff, inspeção de arquitetura e teste quando disponível |
| 503 | M | Não desabilitar regras, testes, checagens ou tratamento de erros para obter aprovação; alterações legítimas nessas regras exigem revisão independente. | Diff de configs, testes e workflows |
| 504 | M | Dependências novas possuem justificativa, licença compatível, análise de segurança e impacto de tamanho; lockfile coerente. | Diff de dependências e relatórios pertinentes |
| 505 | M | Nenhum segredo, dado pessoal real, debug sensível ou artefato desnecessário entra no commit. | Inspeção do diff e secret scanning |
| 506 | S | Código legível, com nomes claros, tipos úteis, responsabilidades delimitadas e comentários apenas quando acrescentam contexto. | Revisão de código |
| 507 | S | Reduzir dívida técnica no escopo sem refatoração expansiva; manter documentação arquitetural atualizada quando pertinente. | Diff e registro de dívida |

### NQS-600 — Performance & Compatibility (10%)

| ID | Tipo | Requisito e aceitação | Evidência mínima |
|---|---|---|---|
| 601 | M | Fluxos afetados não introduzem regressão de desempenho material em cenário controlado, conforme orçamento da seção 5. | Medições repetidas baseline/candidato |
| 602 | M | Não introduzir travamentos, loop de renderização, vazamentos demonstráveis ou trabalho desnecessário na thread principal. | Trace, teste repetido de navegação e interação |
| 603 | M | Compatibilidade com navegadores e classes de dispositivo da matriz aplicável; distinguir emulação de teste real. | Relatório por navegador/viewport/dispositivo |
| 604 | M | Sem novos erros não tratados de console, falhas de recursos essenciais ou requisições indevidas em fluxos validados. | Logs de console e rede, allowlist de problemas conhecidos |
| 605 | S | Perseguir LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1 no p75 em dados de campo separados por mobile/desktop; laboratório é proxy, não comprovação de campo. | Dados de campo quando disponíveis, ou estado pendente explícito |
| 606 | S | Otimizar bundle, recursos, carregamento inicial, cache e renderizações sem prejudicar acessibilidade ou funcionalidade. | Relatório de tamanho e perfil comparativo |

### NQS-700 — Accessibility (5%)

| ID | Tipo | Requisito e aceitação | Evidência mínima |
|---|---|---|---|
| 701 | M | Meta WCAG 2.2 AA: fluxos alterados passam nos critérios A/AA aplicáveis; não alegar conformidade integral sem avaliação integral. | Matriz de critérios, auditoria automática e revisão manual |
| 702 | M | Todas as ações essenciais acessíveis por teclado, ordem de foco lógica e foco visível; estilizar foco em vez de removê-lo. | Roteiro Tab/Shift+Tab/Enter/Escape |
| 703 | M | Controles têm nome, papel e estado acessíveis; sem ícones sem rótulo acessível, armadilhas ou anúncios enganosos. | Árvore de acessibilidade e teste manual |
| 704 | M | Contraste mínimo aplicável: 4,5:1 para texto normal, 3:1 para texto grande e componentes visuais relevantes, respeitadas as exceções WCAG. | Medição em ambos os temas e estados |
| 705 | M | Alvos de toque seguem WCAG 2.2 AA (24×24 CSS px ou exceção válida); referência interna de 44×44 para ações principais quando viável. Reflow a 320 CSS px, zoom de texto e ausência de bloqueio de gestos essenciais. | Medição, zoom/reflow e testes de interação |
| 706 | S | Testar com leitor de tela representativo e refinar feedback de erros/atualizações dinâmicas; registrar limitações de cobertura. | Roteiro VoiceOver/NVDA ou equivalente |

### NQS-800 — Data & Security (10%)

| ID | Tipo | Requisito e aceitação | Evidência mínima |
|---|---|---|---|
| 801 | M | Dados existentes preservados em edição, recarga, upgrade e falha; validar com fixtures sintéticas representativas. | Comparação antes/depois de dados, round-trip |
| 802 | M | PWA/offline, cache e atualização não apagam dados ou impedem recuperação; quando afetados, testar versões anterior e candidata e reconexão. | E2E offline/reload/upgrade/reconnect |
| 803 | M | Migrações têm estratégia de backup, recuperação e compatibilidade; rollback de código sozinho não é recuperação de dados. | Teste de migração e restauração em ambiente seguro |
| 804 | M | Autenticação/autorização quando presentes: impedir acesso indevido, vazamento entre contas e confiança exclusiva no cliente para decisões do servidor. | Testes de acesso permitido/negado e inspeção |
| 805 | M | Sanitizar entradas e saídas conforme contexto, impedir execução não autorizada de HTML/script, proteger segredos e validar dependências. | Casos negativos, análise de segurança e diff |
| 806 | M | Não introduzir ou manter no escopo vulnerabilidades críticas/altas confirmadas e exploráveis sem mitigação validada; achados incertos exigem triagem independente. | Scanner, triagem, evidência de mitigação |
| 807 | M | Minimizar dados coletados; não registrar conteúdo pessoal em evidências, logs, analytics ou screenshots sem autorização e proteção apropriada. | Inspeção de fluxos e dados sintéticos |
| 808 | S | Melhorar resiliência e diagnóstico seguro de falhas, sem ampliar a coleta de dados desnecessariamente. | Testes de recuperação e revisão de privacidade |

### NQS-900 — Release Management (5%)

| ID | Tipo | Requisito e aceitação | Evidência mínima |
|---|---|---|---|
| 901 | M | Escopo, risco, baseline, matriz de aplicabilidade e critérios de aceitação registrados e revisados. | Relatório versionado |
| 902 | M | Todos os controles obrigatórios aplicáveis possuem evidência válida para o SHA avaliado. | Manifesto de evidências e resultados CI |
| 903 | M | Nenhuma aprovação por autodeclaração exclusiva do implementador; evidência objetiva independente da opinião do executor, revisão proporcional ao risco e autorização humana apenas nas exceções da seção 6.4. | Identidade do revisor ou verificador automatizado, registro CI e decisão |
| 904 | M | Changelog e versão quando cabíveis, limitações, riscos restantes, instruções de recuperação e impacto documentados. | Changelog, plano de recuperação e relatório |
| 905 | M | Gates não podem ser contornados via push direto não protegido, workflow skip, rerun seletivo, snapshot regenerado sem revisão ou resultado obsoleto. | Configuração de proteção e logs de execução |
| 906 | M | Após deploy autorizado, confirmar identidade do artefato publicado e executar smoke no endereço publicado; falha impede declarar release validada. | URL, SHA/build, timestamp e resultados pós-deploy |
| 907 | S | Evidências organizadas, reproduzíveis e úteis à próxima manutenção; defeitos recorrentes geram controles preventivos. | Relatório de evidências e registro de ações |

O controle 906 é avaliado exclusivamente no gate pós-deploy; não se exige que a publicação já tenha ocorrido para autorizar o deploy. Os demais controles entram na fase correspondente. O catálogo não comprova que as funcionalidades enumeradas já existem.

## 4. NQI — modelo de cálculo

### 4.1 Estados de cada controle

PASS: todas as condições aplicáveis demonstradas; FAIL: pelo menos uma condição falhou; PENDING: ainda não executado/concluído; INVALID: evidência incompleta, inválida ou obsoleta; N/A: não aplicável, com justificativa e aprovação independente. Ausência de evidência não é N/A. Uma exceção autorizada não muda FAIL para PASS.

Para cada fase e domínio, considerar somente controles aplicáveis à fase e ao escopo aprovado. PASS vale 1; FAIL, PENDING e INVALID valem 0. N/A validado não entra no denominador. Todos os controles têm peso igual dentro de seu domínio nesta versão. Para evitar granularidade manipulada, não dividir/agrupar controles nem alterar seus pesos durante uma atualização.

- D_j = 100 × número de PASS / número de controles aplicáveis no domínio j.
- NQI_scope = soma(w_j × D_j) / soma(w_j), para domínios com ao menos um controle aplicável.
- Cobertura = 100 × (PASS + FAIL) / controles aplicáveis; PENDING e INVALID não contam como executados validamente.
- Conformidade obrigatória = 100 × PASS obrigatórios / obrigatórios aplicáveis.
- Domínio integralmente N/A aparece como «não avaliado», não como 100. Se não houver nenhum controle aplicável, NQI indefinido e gate bloqueado.
- Reportar também a abrangência: quantidade de controles e domínios avaliados em relação ao catálogo da fase. Um NQI de escopo não comprova qualidade integral do produto.
- Para NQI_product, executar auditoria completa periódica com catálogo integral aplicável ao produto e baseline estável. Não comparar scores de escopos diferentes como se fossem equivalentes.

### 4.2 Decisão quantitativa proposta

| Indicador | Requisito de aprovação padrão |
|---|---|
| NQI_scope | ≥ 95, sem arredondar antes da comparação |
| Cada domínio aplicável | ≥ 90 |
| Cobertura válida | 100% |
| Conformidade MUST | 100% |
| Defeitos bloqueantes | 0 |
| Revisão e evidências exigidas | completas |

Classificações informativas: 98–100 excelência; 95–<98 aprovado quantitativamente; 90–<95 revisão; abaixo de 90 insuficiente. O NQG sempre prevalece sobre essa classificação.

**Exemplo:** todos os nove domínios pontuam 100, exceto Data & Security, com 75. O NQI é 97,5. Mesmo assim o NQG bloqueia por domínio abaixo de 90 e, se houver MUST falho, por não conformidade obrigatória.

A regra de mínimo por domínio é deliberadamente rigorosa: em um domínio com sete controles, um FAIL deixa 85,71 e bloqueia, mesmo que seja SHOULD. A revisão inicial da norma pode recalibrar essa granularidade de forma geral, nunca durante uma mudança para obter aprovação.

### 4.3 Política contra manipulação

Não aceitar autoconfiança do agente como dado, pontuação manual sem mapeamento, N/A retroativo, desativação de testes, alteração de baseline não revisada, seleção apenas de casos favoráveis, testes mockados apresentados como reais, rerun de falhas até ocultá-las, nem comparação de ambientes diferentes. Flakiness deve ser investigada e registrada; execução instável não serve como evidência conclusiva de PASS. Conservar histórico de falhas e correções.

## 5. Protocolo de testes e evidências

### 5.1 Matriz de referência

| Viewport CSS px | Uso de referência |
|---|---|
| 320×568 | Reflow e menor largura |
| 375×667 | Mobile compacto |
| 390×844 | Mobile típico |
| 430×932 | Mobile amplo |
| 768×1024 | Tablet retrato |
| 1024×768 | Tablet paisagem / desktop compacto |
| 1280×720 | Desktop compacto |
| 1440×900 | Desktop de referência |
| 1920×1080 | Desktop amplo |

Testar claro/escuro (e preferência automática se presente); teclado, mouse e toque conforme impacto; rotação, teclado virtual, safe areas, zoom/reflow, modo de movimento reduzido e conectividade offline quando relevantes. R1: classes afetadas e limites de quebra adjacentes; R2/R3: matriz completa de viewports para áreas afetadas, ambos os temas e fluxo representativo por motor Chromium, WebKit e Firefox; adaptar com revisão independente quando combinação não aplicável. Testes em WebKit emulado não equivalem a Safari real no iOS; validar dispositivo real para riscos específicos de iOS/PWA ou registrar pendência bloqueante se exigido pelo risco. Nunca afirmar que todas as combinações foram verificadas se não foram.

Para regressão visual: baseline e candidato com mesmo navegador, fontes, viewport, DPR, dados sintéticos, tema e estado; congelar valores dinâmicos relevantes; guardar imagens e diffs; revisar manualmente diferenças intencionais; não usar tolerância ampla que esconda defeitos. Comparação de pixels auxilia, não substitui avaliação visual.

### 5.2 Orçamentos iniciais de desempenho

Para laboratório: fixar dispositivo/CPU/rede, browser, build e fixtures; separar cache frio/quente; executar no mínimo 5 medições por cenário e comparar medianas, com valores individuais e dispersão. Investigar repetição instável e resultado próximo do limiar, aumentando amostra. Proposta inicial: regressão superior a 10% na mediana e a 100 ms em métricas de tempo de carregamento, ou a 20 ms nas métricas de latência de interação comparáveis, é bloqueante salvo demonstração independente de ruído ou mudança de orçamento aprovada antes da implementação. Para CLS, aumento absoluto superior a 0,02 é alerta para investigação e não pode levar cenário antes saudável a ultrapassar 0,1 sem resolução. Para bundle JS inicial comprimido (mesmo método), aumento superior a 5% e 20 KiB requer resolução ou orçamento pré-aprovado. Perda perceptível em fluxo essencial pode bloquear mesmo abaixo dos limiares. Estes são orçamentos internos propostos, não números oficiais externos. As métricas e limiares só se aplicam ao que pode ser medido com método adequado; sem ferramenta exigida, registrar PENDING, não PASS. Não confundir TBT de laboratório com INP real.

### 5.3 Manifesto de evidências

Cada evidência registra: change_id; control_id; fase; teste/roteiro e versão; resultado esperado e obtido; status; SHA do candidato e baseline; data UTC; ambiente, navegador, viewport e configuração quando pertinente; comando e código de saída quando houver; caminho/URL para log, screenshot, vídeo ou trace; identidade de quem executou; identidade de quem revisou; limitações. Utilizar dados fictícios e expurgar segredos. Artefatos de CI devem ter retenção definida (proposta: mínimo 90 dias para releases), relatório e decisão ficam versionados conforme política de privacidade.

Evidência automática não dispensa inspeção manual de questões não automatizáveis. Captura estática não prova fluidez, interação, offline ou ausência de perda de dados. Print do desktop não prova mobile. Build aprovado não prova funcionalidade. Teste de uma rota não prova as demais.

## 6. NQG — política de autorização

| Gate | Momento | Condições |
|---|---|---|
| G0 Scope | Antes da implementação | Escopo, risco, baseline, plano de reversão e matriz registrados e validados autonomamente |
| G1 Technical | Antes da revisão | Build/tipos/lint/testes estáticos, diff e segurança pertinentes |
| G2 Product | Antes do merge | Testes funcionais/visuais, acessibilidade, regressão, dados e desempenho aplicáveis |
| G3 Release | Antes de promover para produção | G0–G2 válidos para SHA, NQI e mínimos aprovados, revisão proporcional, plano de recuperação e autorização abrangida pela demanda ou excepcional quando exigida |
| G4 Production | Após deploy | Identidade do build, smoke publicado, cache/upgrade e fluxos pertinentes; falha aciona incidente |

### 6.1 Defeitos e bloqueios absolutos

- P0 crítico: perda/corrupção de dados, acesso indevido, exposição de segredos, indisponibilidade geral, publicação de artefato errado, falha crítica de segurança. Bloqueia imediatamente.
- P1 alto: fluxo essencial quebrado, falha grave de acessibilidade impedindo uso, regressão relevante, quebra em plataforma suportada, segurança alta explorável. Bloqueia imediatamente.
- P2 moderado: defeito não essencial com impacto perceptível. Bloqueia se viola MUST, orçamento ou mínimo do NQI; caso contrário exige registro e decisão independente.
- P3 baixo: acabamento menor ou melhoria opcional. Registrar; não dispensa métricas e requisitos aplicáveis.
- Independentemente de severidade: teste obrigatório falho ou ausente, evidência inválida, verificação independente exigida ausente, violação de escopo, gate alterado sem autorização, falha de build ou NQI insuficiente bloqueiam.

Defeitos preexistentes não podem ser apagados do relatório. Podem ficar fora do escopo somente se documentados no baseline e não agravados, com revisão independente; riscos P0/P1 conhecidos que afetem a segurança ou a publicação continuam bloqueantes até contenção/correção aprovada.

### 6.2 Estados de decisão

BLOCKED (falha ou condição não atendida); PENDING (validação obrigatória em andamento/aguardando, publicação não autorizada); PASS_PRE_RELEASE (G0–G3 aprovados, ainda não comprova produção); RELEASE_VALIDATED (G4 também aprovado); RELEASE_FAILED (falha após deploy, incidente aberto). O agente nunca deve transformar PENDING em PASS por falta de acesso ou tempo.

### 6.3 Exceções e emergências

Só o mantenedor pode autorizar exceção explícita, com ID, justificativa, risco, controles envolvidos, mitigação, prazo de expiração, responsável e plano corretivo. Não se pode dispensar evidência honesta, ignorar perda de dados, segurança crítica ou aprovar publicação com risco crítico não contido. Uma publicação excepcional de emergência deve ser registrada como EXCEPTION_RELEASE, não como PASS do NQG; mantém rastreabilidade, revisões possíveis e validação pós-deploy. A exceção não altera o NQI nem o catálogo. Expiradas as condições, o procedimento normal volta a valer.

### 6.4 Autonomia operacional e reversibilidade

A autorização de uma demanda abrange planejamento, investigação, implementação, refatoração, testes, correções, documentação, commits, branches e demais atividades técnicas necessárias e proporcionais ao escopo. Planos e gates são instrumentos de controle, não pedidos de permissão. Não interromper o trabalho para aprovar cada fase ou decisão reversível. O agente pode adaptar o plano e escolher soluções melhores, registrando decisões relevantes e impactos.

Antes de mudanças relevantes, registrar SHA estável, estado inicial e procedimento de rollback; preservar alterações de terceiros, preferir commits atômicos e, quando houver dados ou migrações, utilizar backups recuperáveis e testar restauração em ambiente seguro. Git não substitui backup de dados. Não usar reset destrutivo ou force push como mecanismo padrão de recuperação. O agente pode reverter autonomamente suas próprias alterações quando necessário, sem apagar trabalho alheio.

Gates reprovados iniciam diagnóstico, correção e nova validação, preservando histórico de falhas. PENDING ou BLOCKED impede somente a promoção dependente da evidência ausente, não a execução de atividades independentes. Se uma ferramenta ou revisão necessária estiver indisponível, procurar alternativas equivalentes e entregar o progresso possível sem inventar evidências ou declarar PASS indevido.

Revisão independente significa verificação por outro agente/revisor ou por mecanismo automatizado reproduzível e independente da autodeclaração do implementador, conforme o tipo de controle. Para questões qualitativas não automatizáveis que exijam revisão independente, utilizar outro revisor capaz; não fingir que CI substitui julgamento que não realizou. Nenhuma revisão humana é obrigatória apenas por uma mudança ser R2 ou R3.

Solicitar intervenção humana somente para ações irreversíveis ou destrutivas sobre dados reais, operações financeiras, ampliação material de escopo não autorizada, exceções formais aos requisitos, conflitos insolúveis, permissões externas indispensáveis ou publicação não abrangida pela autorização existente. Nunca contornar proteções da plataforma, expor segredos ou dispensar evidências. Se houver bloqueio, explicar o motivo e continuar as atividades independentes.

A entrega identifica o que foi implementado, validado e publicado, resultados, limitações, decisões e comandos de recuperação. Os limiares NQI, pesos, requisitos MUST, evidências e bloqueios de segurança permanecem inalterados. Esta seção prevalece sobre interpretações de aprovação intermediária em outras normas, sem dispensar verificação técnica.

## 7. Aplicação aos agentes e CI

- AGENTS.md deve apontar para o NQF, obrigar leitura e relatório; regras de subdiretórios não podem enfraquecê-lo silenciosamente.
- CI deve verificar build/lint/tipos/testes, controles automatizáveis, manifesto e cálculo do gate. Configurar status final obrigatório que falhe também em casos de jobs obrigatórios ignorados, resultados faltantes ou SHA errado; não depender apenas de um job que possa ser skipped/neutral.
- Proteger branch principal e ambiente de produção com checks exigidos e revisão conforme risco. Usar PR quando necessário às proteções vigentes, sem impor revisão humana adicional por padrão; descartar aprovações obsoletas. Push direto somente se o mesmo nível de proteção e evidência puder ser aplicado antes da promoção; preferência por rapidez não dispensa gate. A disponibilidade depende do plano e permissões do GitHub.
- Separar implementação e verificação conforme o risco. Agentes revisores independentes e CI podem validar sem intervenção humana; o implementador não pode aprovar sua própria exceção nem manipular regras para passar. Alterações normativas expressamente solicitadas pelo mantenedor são autorizadas no escopo, sem confirmação adicional.
- Proteger arquivos normativos, workflows, scripts de gate, matrizes, baselines e testes de regressão contra alterações não revisadas. Verificar que relatório e artefatos correspondem ao mesmo SHA; nunca confiar exclusivamente em JSON autodeclarado pelo agente.
- Não alterar configurações do repositório sem autorização. Se proteção não existir, relatar lacuna e bloquear promoção conforme política; não alegar enforcement já instalado.

## 8. Implantação e evolução

Fase 1: aprovar norma, inventariar repositório e ferramentas existentes, medir baseline e registrar dívidas reais. Fase 2: integrar AGENTS.md, catálogo e relatório; criar testes de fluxos essenciais e gate verificável. Fase 3: adicionar regressão visual, desempenho, acessibilidade e dados conforme risco; habilitar proteção de publicação. Fase 4: realizar auditorias periódicas NQI_product, revisar incidentes e versionar novos controles. Não exigir que um agente invente infraestrutura ou evidências para parecer conforme durante a implantação. Até implementação do gate, a norma é processual e não constitui bloqueio técnico automático.

Mudanças no NQF exigem versão, justificativa, impacto e revisão; solicitação expressa do mantenedor para alterar a política constitui autorização, sem nova confirmação redundante. Revisar após incidentes recorrentes e periodicamente; nunca reduzir critérios apenas para liberar uma versão. Proposta: versionamento semântico da norma, com alteração incompatível de gate como major, adição compatível de controles como minor e correção editorial como patch.

## 9. Referências

- INTERNATIONAL ORGANIZATION FOR STANDARDIZATION; INTERNATIONAL ELECTROTECHNICAL COMMISSION. ISO/IEC 25010:2023: Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model. 2023. https://www.iso.org/standard/78176.html
- WORLD WIDE WEB CONSORTIUM. Web Content Accessibility Guidelines (WCAG) 2.2. https://www.w3.org/TR/WCAG22/
- NATIONAL INSTITUTE OF STANDARDS AND TECHNOLOGY. Secure Software Development Framework (SSDF) Version 1.1. SP 800-218. 2022. https://csrc.nist.gov/pubs/sp/800/218/final
- GOOGLE. Web Vitals. web.dev. https://web.dev/articles/vitals
- GITHUB. Available rules for rulesets. GitHub Docs. https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets
- OPENAI. Iterating Development Workflows with Codex. OpenAI Cookbook. https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex
- PLAYWRIGHT. Visual comparisons. https://playwright.dev/docs/test-snapshots
- NOWWORK. Diretriz de Animações e Interações Físicas. Versão 1.0. Documento interno fornecido no projeto.

Referências externas consultadas em 29 nov. 2026. Os controles, pesos, matriz, prazos e limites internos são propostas próprias do NQF, não exigências integrais dessas referências. Não foi auditado o repositório atual nem verificada a disponibilidade de cada ferramenta.
