# NDS-CS — NowWork Component System 1.0

Status: candidato à adoção · 29/11/2026. Protocolo do [NEF](../standards/NEF.md); força normativa e exceções seguem o NQF. As metas propostas não constituem evidência de conformidade existente.

Vinculação: [NDS](../standards/NDS.md); NQS 101–107, 202–204, 301–305, 405, 701–706.

## 1. Arquitetura
MUST manter uma única fonte de verdade para cada decisão visual e comportamento repetível. Tokens primitivos → semânticos → variantes de componente → composição de produto. Camadas:
- Fundamentos: src/styles/tokens.css (tema, tipografia, espaço, raio, borda, elevação, movimento); tokens semânticos expressam função, não cor física.
- Primitivas: src/components/ui.tsx + src/styles/system.css. Button, CreateButton, IconButton, Surface, Eyebrow, EmptyState, SectionHeader, Stat, KindPill, Stack, Toolbar, PageHeading e Segment são pontos de partida existentes, não garantia de conformidade.
- Compostos: Select, SharedIndicator, ElasticSheet, WorkspaceNavigation, EntryCard, EntryFields, RecordLinks, NumberSlider e ControlValue. Reutilizam primitivas quando aplicável.
- Composição: páginas e fluxos; CSS local trata layout e necessidades específicas, não redesenha primitivas. Estado de domínio pertence a AppState/lib, não ao componente visual.
Antes de criar componente: buscar equivalente, avaliar extensão por variante ou composição, documentar contrato e justificativa. Evitar componente universal com dezenas de flags, duplicações com nomes distintos, wrapper sem valor e CSS copiado. Uma variante resolve diferenças semânticas reais; não criar uma por página.

## 2. Contrato obrigatório
| Campo | Especificação |
|---|---|
| Identidade | Nome, finalidade, proprietário, fonte canônica |
| API | Props tipadas, defaults, slots/children, eventos, controlado/não controlado sem alternância |
| Semântica | elemento nativo/role, nome acessível, relações, teclado e foco |
| Tokens | cor, tipografia, espaçamento, borda, raio, elevação, movimento e exceções |
| Estados | normal, hover, pressed, selected, focus-visible, disabled, loading, error, empty conforme aplicabilidade |
| Layout | largura/altura mínima, wrapping, truncamento explícito, tamanho de ícone, gap, overflow |
| Interação | feedback, ação única, interrupção, saída/escape, restituição de foco |
| Compatibilidade | tema, touch/mouse, teclado, zoom, reduced motion, SSR apenas se pertinente |
| Evidências | uso real, matriz de estados, testes, regressão e limitações |

## 3. Regras por família
| Componente | MUST |
|---|---|
| Button/CreateButton/IconButton | Variante semântica, área de toque, espaçamento ícone/texto, foco visível, tipo button por padrão; ícone isolado com nome acessível; loading não executa duas vezes; não mudar caixa no hover |
| Surface/cards | Contorno e costura definidos centralmente para cards elegíveis, padding e raio responsivos; costura discreta interna via pseudo-elemento não interativo; sem dupla borda indevida, sem cobertura do conteúdo; hover preserva costura |
| Segment/WorkspaceNavigation | Um indicador compartilhado por grupo, geometria estável e estado selecionado acessível; rótulos/foco permanecem montados; sem deslocamento dos botões em hover |
| Select | Abrir/fechar por gatilho, Escape e seleção; foco/teclado coerentes com semântica; ancoragem, viewport e camada; glassmorphism apenas com fallback opaco e contraste suficiente; separadores internos respeitam padding |
| ElasticSheet | Nome acessível, foco inicial e restituição, Escape e fechamento alternativo; scroll interno e gesto compatíveis; aplicar Motion System |
| Inputs/EntryFields | Label persistente, erro associado ao campo, valor preservado em erro, teclado adequado e feedback de gravação verdadeiro |
| Toolbar/editor | agrupamento semântico, atalhos acessíveis, densidade própria; não perder seleção ao abrir controle; wrap/scroll intencional; respeitar fonte e estado do documento |
| EmptyState/feedback | Explicar estado e oferecer próxima ação quando útil; anúncio acessível sem excesso; desfazer quando reversível |

A semântica e o comportamento são compartilhados antes da aparência. Não transformar div em botão quando elemento nativo serve. Não aplicar regra global que retire foco, bloqueie seleção do texto do editor ou suprima gesto nativo indiscriminadamente.

## 4. Tokens e consistência
MUST resolver estilos por tokens existentes (ex.: --surface, --ink, --accent, --card-edge, --card-stitch, --space-*, --radius-*). Aliases devem ter sentido e mapeamento claro; não inventar outro valor para mesma função. Se valor precisar variar por tema/viewport, definir na fonte semântica. Valores matemáticos, geometria dinâmica e conteúdo do editor podem necessitar exceções documentadas. Usar corner-shape progressivamente com border-radius como fallback. Botões de ação fora do editor arredondados ao máximo conforme identidade aprovada; nenhum ajuste de raio deve provocar clipping de foco/legibilidade. Manter bordas estáveis em todos os estados, preferir inset/outline que não altera layout. Ícones de uma família coerente, tamanho/peso alinhados, gap tokenizado, sem depender exclusivamente da cor.

## 5. Ciclo de vida
Proposto → documentado → implementado → validado → canônico → depreciado → removido. Registrar mapa de consumidores; mudança incompatível exige migração e aviso. Depreciação não elimina compatibilidade antes de migrar os usos e testar. Não criar pacote externo só para organizar componentes; catálogo interno pode evoluir para galeria/test harness com autorização.

## 6. Testes e evidência
MUST testar estados aplicáveis em claro/escuro e viewports do NQF, teclado/toque e redução de movimento; testar contraste, geometria de hover, foco, nome acessível, cliques rápidos e comportamento de erro. Comparar estilos computados e caixas antes/depois; zero overflow não intencional, clipping ou duplicação visual. Testar no mínimo um fluxo real por variante afetada. Mapear usos e verificar que a correção canônica alcançou consumidores. Capturas com mesma fixture/ambiente; vídeos/trace para interações. Não declarar todos os componentes auditados. Referências: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [React](https://react.dev/learn/preserving-and-resetting-state).
