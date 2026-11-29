# NSS 1.0 — NowWork Security Standard

Status: candidato à adoção · 29/11/2026. Norma interna, não certificação externa. Aplicação subordinada ao [NEF](NEF.md) e ao [NQF 1.0](../../quality/NQF.md). MUST = obrigatório quando aplicável; SHOULD = recomendado, com justificativa para desvio. A aprovação é determinada pelo NQF, sem pontuação paralela.

## 1. Ameaças e prevenção
MUST tratar arquivos importados, HTML colado, links, URL/hash, metadados e respostas de rede como não confiáveis. Validar schema, tamanho, protocolo de URLs e conteúdo permitido; renderizar texto com escape; não usar HTML cru sem sanitização revisada. Não incorporar scripts, credenciais ou tokens privados em bundle, commits ou logs. Não confundir armazenamento local com criptografia ou isolamento de conta.
Mudanças de segurança exigem análise de ativos, fronteiras de confiança, abuso plausível e mitigação verificável. Dependências auditadas segundo workflow; triagem de falsos positivos documentada. Configurar políticas de conteúdo e cabeçalhos quando suportados pela hospedagem, sem quebrar editor/offline. Não prometer controles indisponíveis no GitHub Pages.
Autenticação futura exige autorização no servidor, mínimo privilégio, isolamento de registros, sessão revogável e testes de acesso permitido/negado; esconder UI não é autorização. Coleta de estudantes deve ser mínima, transparente e opcional onde cabível; não incluir conteúdo pessoal em evidências.

## 2. Aceitação
Teste de importação malformada, XSS/URL javascript, HTML colado, arquivo excessivo, segredo no diff, vulnerabilidades e acesso cruzado se houver backend. Incidentes seguem NOS e NQF. NQS 504–505, 804–808. Referências: [OWASP ASVS 5.0](https://owasp.org/projects/ASVS), [NIST SSDF](https://csrc.nist.gov/pubs/sp/800/218/final). Aplicar controles pertinentes, sem alegar certificação.
