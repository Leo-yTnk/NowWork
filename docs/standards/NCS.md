# NCS 1.0 — NowWork Coding Standard

Status: candidato à adoção · 29/11/2026. Norma interna, não certificação externa. Aplicação subordinada ao [NEF](NEF.md) e ao [NQF 1.0](../../quality/NQF.md). MUST = obrigatório quando aplicável; SHOULD = recomendado, com justificativa para desvio. A aprovação é determinada pelo NQF, sem pontuação paralela.

## 1. Regras de implementação
MUST manter TypeScript verificável, contratos explícitos nas fronteiras, validação runtime para dados externos e erros tratáveis. Evitar any, asserções inseguras e ts-ignore; exceção justificada e restrita. Nomes em inglês coerentes com o código existente; textos de produto em português brasileiro. Componentes PascalCase, funções/variáveis camelCase, constantes conforme convenções locais. Não renomear em massa.
React: renderização pura, hooks no topo, efeitos para sincronização real com cleanup, dependências corretas, chaves estáveis. Não usar índice como chave de registros reordenáveis. Estado derivado calculado, não duplicado. Eventos idempotentes quando reexecutáveis. Não usar memoização indiscriminada.
CSS: usar tokens e variantes canônicos, especificidade baixa, evitar !important salvo regra global justificada. Sem remoção de foco, seleção ou comportamento nativo indiscriminadamente.
Dependências: justificar benefício, licença, segurança, bundle, manutenção e offline; atualizar lockfile junto. Não introduzir biblioteca que replique recurso existente sem ADR.

## 2. Testes e manutenção
Testar domínio e fronteiras com Vitest existente; usar fixtures sintéticas e relógio controlável. Regressão de defeito deve falhar no baseline quando reproduzível. Testar resultado observável, não detalhe acidental. Não apagar teste para conseguir PASS. Executar npm test e npm run build e auditorias exigidas pelo workflow; não alegar lint se não configurado. Evitar refatoração incidental. NQS 401–407, 501–507, 602, 805. Referência: [React: gerenciamento de estado](https://react.dev/learn/managing-state).
