# NOS 1.0 — NowWork Operations Standard

Status: candidato à adoção · 29/11/2026. Norma interna, não certificação externa. Aplicação subordinada ao [NEF](NEF.md) e ao [NQF 1.0](../../quality/NQF.md). MUST = obrigatório quando aplicável; SHOULD = recomendado, com justificativa para desvio. A aprovação é determinada pelo NQF, sem pontuação paralela.

## 1. Observabilidade mínima
MUST preservar privacidade e funcionar sem telemetria remota obrigatória. Erros devem ser acionáveis e distinguir estado local, armazenamento, cache, rede e falha lógica. Diagnóstico local com código de erro, versão/SHA, contexto técnico mínimo e horário, sem conteúdo de notas, nomes, tokens ou arquivos pessoais. Exportação de diagnóstico é explícita e redigida. Logs não são banco de dados do usuário.
SHOULD manter procedimentos para falha de carregamento, armazenamento cheio, cache antigo, regressão e perda de conexão. Para cada incidente: ID, severidade NQF, início, impacto, reprodução, contenção, recuperação, causa raiz, evidências e ação preventiva com responsável. Não mascarar erro por retry infinito.
Se telemetria futura for autorizada, definir finalidade, retenção, opt-in quando cabível, minimização e acesso restrito; não acrescentar SDK pesado sem ADR. Aplicar [Performance Budget](../protocols/performance-budget.md) e [Disaster Recovery](../protocols/disaster-recovery.md).

## 2. Aceitação
Simular falha, confirmar feedback e recuperação sem segredos; medir custo de diagnóstico e testar offline. NQS 202, 404, 602–604, 807–808, 906–907. Referência conceitual: [OpenTelemetry](https://opentelemetry.io/docs/), sem obrigação de instalar.
