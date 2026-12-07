# Matriz operacional de testes — proposta 1.0

## Convenções
Os IDs abaixo são casos de teste, não novos controles pontuáveis. Todos começam PENDING. Os mapeamentos são preliminares e devem ser aprovados em G0. O risco indicado é o risco típico de uma mudança no fluxo; a classificação efetiva depende do diff e do NQF. Fixtures sintéticas, estado inicial determinístico e limpeza isolada por teste. Não altere dados do ambiente de produção. Para cada cenário, guarde esperado/obtido, logs e artefatos; não declare PASS só por executar um comando.

## 1. Fluxos funcionais

| ID | Preparação e procedimento | Resultado mínimo esperado | NQS relacionados | Evidência / risco típico |
|---|---|---|---|---|
| HJ-01 | Criar tarefas elegíveis, concluídas e bloqueadas; abrir Hoje | Próxima ação nunca é concluída ou bloqueada | 201,401,403 | unit + E2E / R2 |
| HJ-02 | Criar prioridades com prazos e dependências distintos; comparar motor com fixture | Ordenação corresponde à regra vigente e é determinística | 401,403 | unit + E2E / R2 |
| HJ-03 | Definir janela, compromisso e margem; abrir capacidade | Disponibilidade e sugestão correspondem às regras vigentes, sem sobreposição indevida | 401,403 | unit + E2E / R2 |
| HJ-04 | Expandir/recolher atalhos repetidamente; redimensionar | Largura estável, sem altura invisível quando fechado, sem salto indevido | 104,301,302 | geometria + vídeo / R1-R2 |
| HJ-05 | Encerrar dia com tarefas pendentes; recarregar | Pendências preservadas | 203,403,801 | E2E + snapshot / R2-R3 |
| HJ-06 | Fixar relógio local antes/depois da meia-noite | Data e registros do dia local corretos | 401,403 | unit + E2E / R2 |
| PL-01 | Criar, editar, concluir, arquivar tarefa; recarregar | Status e campos persistem; feedback correto | 202,403,801 | E2E / R2 |
| PL-02 | Criar intervalos adjacentes, coincidentes e sobrepostos | Conflitos detectados conforme semântica vigente | 401,403 | unit + E2E / R2 |
| PL-03 | Criar tarefa dependente, concluir pré-requisito, testar referência ausente | Bloqueio e elegibilidade corretos | 401,405 | unit + E2E / R2 |
| PL-04 | Definir prazo e dia planejado diferentes; reagendar | Prazo oficial não alterado indevidamente | 401,801 | unit + E2E / R2 |
| PL-05 | Capturar texto, converter registro; repetir tentativa | Original preservado, vínculo válido, sem duplicação indevida | 203,405,801 | E2E + snapshot / R2-R3 |
| PL-06 | Planejar com janelas, compromissos e margem; alterar dados antes de confirmar | Sugestão respeita limites e revalida antes de gravar | 401,405,403 | unit + E2E / R2 |
| MT-01 | Editar página, aguardar confirmação de gravação, recarregar | Conteúdo integral restaurado | 406,801 | E2E + snapshot / R3 |
| MT-02 | Formatar títulos, listas, tabela e estilos; serializar e reabrir | Conteúdo e formatação semanticamente equivalentes | 406,801 | round-trip / R2-R3 |
| MT-03 | Selecionar texto, usar toolbar por mouse/teclado | Formatação aplicada à seleção esperada, sem perda indevida de foco | 406,702 | E2E / R2 |
| MT-04 | Criar cards, fluxo e linha do tempo com dados sintéticos; recarregar | Estrutura e campos preservados; sem duplicação | 406,801 | round-trip + E2E / R2-R3 |
| MT-05 | Criar registros com termos distintos; buscar termos e inexistentes | Resultados relevantes e estado vazio correto | 403,404 | E2E / R2 |
| MT-06 | Inserir imagem sintética; recarregar online/offline; testar backup conforme contrato vigente | Imagem e associação preservadas nos cenários suportados; limites explícitos | 406,801,802,803 | E2E + dados / R3 |
| MT-07 | Abrir página por URL, usar voltar/avançar, recarregar | Página correta ou recuperação clara se registro inexistente | 204,403 | E2E / R2 |
| MT-08 | Vincular registros, renomear destino, abrir referência | Vínculo usa ID estável e permanece válido | 401,801 | unit + E2E / R2 |
| ET-01 | Iniciar foco, pausar, retomar, recarregar com relógio controlado | Estado e duração correspondem às regras vigentes | 401,403,801 | unit + E2E / R2 |
| ET-02 | Intercalar estudo e pausas; confirmar tempo efetivo | Pausa não registrada como estudo efetivo | 401,205 | unit + E2E / R2 |
| ET-03 | Abrir flashcard, responder/revelar/avaliar | Resposta aparece somente no fluxo previsto | 205,403 | E2E / R2 |
| ET-04 | Avaliar cartões com histórico sintético e prazo; comparar regra vigente | Data e intervalo calculados corretamente; não pressupor FSRS | 205,401 | unit / R2 |
| ET-05 | Finalizar sessão; repetir ação, recarregar | Histórico não duplica indevidamente | 405,801 | E2E + snapshot / R2-R3 |
| ET-06 | Gerar histórico conhecido e calcular progresso | Indicadores reproduzem a regra documentada | 205,401 | unit + E2E / R2 |

## 2. Dados, resiliência e segurança

| ID | Procedimento | Resultado esperado | NQS |
|---|---|---|---|
| DT-01 | Exportar backup sintético, restaurar e comparar dados normalizados e relações | Round-trip sem perda não prevista | 801,803 |
| DT-02 | Importar versão anterior suportada e backup inválido | Migração conforme contrato; inválido não substitui dados existentes | 405,801,803 |
| DT-03 | Abrir duas abas, editar registros e provocar conflito | Sem sobrescrita silenciosa; aviso e recuperação conforme contrato | 202,405,801 |
| DT-04 | Simular erro de gravação/armazenamento indisponível | Não indicar sucesso falso; recuperação/erro acionável | 202,404,801,808 |
| DT-05 | Instalar PWA com cache completo, ficar offline, editar, recarregar, reconectar | App e dados acessíveis conforme suporte; sem duplicação | 802,801 |
| DT-06 | Atualizar build anterior para candidato com dados sintéticos | Cache e dados preservados; identificar artefato correto | 802,803,906 (pós-deploy somente) |
| DT-07 | Colar/importar HTML hostil sintético e URLs inválidas, em ambiente isolado | Sem execução indevida de scripts; conteúdo tratado conforme política | 805 |
| DT-08 | Inspecionar dependências, diff, logs e artefatos | Sem segredo/dado pessoal indevido; achados de segurança triados | 505,806,807 |
| DT-09 | Quando houver autenticação, testar conta A/B e acesso sem sessão | Sem acesso entre contas ou autorização exclusiva no cliente | 804 (aplicabilidade a revisar) |

## 3. Interface, movimento e acessibilidade

| ID | Procedimento | Resultado esperado | NQS |
|---|---|---|---|
| UI-01 | Capturar quatro áreas e editor nos temas e estados aplicáveis | Tokens e componentes coerentes; sem overflow/truncamento indevido | 101–107 |
| UI-02 | Alternar abas, matérias e navegação histórica nos dois sentidos | Um elemento compartilhado visível; continuidade e foco | 301,302,204 |
| UI-03 | Abrir/fechar select, painel e disclosure; reverter rapidamente; testar rolagem | Sem bloqueio ou salto indevido; gesto e alternativa acessível | 302,303,305 |
| UI-04 | Ativar redução de movimento do sistema e preferência do app | Função preservada sem deslocamento desnecessário | 304 |
| UI-05 | Percorrer fluxos por teclado e testar diálogos | Foco visível, ordem lógica, sem armadilha, retorno quando pertinente | 701,702,703 |
| UI-06 | Medir contraste, alvos, zoom, reflow e nomes/estados acessíveis | Critérios NQS-704/705 e WCAG aplicáveis satisfeitos | 701,703–705 |
| UI-07 | Testar leitor de tela representativo, estados de erro e anúncios | Feedback compreensível e limitações registradas | 706 |
| UI-08 | Comparar trace de interações e perfil de animação | Sem regressão material; física moderada e responsiva | 305–307,601,602 |

## 4. Ambientes e desempenho

Viewports de referência NQF (CSS px): 320×568, 375×667, 390×844, 430×932, 768×1024, 1024×768, 1280×720, 1440×900, 1920×1080. Testar claro/escuro; automático se presente. R1: classes afetadas e limites de quebra adjacentes; R2/R3: matriz completa nas áreas afetadas e fluxos representativos em Chromium, Firefox, WebKit. Registrar motor, versão, OS, DPR, fontes, viewport, modalidade (real/emulada), teclado/toque, zoom, orientação, safe areas e rede quando pertinentes. Emulação não comprova Safari real iOS. Adaptar combinações apenas com revisão independente.

Regressão visual: baseline e candidato com mesmas fixtures, tema, browser, fontes, DPR, viewport; congelar relógio/dados dinâmicos pertinentes; revisar diferenças intencionais. Não regenerar snapshots para encobrir falhas.

Desempenho: ambiente fixo e documentado; separar cache frio/quente; mínimo 5 medições por cenário, valores individuais, dispersão e medianas. Aplicar exatamente seção 5.2 do NQF: regressão >10% e >100 ms em carregamento ou >20 ms em latência de interação comparável (interpretar a regra completa conforme norma); investigar aumento CLS >0,02 e não deixar cenário saudável ultrapassar 0,1 sem resolução; aumento de bundle JS inicial comprimido >5% e >20 KiB requer resolução ou orçamento pré-aprovado. Sem ferramenta adequada, PENDING. Metas de campo p75: LCP <=2,5 s, INP <=200 ms, CLS <=0,1; laboratório não comprova campo.

## 5. Risco e extensão mínima (seguir NQF)
- R0: documentação sem efeito executável; diff, referências, regras, CI existente.
- R1: componente isolado; build, verificações estáticas aplicáveis, testes afetados, smoke, estados/viewports pertinentes.
- R2: alteração transversal/editor/navegação/design; R1 + integração, matriz visual, teclado/toque, acessibilidade, desempenho pertinente, revisão independente.
- R3: dados, migração, auth, PWA/cache, segurança ou reestruturação crítica; R2 + falhas, upgrade, restauração e recuperação, inspeção de segurança, revisão humana explícita antes de publicar.

Maior risco governa. Mudança de teste, gate ou política não é automaticamente R0. Registre defeitos P0/P1 bloqueantes; P2 bloqueia se violar MUST, orçamento ou mínimo do NQI; P3 registrado sem dispensar controles. Achados preexistentes não devem ser omitidos.

## 6. Casos complementares da Foundation

| ID | Preparação e passos | Resultado esperado | Evidência / risco | NQS |
|---|---|---|---|---|
| FD-01 | Usar baseline fixado, lockfile e Node 22; rodar instalação limpa, tipos/build, verificações estáticas aplicáveis e Vitest; comparar configuração original | Comandos obrigatórios passam; resultados e avisos registrados; verificações existentes preservadas | Logs, versões, exit codes e diff / R3 | 501–507 |
| FD-02 | Usar manifestos sintéticos com resultado ausente, duplicado, ID/fase inesperados, SHA divergente, artefato ausente e N/A sem revisão | Rejeição sem promover cobertura ou permitir release; casos válidos consolidados apenas após evidência completa | Testes unitários e logs / R3 | 401,405,902,905,907 |
| FD-03 | Alimentar motor de pontuação com MUST falho, SHOULD abaixo do mínimo de domínio, domínio integralmente N/A, denominador vazio, evidência inválida e valor imediatamente abaixo do limiar | Bloqueios prevalecem mesmo com NQI agregado alto; precisão integral e denominadores explícitos | Testes unitários e relatório sintético / R3 | 401,902,905 |
| FD-04 | Em CI sem deploy, testar job obrigatório ausente, ignorado, cancelado, neutro ou falho; testar revisão obsoleta e autorrevisão | Gate final obrigatório bloqueia; aprovação vinculada ao SHA e à identidade autorizada | Logs de run/job e revisão independente / R3 | 804,902,903,905 |
| FD-05 | Em ambiente isolado, validar artefato aprovado e tentar promover fixture com identidade divergente; revisar plano de recuperação e transição | Só a identidade autorizada segue; drift bloqueia; G4 permanece separado | Identificador, hash, registros de autorização e plano / R3 | 804,903–907 |
| FD-06 | Repetir navegação e interação nos motores e viewports aplicáveis; registrar console, rede, configuração e erros conhecidos | Matriz conforme NQF, recursos essenciais carregados e sem novos erros; iOS físico quando exigido | Logs por configuração, trace e allowlist revisada / R2–R3 | 602–604 |
| FD-07 | Comparar baseline/candidato em builds equivalentes com cache frio e quente; coletar cinco ou mais amostras por cenário e tamanho JS comprimido; consultar telemetria de campo se existente | Orçamentos NQF mantidos; valores individuais, medianas e dispersão; ausência de dados de campo registrada | Relatório de laboratório e campo separados / R2–R3 | 601,605,606 |
| FD-08 | Após autorização e deploy, conferir identidade publicada e rodar smoke sintético, incluindo atualização de cache e rotas pertinentes | SHA/build coincide; falha abre incidente e aciona recuperação autorizada | URL, horário, identidade e smoke / R3 | 906,907 |

Todos os cenários permanecem PENDING. Em DT-09, a cobertura de autenticação do aplicativo é condicional à existência desse mecanismo. FD-04/05 propõem verificar a autorização da promoção independentemente da existência de contas no produto. Em DT-06, a verificação em ambiente isolado alimenta G2; apenas a execução após publicação autorizada pode comprovar NQS-906.
