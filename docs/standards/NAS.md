# NAS 1.0 — NowWork Architecture Standard

Status: candidato à adoção · 29/11/2026. Norma interna, não certificação externa. Aplicação subordinada ao [NEF](NEF.md) e ao [NQF 1.0](../../quality/NQF.md). MUST = obrigatório quando aplicável; SHOULD = recomendado, com justificativa para desvio. A aprovação é determinada pelo NQF, sem pontuação paralela.

## 1. Camadas e fronteiras
- MUST preservar as quatro áreas Hoje, Planejar, Matérias e Estudar, URLs por hash e deep links salvo autorização explícita.
- Apresentação: componentes React e estilos; composição de página não implementa regras de domínio duplicadas. Domínio: funções determinísticas em src/lib, como engine, planning e learning. Estado/orquestração: src/state/AppState.tsx; persistência: src/lib/storage.ts e validação de documentos/backups. Tipos compartilhados devem definir contratos, não depender de UI.
- Dependências fluem de apresentação para contratos/domínio; domínio não importa componentes, CSS nem estado React. Acesso a armazenamento, relógio ou rede deve ser isolado ou injetável quando necessário para teste. Evitar ciclos, singleton mutável oculto e duplicação de estado derivado.
- O editor tem contrato próprio: [Editor Protocol](../protocols/editor.md). PWA e offline são requisitos, não fallback cosmético. Não adicionar backend ou reescrever arquitetura sem ADR, ameaça, plano de migração e autorização.
- SHOULD evoluir por pequenos módulos coesos, extração orientada por necessidade real e interfaces simples. Evitar abstrações sem consumidor concreto.

## 2. Contratos
Cada operação de domínio define entrada, saída, invariantes, erros e idempotência quando necessária. IDs estáveis; datas locais distintas de instantes UTC; efeitos colaterais fora da renderização. Dados inválidos são rejeitados/recuperados de modo explícito. Concorrência e falhas devem ter tratamento observável.

## 3. Verificação
Mapa de dependências e arquivos, teste de domínio, teste integrado das rotas e preservação de estado. Mudanças de infraestrutura: ADR, análise de segurança, migração e rollback testados. Registrar dívida preexistente separadamente. NQS 201, 204, 405–406, 502, 507, 601–604, 801–803. Referências: [React: preservação de estado](https://react.dev/learn/preserving-and-resetting-state); [arquitetura cognitiva](../arquitetura-cognitiva.md); ISO/IEC/IEEE 42010:2022 (referência conceitual, sem alegação de conformidade).
