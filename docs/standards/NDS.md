# NDS 1.0 — NowWork Design Standard

Status: candidato à adoção · 29/11/2026. Norma interna, não certificação externa. Aplicação subordinada ao [NEF](NEF.md) e ao [NQF 1.0](../../quality/NQF.md). MUST = obrigatório quando aplicável; SHOULD = recomendado, com justificativa para desvio. A aprovação é determinada pelo NQF, sem pontuação paralela.

## 1. Identidade e hierarquia
MUST preservar identidade aprovada, incluindo superfícies discretas, acento roxo semânticamente aplicado, formas squircle onde suportadas, temas claro/escuro e costura restrita aos cards elegíveis. Tipografia padrão é definida por --font-body/--font-heading, não por fonte escrita nesta norma; preferências de editor são exceções legítimas. Não criar dupla borda, costura em controles comuns ou ornamento que prejudique contraste. Botões de ação fora do editor tendem ao formato cápsula; controles do editor mantêm densidade funcional e alvo acessível. Hover apenas em dispositivos capazes, sem alteração involuntária de geometria, costura ou alinhamento. Foco por teclado continua visível.

## 2. Fontes canônicas
| Responsabilidade | Fonte atual |
|---|---|
| Tokens e temas | src/styles/tokens.css |
| Primitivas | src/components/ui.tsx e src/styles/system.css |
| Navegação/seleção | WorkspaceNavigation, SharedIndicator, Select |
| Painéis | ElasticSheet |
| Movimento | src/lib/motion.ts |
| Editor/layout especializado | document.css, workspace.css e módulos próprios |

Não duplicar token, variante ou comportamento de interação em página. Use o [Component System](../protocols/component-system.md), [Motion System](../protocols/motion-system.md) e [Accessibility Protocol](../protocols/accessibility.md). Ajustes do tema devem ser resolvidos na semântica do token, não com hardcode por tela. Exceção local precisa de motivo e evidência.

## 3. Responsividade e aceitação
MUST funcionar de 320 CSS px até desktop amplo, sem overflow da página, com scroll intencional em áreas específicas, safe areas, teclado virtual, zoom e orientação. Validar matriz NQF, os dois temas, estados, toque, mouse e teclado. Hierarquia de títulos, texto, ações e estados vazios consistente; conteúdo do aluno não é decoração. Não confundir capturas com teste de interação. NQS 101–107, 202, 206–207, 301–307, 701–706.
Referências: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/).
