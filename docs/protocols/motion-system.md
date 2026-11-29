# NDS-MS — NowWork Motion System 1.0

Status: candidato à adoção · 29/11/2026. Protocolo do [NEF](../standards/NEF.md); força normativa e exceções seguem o NQF. As metas propostas não constituem evidência de conformidade existente.

Vinculação: [NDS](../standards/NDS.md), [Shared Element Transitions](../shared-element-transitions.md). Base: Diretriz de Animações e Interações Físicas 1.0 fornecida pelo mantenedor. Complementa, não substitui, a diretriz de transições compartilhadas. NQS 301–307, 202, 204, 601–603, 701–705.

## 1. Constituição
Interface como ambiente contínuo, físico, previsível e responsivo. Movimento comunica mudança, feedback ou orientação espacial; não deve exigir atenção. MUST preservar identidade visual, continuidade de posição, dimensão e velocidade quando significativo. Resposta imediata ao gesto; interromper/reverter a partir do estado visual atual sem aguardar término. Sem teletransporte evitável, duplicação visível, distorção de texto/ícone, oscilação exagerada ou atraso funcional. Preferir nenhuma animação a animação sem finalidade.
A atualização semântica (seleção, estado, URL e acessibilidade) não aguarda a animação. A saída pode animar visualmente desde que controle não permaneça interativo/duplicado. Não bloquear ações, leitura ou rolagem.

## 2. Tokens físicos e temporais
Fonte atual: src/lib/motion.ts (springs, rubberBand) e tokens.css (--time-quick, --ease-standard); centralizar novas variantes ali, evitar números locais repetidos. Referências iniciais, calibráveis com evidência:
| Mola | stiffness | damping | mass | Uso |
|---|---:|---:|---:|---|
| press | 520 | 38 | 1 | feedback de controle |
| panel | 360 | 34 | 1 | painéis e menus |
| rubber | 260 | 23 | 1 | retorno elástico |
| layout | 450 | 42 | 1 | reposicionamento preciso |
Modelo F = −kx − cv; massa m > 0, rigidez k > 0, amortecimento c ≥ 0. Integrador/biblioteca Motion controla evolução; preservar velocidade quando transição é continuidade do gesto. Não impor duração rígida à mola.
| Interação | Referência |
|---|---|
| Feedback ao toque | imediatamente, idealmente próximo quadro |
| Microinteração | 120–180 ms |
| Opacidade | 120–220 ms |
| Conteúdo | 180–280 ms |
| Expansão/navegação | 220–420 ms |
| Mola | física e chegada estável |
Valores internos iniciais, não parâmetros oficiais Apple. Animação espacial interativa prioriza spring; opacity pode usar duração curta. Press scale discreta (implementação Button atual usa 0.97), sem alterar layout/hitbox nem tornar texto ilegível.

## 3. Elasticidade e gesto
Em limites válidos, deslocamento acompanha ponteiro em tempo real. Fora do limite, resistência progressiva E(d)=sgn(d)×L×(1−exp(−|d|/L)), d e L em CSS px, L positivo; L inicial 72 px em mobile, calibrar ao componente. E(0)=0, simetria de sinal, magnitude inferior a L e derivada decrescente em magnitude. Não esticar conteúdo textual. Retorno por mola a limite/estado válido, considerando direção e velocidade anterior. 
Modelo de estados: idle → tracking → dragging → settling → idle; closing/closed quando pertinente. pointerdown registra ID, origem, posição atual e tempo; capturar ponteiro apenas quando adequado; reconhecer intenção após limiar, não roubar scroll; pointermove atualiza motion value sem renderizar árvore inteira; pointerup escolhe alvo e preserva velocidade; pointercancel/lostpointercapture limpa estado e retorna a alvo seguro; novo gesto cancela animação anterior e parte da posição e velocidade atuais. Limiares iniciais: ~8 px para arraste; deslocamento >35% do percurso ou velocidade direcional >600 px/s para mudança de estado; limitar velocidade e considerar direção, tamanho e contexto. Valores são heurísticas, não padrões universais. Não ativar ação destrutiva por gesto incidental. Sempre disponibilizar alternativa de teclado/botão. Respeitar safe areas, teclado virtual, foco, scroll e orientação.
Painel inferior: borda inferior ancorada; altura acompanha arraste, conteúdo reorganizado sem deformação; overshoot limitado; ao soltar, retorna ou expande suavemente; gesto inverso durante retorno assume controle imediato. Fonte atual ElasticSheet.tsx; diferenças verificadas devem ser tratadas como dívida, não como conformidade presumida.

## 4. Shared Element Transitions
MUST usar identidade estável (ID de entidade ou indicador) e apenas uma representação visual perceptível do elemento compartilhado. Não usar igualdade de título, índice ou semelhança como identidade. Preferir mesmo nó DOM e foco/estado preservado dentro da tela. Entre telas que remontam:
1. Medir origem (getBoundingClientRect) antes da troca, inclusive posição de scroll e viewport.
2. Trocar conteúdo e renderizar destino único, ajustar layout/scroll.
3. Medir destino; aplicar transformação inversa FLIP apropriada a partir da origem, animar até identidade. Para ícone compartilhado, mover apenas ícone sem escalar texto/cartão.
4. Cancelar transição anterior em navegação rápida, retomar geometria visual presente, limpar estilos temporários e observadores.
Se origem/destino não visível, removido, incompatível ou movimento reduzido, renderizar estado final imediato; não voar de ponto arbitrário. Se biblioteca usar clones/snapshots/crossfade, só é aceitável quando não houver duplicação visual perceptível ou foco/semântica duplicados; preferir técnica de nó único para NowWork. Não duplicar layoutId entre grupos. View Transition API é opcional, com feature detection e fallback; não pressupor suporte nem usar crossfade duplo como substituto de continuidade.
| Caso | Entidade compartilhada | Resultado |
|---|---|---|
| Navbar/abas internas | único indicador ativo por grupo | acompanha posição, largura e quebra de linha, rótulos fixos |
| Segment | indicador | move sem alterar hitbox, aria-pressed imediato |
| Matérias ↔ cabeçalho | ícone da matéria por ID | percurso nos dois sentidos, implementação atual referencia 260 ms |
| Select/valor | texto do mesmo controle | atualização no nó, opacidade discreta sem sobreposição |
| Reordenar editor/card | próprio item | vizinhos abrem espaço coordenadamente |
| Botão → painel | elemento reconhecível quando elegível | expansão da origem; se identidade diferente, entrada simples |
| Conteúdo novo | sem identidade comum | entrada discreta ou imediata, não forçar compartilhamento |
Consultar documento Shared Element Transitions para casos específicos.

## 5. Composição e performance
Preferir transform e opacity; animar dimensões apenas se layout real exigir, medindo custo. Agrupar leituras/escritas de layout; evitar getBoundingClientRect em loop após cada escrita, reflow síncrono, setState por quadro, blur grande animado e will-change permanente. Usar motion values e cancelamento/cleanup; limitar elementos em cascata e permitir interação sem esperar a fila. Saída não deve deixar overlay invisível interceptando ponteiro. Priorizar 60 FPS em dispositivo capaz (quadro ~16,7 ms a 60 Hz), não garantia universal; medir frame pacing, dropped frames e tarefas longas com trace, ambiente controlado e baseline. Respeitar orçamento do NQF. Sem animação decorativa contínua, parallax desnecessário ou motion que cause enjoo.
## 6. Acessibilidade e redução
MUST combinar prefers-reduced-motion e preferência interna data.profile.reducedMotion (CSS data-reduce-motion quando aplicável). Se qualquer ativa: sem deslocamento decorativo, parallax, mola ou cascata; estado funcional imediato ou opacidade breve opcional. Preservar foco, leitura, aria-selected/pressed, alternativas de gesto, Escape e scroll. Se preferência mudar durante movimento, cancelar e finalizar em estado válido. Testar CSS e Motion/WAAPI, não apenas media query.

## 7. Critérios e testes
| Caso | Resultado esperado | Evidência |
|---|---|---|
| Ida/volta e histórico | mesma identidade, sem duplicação/flash | vídeo quadro a quadro |
| Clique rápido A→B→A | parte da posição atual; estado final A | vídeo + asserção de estado |
| Arraste e reversão | segue ponteiro, velocidade contínua | gravação e trace |
| Limites e cancelamento | resistência monotônica, retorno válido, sem bloqueio | unitário rubberBand + toque real |
| Resize/rotação/scroll | geometria recalculada ou fallback imediato | roteiro viewport |
| Teclado e foco | ações e foco preservados, sem armadilha | roteiro e árvore acessível |
| Reduced motion OS/app | efeito espacial dispensado, função idêntica | teste de ambas preferências |
| Performance | sem regressão material pelo NQF | trace comparável |
| Estados negativos | elemento removido, origem fora da tela, API indisponível, saída interrompida | testes e vídeo |
SHOULD testar 60/120 Hz quando disponível; Safari real em risco iOS segundo NQF. Uma captura estática ou apenas build não prova fluidez. Registrar diferenças preexistentes, sem alegar auditoria integral. Referências: [Motion layout animations](https://motion.dev/docs/react-layout-animations), [MDN Web Animations](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API), [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
