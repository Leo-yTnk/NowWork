# Checklist operacional NQS — proposta 1.0

Subordinada ao NQF vigente. As linhas abaixo são critérios mínimos de execução, não substituem as condições completas da norma. M = MUST; S = SHOULD. Um controle só passa quando todas as condições aplicáveis da norma forem demonstradas. Não pontuar subtestes separadamente. Estado inicial de todos: PENDING. N/A exige justificativa e aprovação independente. Cada evidência deve ter SHA, ambiente, esperado/obtido e referência ao artefato.

| ID | Tipo | Verificação operacional mínima | Evidência |
|---|---|---|---|
| 101 | M | Tokens canônicos; identificar valores divergentes e justificar exceções | inventário, diff, estilos computados |
| 102 | M | Componentes equivalentes reutilizam origem canônica; variantes testadas | mapa de usos, diff, teste |
| 103 | M | Identidade, costura dos cards elegíveis (token atual 2 px), sem borda dupla indevida | screenshots claro/escuro e estados |
| 104 | M | Sem sobreposição, truncamento indevido, salto ou overflow horizontal da página | asserções geométricas e screenshots |
| 105 | M | Contraste, foco e estados normal/hover/pressed/selected/disabled/loading/erro/vazio aplicáveis | matriz e medições |
| 106 | S | Hierarquia, alinhamento, densidade e ritmo visual sem redundância | revisão anotada antes/depois |
| 107 | S | Coerência entre telas e referências aprovadas | comparativo e revisão |
| 201 | M | Preservar Hoje, Planejar, Matérias, Estudar e fluxos principais | mapa de rotas e E2E |
| 202 | M | Feedback verdadeiro, progresso e erros acionáveis | sucesso, falha e latência |
| 203 | M | Confirmação proporcional ou desfazer; sem perda silenciosa | cancelar, confirmar, desfazer |
| 204 | M | Histórico, deep link, recarga, foco/posição pertinentes | E2E |
| 205 | M | Conteúdo educacional, gabaritos e cálculos alterados válidos | casos e fontes |
| 206 | S | Não aumentar etapas obrigatórias sem justificativa | contagem de ações e tempo |
| 207 | S | Reduzir carga cognitiva extrínseca | roteiro heurístico e limitações |
| 301 | M | Elemento compartilhado único; continuidade espacial nos dois sentidos | vídeo e inspeção de quadros |
| 302 | M | Interrupção/reversão parte do estado atual | cliques rápidos e gestos reversos |
| 303 | M | Manipulação direta, limites, rolagem e alternativa acessível | mouse, toque e teclado |
| 304 | M | Movimento reduzido preserva função e evita deslocamentos desnecessários | preferência e gravação |
| 305 | M | Sem deformação ilegível, congelamento ou oscilação prolongada | vídeo, trace e interação |
| 306 | S | Priorizar transform/opacity; buscar 60 FPS em dispositivo capaz | traces comparáveis |
| 307 | S | Calibrar molas, resistência e tempos conforme diretriz | parâmetros e comparação |
| 401 | M | Todos os critérios explícitos, limites e alternativas passam | requisito → teste → resultado |
| 402 | M | Regressão automatizável coberta; falha baseline e sucesso candidato ou justificativa | logs antes/depois |
| 403 | M | Fluxos críticos existentes preservados | smoke E2E |
| 404 | M | Vazio, carregamento, erro, offline e recuperação | cenários simulados/realistas |
| 405 | M | Entrada inválida, concorrência, repetição e recarga sem corrupção | casos negativos |
| 406 | M | Editor preserva conteúdo, formatação e seleção em operações pertinentes | round-trip e E2E |
| 407 | S | Cobertura relevante e testes reproduzíveis, sem fragilidade | diff e cobertura pertinente |
| 501 | M | Build, tipos, lint e testes obrigatórios passam; sem novos avisos relevantes não resolvidos | comandos e exit codes |
| 502 | M | Separação de domínio, dados e apresentação; sem duplicação/ciclo injustificado | diff e revisão |
| 503 | M | Não desabilitar proteções/testes para passar | diff de configs e workflows |
| 504 | M | Dependência justificada, licença, segurança, tamanho e lockfile coerente | inventário e auditoria |
| 505 | M | Sem segredos, dados pessoais reais ou debug sensível no commit | secret scan e diff |
| 506 | S | Nomes, tipos e responsabilidades claros | revisão de código |
| 507 | S | Dívida técnica reduzida no escopo e documentação atualizada | diff e registro |
| 601 | M | Sem regressão material nos orçamentos NQF | medições baseline/candidato |
| 602 | M | Sem travamento, loop de renderização ou vazamento demonstrável introduzido | trace e repetição |
| 603 | M | Matriz de compatibilidade aplicável atendida | ambiente real/emulado distinguido |
| 604 | M | Sem novos erros não tratados ou falhas essenciais de rede/recursos | logs e allowlist revisada |
| 605 | S | Perseguir LCP <= 2,5 s, INP <= 200 ms, CLS <= 0,1 no p75 de campo | campo ou pendência explícita; laboratório separado |
| 606 | S | Otimizar bundle, cache, carregamento e renderização | tamanho e perfil comparativo |
| 701 | M | WCAG 2.2 A/AA aplicáveis aos fluxos alterados | auditoria automática + manual |
| 702 | M | Teclado, foco visível e ordem lógica | roteiro Tab/Shift+Tab/Enter/Escape |
| 703 | M | Nome, papel e estado acessíveis | árvore de acessibilidade e revisão |
| 704 | M | Contraste 4,5:1 normal; 3:1 texto grande e componentes relevantes, respeitadas exceções | medições ambos os temas |
| 705 | M | Alvos 24×24 CSS px ou exceção válida; referência 44×44 quando viável; reflow 320 CSS px e zoom | medições e interação |
| 706 | S | Leitor de tela representativo e feedback dinâmico | roteiro e limitações |
| 801 | M | Dados preservados em edição, recarga, upgrade e falha | comparação e round-trip |
| 802 | M | Offline/cache/atualização preservam dados e recuperação | E2E offline/upgrade/reconexão |
| 803 | M | Backup, migração, restauração e compatibilidade testados | fixture e recuperação segura |
| 804 | M | Isolamento e autorização no servidor quando presentes | acesso permitido/negado |
| 805 | M | Sanitização contextual, sem execução de scripts indevidos, segredos protegidos | testes negativos e análise |
| 806 | M | Sem vulnerabilidade alta/crítica confirmada explorável sem mitigação validada | scanner, triagem e mitigação |
| 807 | M | Minimização de coleta e evidências sem dados pessoais indevidos | inspeção de fluxos e fixtures |
| 808 | S | Recuperação e diagnóstico seguro de falhas | testes e revisão de privacidade |
| 901 | M | Escopo, risco, baseline, matriz e critérios registrados/revisados | relatório versionado |
| 902 | M | Evidências válidas para SHA avaliado | manifesto e CI |
| 903 | M | Revisão independente e autorização humana quando exigida | identidade e decisão |
| 904 | M | Changelog, riscos, limitações e recuperação | documentação |
| 905 | M | Gates sem bypass, resultados obsoletos ou rerun seletivo | proteções e logs |
| 906 | M | Pós-deploy exclusivamente: identidade do build e smoke na URL publicada | SHA/build, timestamp e resultados |
| 907 | S | Evidências reproduzíveis e ações preventivas | relatório e registro |

## Pesos e contagem de referência
100 Design 15% (7); 200 UX 15% (7); 300 Motion 10% (7); 400 Funcional 20% (7); 500 Técnica 10% (7); 600 Performance 10% (6); 700 Acessibilidade 5% (6); 800 Dados 10% (8); 900 Release 5% (7). Total: 62 controles, 100% de peso. Confirmar contra o NQF vigente antes de gerar catálogo estruturado.

## Uso na Foundation

Consulte a distribuição proposta no catálogo e os roteiros na matriz. Os 62 itens começam PENDING. Uma condição sem evidência permanece pendente mesmo quando outros casos do mesmo controle passaram. A matriz de escopo e qualquer N/A dependem de revisão independente.
