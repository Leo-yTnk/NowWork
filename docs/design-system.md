# Design system do NowWork

| Referência visual | Aplicação no NowWork |
| --- | --- |
| App Store e Fotos | Navegação em cápsula com ícones e rótulos no celular. A imagem continua reservada ao destaque de Hoje. |
| Ajustes, Arquivos e Notas | Superfícies neutras e listas com divisórias finas. Os cards mantêm a costura discreta e o contorno do NowWork. |
| Calendário | Títulos fortes, metadados secundários e roxo concentrado em ações, seleção e foco. |

Use `src/styles/tokens.css` para cores semânticas, tipografia, materiais e raios. A interface usa a fonte de sistema em dispositivos Apple e Inter nas demais plataformas. O conteúdo dos cadernos segue as preferências tipográficas do editor.

Use `Surface`, `Button`, `PageHeading` e `Segment` de `src/components/ui.tsx` para ampliar o sistema. A translucidez é reservada à navegação e aos menus sobrepostos. Em navegadores sem suporte ou com redução de transparência ativa, essas superfícies são sólidas.

Em telas compactas, a navegação fica na parte inferior, com espaço para a área segura do dispositivo. Na edição de um caderno, as abas permanecem no cabeçalho e a faixa inferior fica disponível para a formatação. A seleção reaproveita o indicador compartilhado. Os estados de foco continuam visíveis.

Referência complementar da Apple · [Materials](https://developer.apple.com/design/human-interface-guidelines/materials) e [Layout](https://developer.apple.com/design/human-interface-guidelines/layout).
